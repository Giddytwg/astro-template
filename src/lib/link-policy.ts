/**
 * Site-wide anchor-attribute policy for links rendered through the
 * rich-text walker (Tina CMS content: page bodies, blog posts, service
 * pages, card bodies, etc.).
 *
 * Rules
 *   • Internal / mailto / tel / anchor-only links → emit `<a href="…">`
 *     with no rel or target — as the editor wrote them.
 *   • External http(s) links → always add `rel="noopener noreferrer"
 *     target="_blank"`.
 *   • External + host in NOFOLLOW_HOSTS → also add `nofollow`.
 *   • External + href ends with `#nofollow` → also add `nofollow`; the
 *     9-char sentinel is stripped from the rendered href so it never
 *     reaches the browser.
 *
 * Hand-authored `<a>` tags in .astro components are NOT touched by this
 * policy — component authors write the exact attributes they want.
 */

/**
 * Hosts considered first-party. Anything not in this set is external
 * and receives the external-link attribute policy. Add subdomains
 * explicitly (`blog.allsafeit.com`, etc.) if they should be treated
 * as first-party.
 */
const INTERNAL_HOSTS = new Set<string>([
  'allsafeit.com',
  'www.allsafeit.com',
]);

/**
 * External hosts that always get `rel="nofollow"`. Match is EXACT on
 * host — `blog.example.com` does NOT match `example.com`. Add
 * subdomains explicitly when needed. Grows over time as more link
 * targets need nofollow.
 */
const NOFOLLOW_HOSTS = new Set<string>([
  'clutch.co',
  'expertise.com',
  'inc.com',
  'crn.com',
  'maps.app.goo.gl',
]);

/** Non-http schemes that skip the external-link attribute policy. */
const NON_WEB_PROTOCOL_RE = /^(mailto:|tel:|sms:|#)/i;

/**
 * Editor sentinel appended to a URL to force `nofollow` on a specific
 * link (per-link opt-in). Stripped from the rendered href.
 */
const NOFOLLOW_SUFFIX = '#nofollow';

interface HrefClassification {
  /** The href to actually write into the `<a>` — sentinel stripped. */
  href: string;
  /** True for http(s) URLs whose host is NOT in INTERNAL_HOSTS. */
  isExternal: boolean;
  /** True when the link should receive `rel="nofollow"`. */
  shouldNofollow: boolean;
}

/**
 * Inspect a raw href and return the classification the anchor renderer
 * needs. Exported for tests / diagnostic tooling; regular callers use
 * `renderAnchor` instead.
 */
export function classifyHref(rawHref: string): HrefClassification {
  const trimmed = (rawHref ?? '').trim();

  // 1. Strip the #nofollow sentinel from the end if present. Only the
  //    exact 9-character suffix — a real fragment like `#section` is
  //    left untouched, and `#nofollowextra` doesn't count either.
  let href = trimmed;
  let manualNofollow = false;
  if (href.endsWith(NOFOLLOW_SUFFIX)) {
    href = href.slice(0, -NOFOLLOW_SUFFIX.length);
    manualNofollow = true;
  }

  // 2. Classify as external. Anchor-only (`#foo`), mailto:, tel:, sms:,
  //    root-relative (`/x`), and bare relative (`about-us`) paths are
  //    all internal. Only http(s) with a non-INTERNAL_HOSTS host is
  //    external.
  let isExternal = false;
  let host = '';
  if (
    href &&
    !NON_WEB_PROTOCOL_RE.test(href) &&
    !href.startsWith('/') &&
    /^https?:\/\//i.test(href)
  ) {
    try {
      host = new URL(href).host.toLowerCase();
      isExternal = !INTERNAL_HOSTS.has(host);
    } catch {
      // Malformed URL — treat as internal (won't get target=_blank).
    }
  }

  // 3. Determine nofollow. Sentinel wins; otherwise consult the
  //    dev-managed domain list. Internal links never get nofollow.
  //    `www.` prefix is stripped before lookup so `crn.com` in the
  //    list matches both `crn.com` and `www.crn.com` (widely-treated-as
  //    -cosmetic subdomain). Sub-subdomains like `blog.crn.com` still
  //    require an explicit list entry.
  const nofollowLookupHost = host.replace(/^www\./, '');
  const shouldNofollow =
    isExternal && (manualNofollow || NOFOLLOW_HOSTS.has(nofollowLookupHost));

  return { href, isExternal, shouldNofollow };
}

const escapeAttr = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/**
 * Render an `<a>` tag with the site's link-attribute policy applied.
 * Used by every anchor emission in the rich-text walker (see
 * `src/lib/rich-text.ts`).
 */
export function renderAnchor(
  rawHref: string | undefined,
  innerHtml: string,
): string {
  const { href, isExternal, shouldNofollow } = classifyHref(rawHref ?? '#');
  const finalHref = href || '#';
  const attrs = [`href="${escapeAttr(finalHref)}"`];
  if (isExternal) {
    const rel = shouldNofollow
      ? 'nofollow noopener noreferrer'
      : 'noopener noreferrer';
    attrs.push(`rel="${rel}"`, 'target="_blank"');
  }
  return `<a ${attrs.join(' ')}>${innerHtml}</a>`;
}
