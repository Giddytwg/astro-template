import type { APIContext } from 'astro';
import type { FormEnv } from '../../lib/forms/types';
import { verifyCaptcha } from '../../lib/forms/recaptcha';
import {
  isDisposableEmail,
  isHoneypotFilled,
  isOriginAllowed,
  isSpamContent,
  isTooFast,
} from '../../lib/forms/validate';
import { log } from '../../lib/forms/log';
import { buildWebflowPayload, fireWebhook } from '../../lib/forms/webhooks';
import {
  loadEmailConfig,
  mergeEnvSources,
  sendHrisWhitepaperEmail,
} from '../../lib/email';

/**
 * HRIS whitepaper lead-capture endpoint.
 *
 * Mirrors Webflow's `wf-form-HRIS-Whitepaper` payload verbatim:
 *   First-Name, Last-Name, Email, Company, source_url.
 *
 * Flow:
 *   1. Parse form data
 *   2. Validate (email format + non-empty name/company)
 *   3. Captcha (Turnstile)
 *   4. Notification email via the shared email service
 *   5. Return JSON; client shows the inline download link on success
 */

export const prerender = false;

export async function POST(context: APIContext): Promise<Response> {
  const cfEnv = (context.locals as { runtime?: { env?: FormEnv } }).runtime?.env;
  const env: FormEnv = {
    ...((import.meta.env as unknown) as FormEnv),
    ...(cfEnv ?? {}),
  };

  const submissionId = crypto.randomUUID();
  log({ level: 'info', event: 'hris_received', submissionId });

  // ── 0. Origin check ─────────────────────────────────────────────
  if (!isOriginAllowed(context.request)) {
    log({
      level: 'warn',
      event: 'hris_origin_rejected',
      submissionId,
      origin: context.request.headers.get('origin') ?? null,
      referer: context.request.headers.get('referer') ?? null,
    });
    return json({ ok: false, error: 'bad_origin' }, 403);
  }

  // ── 1. Parse body ────────────────────────────────────────────────
  let formData: FormData;
  try {
    formData = await context.request.formData();
  } catch (err) {
    log({
      level: 'error',
      event: 'hris_parse_failed',
      submissionId,
      message: err instanceof Error ? err.message : String(err),
    });
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // ── 1a. Honeypot ────────────────────────────────────────────────
  if (isHoneypotFilled(formData)) {
    log({ level: 'warn', event: 'hris_honeypot_filled', submissionId });
    // Anti-abuse paths must return ok:false. The client (hrisForm.ts) reveals
    // the whitepaper download on ANY ok:true, so a silent-success here handed
    // the asset to anyone (bot or human) who filled the honeypot — bypassing
    // Turnstile entirely. ok:false makes the client show the failure block and
    // never deliver the file. Same reasoning for the timing/spam/disposable
    // gates below.
    return json({ ok: false, submissionId }, 200);
  }

  // ── 1b. Timing gate ─────────────────────────────────────────────
  if (isTooFast(formData)) {
    log({ level: 'warn', event: 'hris_timing_gate_rejected', submissionId });
    return json({ ok: false, submissionId }, 200);
  }

  // ── 2. Validate ──────────────────────────────────────────────────
  const firstName = String(formData.get('First-Name') ?? '').trim();
  const lastName = String(formData.get('Last-Name') ?? '').trim();
  const email = String(formData.get('Email') ?? '').trim();
  const company = String(formData.get('Company') ?? '').trim();
  const sourceUrl = String(formData.get('source_url') ?? '').trim();

  if (!firstName || !lastName || !company) {
    log({ level: 'warn', event: 'hris_missing_field', submissionId });
    return json({ ok: false, error: 'missing_field' }, 400);
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    log({ level: 'warn', event: 'hris_invalid_email', submissionId });
    return json({ ok: false, error: 'invalid_email' }, 400);
  }

  // ── 2a. Spam content ────────────────────────────────────────────
  const spam = isSpamContent({
    nameFields: [firstName, lastName, company],
    allText: [firstName, lastName, email, company].join(' '),
  });
  if (spam.spam) {
    log({ level: 'warn', event: 'hris_spam_content_rejected', submissionId, reason: spam.reason });
    return json({ ok: false, submissionId }, 200);
  }

  // ── 2b. Disposable email ────────────────────────────────────────
  if (isDisposableEmail(email)) {
    log({ level: 'warn', event: 'hris_disposable_email_rejected', submissionId, email });
    return json({ ok: false, submissionId }, 200);
  }

  // ── 3. Captcha ───────────────────────────────────────────────────
  const captchaToken = String(formData.get('cf-turnstile-response') ?? '');
  const captcha = await verifyCaptcha({
    token: captchaToken,
    provider: 'turnstile',
    turnstileSecret: env.TURNSTILE_SECRET,
    recaptchaSecret: env.RECAPTCHA_SECRET,
  });
  log({
    level: captcha.ok ? 'info' : 'warn',
    event: 'hris_captcha_verified',
    submissionId,
    ok: captcha.ok,
    durationMs: captcha.durationMs,
    ...(captcha.ok ? {} : { error: captcha.error }),
  });
  if (!captcha.ok) {
    return json({ ok: false, error: 'captcha_failed' }, 400);
  }

  // ── 4. Fan out: notification email + CRM/lead webhooks ───────────
  // Same destinations as the contact form (WEBHOOK_CRM_URL + 2 lead URLs)
  // so HRIS whitepaper leads land in the CRM and lead systems, not just
  // the notification inbox. Payload mirrors the shared Webflow shape;
  // only the form name differs so downstream can attribute the source.
  let emailConfig;
  try {
    emailConfig = loadEmailConfig(
      mergeEnvSources(import.meta.env as Record<string, unknown>, cfEnv),
    );
  } catch (err) {
    log({
      level: 'error',
      event: 'hris_config_invalid',
      submissionId,
      message: err instanceof Error ? err.message : String(err),
    });
    return json({ ok: false, error: 'config_invalid' }, 500);
  }

  const recipients = (env.NOTIFICATION_TO_EMAILS ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const payload = buildWebflowPayload(
    { firstName, lastName, email, phone: '', company, services: [], sourceUrl },
    env.SITE_ID,
    submissionId,
    'HRIS Whitepaper',
  );

  const results = await Promise.allSettled([
    sendHrisWhitepaperEmail(emailConfig, {
      to: recipients,
      data: { firstName, lastName, email, company, sourceUrl, submissionId },
    }),
    fireWebhook('crm', env.WEBHOOK_CRM_URL, payload),
    fireWebhook('lead_1', env.WEBHOOK_LEAD_URL_1, payload),
    fireWebhook('lead_2', env.WEBHOOK_LEAD_URL_2, payload),
  ]);

  const [emailResult, ...webhookResults] = results;

  if (emailResult.status === 'fulfilled') {
    const v = emailResult.value;
    log({
      level: v.ok ? 'info' : 'error',
      event: 'hris_email_complete',
      submissionId,
      ok: v.ok,
      durationMs: v.durationMs,
      ...(v.ok
        ? { meta: { ...v.meta, messageId: v.id } }
        : { error: v.code, meta: { ...v.meta, message: v.message } }),
    });
  } else {
    log({
      level: 'error',
      event: 'hris_email_threw',
      submissionId,
      reason: String(emailResult.reason),
    });
  }

  for (const r of webhookResults) {
    if (r.status === 'fulfilled') {
      log({
        level: r.value.ok ? 'info' : 'error',
        event: 'hris_webhook_complete',
        submissionId,
        label: r.value.label,
        ok: r.value.ok,
        durationMs: r.value.durationMs,
        ...(r.value.ok
          ? { meta: r.value.meta }
          : { error: r.value.error, meta: r.value.meta }),
      });
    } else {
      log({
        level: 'error',
        event: 'hris_webhook_threw',
        submissionId,
        reason: String(r.reason),
      });
    }
  }

  // Email is the only user-visible step: if the notify inbox didn't get it,
  // ops can't act on the lead, so tell the user. Webhook failures are
  // CRM/marketing-side — logged for backfill, don't block the download.
  const emailOk = emailResult.status === 'fulfilled' && emailResult.value.ok;
  if (!emailOk) {
    log({ level: 'error', event: 'hris_form_failed_user_visible', submissionId });
    return json({ ok: false, error: 'email_failed' }, 502);
  }

  return json({ ok: true, submissionId }, 200);
}

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}
