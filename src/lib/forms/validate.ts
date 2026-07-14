import type { ContactFormData } from './types';

/**
 * Form fields we never treat as a "service" checkbox. Anything else with
 * a truthy value of `on` or `true` is collected as a service slug — this
 * keeps us forward-compatible if marketing adds a new service checkbox
 * without us having to maintain a list here.
 */
const RESERVED_FIELD_NAMES = new Set<string>([
  'Firstname',
  'Lastname',
  'Email',
  'Phone-no',
  'Company-Name',
  'source_url',
  'g-recaptcha-response',
  'cf-turnstile-response',
  'website',
  '_ts', // timing-gate hidden field
]);

/**
 * Submission-timing gate — reject if the form was submitted faster than a
 * real human could realistically fill it. `_ts` is populated on page load
 * with `Date.now()`; a submission < MIN_FILL_MS after page load is a bot
 * signature (scripted bots submit in <1s; even Turnstile-solver services
 * complete a full round-trip in under 2s).
 *
 * Returns true if the submission is suspiciously fast.
 * A missing / non-numeric `_ts` also counts as suspicious — legitimate
 * users will always have the value populated by the client script.
 */
const MIN_FILL_MS = 3000;
export function isTooFast(formData: FormData): boolean {
  const raw = formData.get('_ts');
  if (typeof raw !== 'string') return true;
  const ts = Number.parseInt(raw, 10);
  if (!Number.isFinite(ts) || ts <= 0) return true;
  const elapsed = Date.now() - ts;
  // Also treat negative / far-future timestamps as suspicious (client clock
  // could legitimately be a few seconds off, but not minutes).
  if (elapsed < -60_000) return true;
  return elapsed < MIN_FILL_MS;
}

/**
 * Content-based spam check. Runs AFTER field validation + honeypot +
 * captcha have passed — this catches spam from bots that use commercial
 * captcha-solving services (they submit real tokens but fill the form
 * with junk / promotional content).
 *
 * Heuristics (any match = spam):
 *  - URL or HTML in name fields (Firstname / Lastname / Company-Name):
 *    real names never contain http://, .com, .ru, <, etc.
 *  - Common promotional / SEO / crypto / adult keywords in any text field
 *  - Cyrillic script mixed with Latin (Russian SEO-spam signature)
 *  - Repeated characters > 10 (aaaaaaaaaaa)
 *
 * Note: no message body on this form — the check runs against name +
 * email + phone + company. Kept intentionally short so false-positive
 * risk stays low.
 */
const URL_LIKE_IN_NAME_RE = /(https?:\/\/|www\.|\.com|\.ru|\.net|\.info|\.xyz|\.top|<|>)/i;
const SPAM_KEYWORDS_RE = /\b(seo services?|backlinks?|cheap seo|link building|guest post|casino|escort|viagra|cialis|bitcoin|crypto (?:trading|investment)|forex|web ?design services?|top ranking|adult (?:content|dating))\b/i;
const CYRILLIC_MIXED_LATIN_RE = /[а-яё].*[a-z]|[a-z].*[а-яё]/i;
const REPEATED_CHAR_RE = /(.)\1{9,}/;

export function isSpamContent(input: {
  /** Fields where URL / HTML patterns are almost always spam
   *  (first/last name, company, etc). Skip for pure-email forms. */
  nameFields?: string[];
  /** Concatenated text used for keyword / script-mix / repeated-char
   *  checks. Pass every user-controlled string joined with spaces. */
  allText?: string;
}): { spam: boolean; reason?: string } {
  for (const f of input.nameFields ?? []) {
    if (URL_LIKE_IN_NAME_RE.test(f)) return { spam: true, reason: 'url_in_name_field' };
  }
  const all = input.allText ?? '';
  if (SPAM_KEYWORDS_RE.test(all)) return { spam: true, reason: 'spam_keyword' };
  if (CYRILLIC_MIXED_LATIN_RE.test(all)) return { spam: true, reason: 'cyrillic_mixed_latin' };
  if (REPEATED_CHAR_RE.test(all)) return { spam: true, reason: 'repeated_chars' };
  return { spam: false };
}

/**
 * Disposable-email domain check. Sampled from the well-known
 * `disposable-email-domains` list — kept short (top ~20) since long
 * lists rot. Legitimate businesses do not use these for real inquiries.
 * Extend from the dashboard / env if needed.
 */
const DISPOSABLE_EMAIL_DOMAINS = new Set<string>([
  'mailinator.com', 'guerrillamail.com', 'guerrillamailblock.com',
  'yopmail.com', 'trashmail.com', 'tempmail.com', 'temp-mail.org',
  'sharklasers.com', 'getnada.com', 'nada.email', '10minutemail.com',
  'mailnesia.com', 'maildrop.cc', 'throwawaymail.com', 'fakeinbox.com',
  'discard.email', 'dispostable.com', 'mytemp.email', 'emailondeck.com',
  'anonaddy.me', 'moakt.com', 'inboxbear.com',
]);
export function isDisposableEmail(email: string): boolean {
  const at = email.lastIndexOf('@');
  if (at < 0) return false;
  const domain = email.slice(at + 1).toLowerCase().trim();
  return DISPOSABLE_EMAIL_DOMAINS.has(domain);
}

/**
 * Origin/Referer check — the endpoint should only accept POSTs from
 * pages we serve. Turnstile sitekeys are already domain-locked, but
 * this is defense-in-depth: an attacker who obtains a valid token
 * (e.g. via a bot farm) can no longer POST from an off-site page.
 *
 * Accepts:
 *  - https://www.allsafeit.com (canonical)
 *  - https://allsafeit.com (bare apex)
 *  - Any *.allsafeit-tina.pages.dev / *.workers.dev preview
 *  - localhost / 127.0.0.1 for dev
 *  - Missing Origin AND Referer → allow (some browser configs strip both
 *    on same-origin POST; blocking would false-positive real users)
 */
const ORIGIN_ALLOWED_HOSTS_RE = /^(?:(?:www\.)?allsafeit\.com|[^.]+\.allsafeit-tina\.pages\.dev|[^.]+\.workers\.dev|localhost|127\.0\.0\.1)(?::\d+)?$/;
export function isOriginAllowed(request: Request): boolean {
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');
  const source = origin ?? referer;
  if (!source) return true; // no origin header → allow (see comment)
  try {
    const host = new URL(source).host;
    return ORIGIN_ALLOWED_HOSTS_RE.test(host);
  } catch {
    return false; // unparseable Origin/Referer is suspicious
  }
}

/**
 * Honeypot — bots scrape forms and auto-fill every input. The `website`
 * field is positioned off-screen so humans never see it, but any
 * automated scraper will dutifully fill it in. If we see content there
 * on submit, we return success silently — the bot moves on, doesn't
 * retry, and no email/webhook noise is generated.
 *
 * Why off-screen instead of `display: none`?
 *   Some smart bots skip `display:none` inputs because that's a known
 *   anti-bot pattern. Absolute-positioning off-screen + `tabindex="-1"`
 *   + `aria-hidden` is invisible to real users (visual and keyboard)
 *   but still in the DOM as a normal text input, so naive bots fill it.
 */
export function isHoneypotFilled(formData: FormData): boolean {
  const value = formData.get('website');
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Convert raw FormData into our typed canonical shape. Handles both
 * captcha widgets — whichever token is present wins.
 */
export function parseFormData(formData: FormData): ContactFormData {
  const get = (key: string): string => {
    const value = formData.get(key);
    return typeof value === 'string' ? value.trim() : '';
  };

  // Walk every field; anything not in the reserved set whose value reads
  // truthy is treated as a service checkbox (the form posts `on` for
  // checked checkboxes — Webflow convention).
  const services: string[] = [];
  for (const [name, value] of formData.entries()) {
    if (RESERVED_FIELD_NAMES.has(name)) continue;
    if (typeof value !== 'string') continue;
    const trimmed = value.trim();
    if (trimmed === 'on' || trimmed === 'true') {
      services.push(name);
    }
  }

  // Captcha — every form on the site uses Cloudflare Turnstile
  // (native API, posts `cf-turnstile-response`). We still defensively
  // check for `g-recaptcha-response` so the verifier survives any future
  // form that opts into Turnstile's `?compat=recaptcha` mode (which
  // emits the legacy field name), or any reCAPTCHA leftover. Whichever
  // token is present wins; the matching server-side verifier is called.
  // Reference: https://developers.cloudflare.com/turnstile/migration/recaptcha/
  const recaptchaToken = get('g-recaptcha-response');
  const turnstileToken = get('cf-turnstile-response');
  const captchaToken = recaptchaToken || turnstileToken;
  const captchaProvider: ContactFormData['captchaProvider'] =
    recaptchaToken ? 'recaptcha' :
    turnstileToken ? 'turnstile' :
    'none';

  return {
    firstName: get('Firstname'),
    lastName: get('Lastname'),
    email: get('Email'),
    phone: get('Phone-no'),
    company: get('Company-Name'),
    services,
    sourceUrl: get('source_url'),
    captchaToken,
    captchaProvider,
    honeypot: get('website'),
  };
}

/**
 * Returns null if everything required is present, or an error code
 * string the client can show a friendly message for.
 */
export function validateRequired(data: ContactFormData): string | null {
  if (!data.firstName) return 'missing_first_name';
  if (!data.lastName) return 'missing_last_name';
  if (!data.email) return 'missing_email';
  if (!isEmail(data.email)) return 'invalid_email';
  if (data.captchaProvider === 'none' || !data.captchaToken) return 'missing_captcha';
  return null;
}

/** Lightweight email format check — enough to catch fat-fingers. */
function isEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}
