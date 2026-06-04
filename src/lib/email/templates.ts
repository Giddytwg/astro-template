/**
 * Email body renderers.
 *
 * Each template is a pure function: `(data) => { subject, html, text }`.
 * No side effects, no I/O. Easy to unit test; trivial to swap.
 *
 * Migrating to React Email later:
 *   1. Build the React component in src/lib/email/templates/<name>.tsx
 *   2. Use `@react-email/render` inside the renderer below to convert
 *      JSX → string. Service layer doesn't change.
 */
import type {
  ContactFormPayload,
  EmailTemplate,
  RenderedEmail,
} from './types';

// ─────────────────────────────────────────────────────────────────────
// Tiny HTML helpers — keep dependencies near zero.
// ─────────────────────────────────────────────────────────────────────

/** Escape HTML special chars so user-supplied data can't break the template. */
function esc(s: string): string {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Wrap a child in our minimal email shell. Inline styles only — most
 *  enterprise inboxes strip <style> blocks and external CSS. */
function shell(title: string, bodyHtml: string): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width">
    <title>${esc(title)}</title>
  </head>
  <body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#18181b;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#f4f4f5;padding:24px 0;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="max-width:600px;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #e4e4e7;">
            <tr>
              <td style="padding:24px 32px;">
                ${bodyHtml}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

// ─────────────────────────────────────────────────────────────────────
// Contact form notification template
// ─────────────────────────────────────────────────────────────────────

/**
 * Renders a contact-form submission as an HTML email + plain-text
 * fallback.
 *
 * Field rows mirror the Webflow webhook payload shape exactly — each
 * field appears as its own key:value pair, labelled with the literal
 * `name=` attribute from the HTML form (Firstname, Lastname, Email,
 * Phone-no, Company-Name, source_url) plus one row per CHECKED
 * service checkbox (Managed-IT, Cybersecurity-Compliance, etc.).
 * This matches what Webflow's native form-submission email shows and
 * keeps the email body 1:1 with the webhook payload sent to
 * downstream services.
 *
 * Plain-text body is REAL plain text (not HTML stripped); always
 * include it so corporate spam filters and accessibility readers get
 * a clean version.
 */
export const contactFormTemplate: EmailTemplate<ContactFormPayload> = (
  data,
): RenderedEmail => {
  const fullName = [data.firstName, data.lastName].filter(Boolean).join(' ').trim();
  const subject = `New contact form: ${fullName || data.email}${
    data.company ? ` (${data.company})` : ''
  }`;

  // Mirror Webflow's webhook payload structure: each field (text input
  // OR each checked checkbox) is its own row. Empty optional fields are
  // OMITTED — same as Webflow.
  const rows: Array<[string, string]> = [];
  rows.push(['Firstname', data.firstName]);
  rows.push(['Lastname', data.lastName]);
  if (data.company) rows.push(['Company-Name', data.company]);
  rows.push(['Email', data.email]);
  if (data.phone) rows.push(['Phone-no', data.phone]);
  // One row per checked service — value is "on", matching Webflow's
  // checkbox encoding in form_submission webhook payloads.
  for (const slug of data.services) {
    rows.push([slug, 'on']);
  }
  if (data.sourceUrl) rows.push(['source_url', data.sourceUrl]);
  rows.push(['Submission ID', data.submissionId]);

  // ── HTML ────────────────────────────────────────────────────────
  const tableHtml = rows
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:8px 0;width:180px;color:#71717a;font-size:14px;vertical-align:top;font-family:-apple-system,Menlo,monospace;">${esc(label)}</td>
        <td style="padding:8px 0;color:#18181b;font-size:14px;word-break:break-word;">${esc(value)}</td>
      </tr>`,
    )
    .join('');

  const html = shell(
    subject,
    `
    <h1 style="margin:0 0 16px;font-size:20px;font-weight:600;">New contact form submission</h1>
    <p style="margin:0 0 24px;color:#52525b;font-size:14px;">
      Replying to this email will reply to <strong>${esc(data.email)}</strong>.
    </p>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
      ${tableHtml}
    </table>
    `,
  );

  // ── Plain text ──────────────────────────────────────────────────
  // Widest key padded for column alignment; mirrors Webflow's plaintext
  // notification style.
  const widest = Math.max(...rows.map(([k]) => k.length));
  const text = [
    'New contact form submission',
    '',
    ...rows.map(
      ([k, v]) => `${k.padEnd(widest + 2)} ${v}`,
    ),
    '',
    `Reply to this email to reach ${data.email} directly.`,
  ].join('\n');

  return { subject, html, text };
};

// ─────────────────────────────────────────────────────────────────────
// Generic notification template — for ad-hoc system alerts
// ─────────────────────────────────────────────────────────────────────

export interface NotificationTemplateInput {
  subject: string;
  body: string;
  /** Optional pre-rendered HTML; falls back to wrapped <pre> of `body`. */
  html?: string;
}

export const notificationTemplate: EmailTemplate<NotificationTemplateInput> = (
  data,
): RenderedEmail => {
  const html =
    data.html ??
    shell(
      data.subject,
      `<h1 style="margin:0 0 16px;font-size:20px;font-weight:600;">${esc(data.subject)}</h1>
       <pre style="margin:0;font-family:-apple-system,Menlo,monospace;white-space:pre-wrap;color:#18181b;font-size:14px;line-height:1.5;">${esc(data.body)}</pre>`,
    );

  return {
    subject: data.subject,
    html,
    text: data.body,
  };
};
