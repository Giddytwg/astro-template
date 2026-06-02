import type { ContactFormData, StepResult } from './types';

/**
 * Send the notification email via Resend.
 *
 * Why Resend over Cloudflare Email Routing:
 *   - Cloudflare's send_email binding requires Email Routing to be enabled
 *     on the sender's zone. On `allsafeit.com` that would mean taking
 *     over the MX records, which would break the existing Office 365
 *     mail infrastructure. Not acceptable.
 *   - Resend adds 3 TXT records to `allsafeit.com` (DKIM + return-path
 *     subdomain SPF + an addition to the root SPF include chain) without
 *     touching MX. O365 keeps receiving mail; Resend handles outbound
 *     for our transactional notifications only.
 *   - Free tier covers 3K/mo and 100/day — well above expected form volume.
 *
 * Sender: `notifications@allsafeit.com` (the root domain, not a subdomain).
 * Recipients: whatever the dashboard fans out to. We're sending TO the
 *   `notifications@` address itself if you set up an O365 mail rule that
 *   forwards to multiple humans, OR to a comma-separated list in
 *   `NOTIFICATION_TO_EMAILS`. Either approach works — we use the env var.
 * Reply-To: the form submitter, so hitting "Reply" in Outlook messages
 *   the lead, not back to `notifications@`.
 *
 * Dev fallback: when RESEND_API_KEY is missing/empty (i.e. `astro dev`
 * with no key set), we log the would-be email to console instead of
 * sending. Lets you smoke-test the flow locally without burning quota
 * or annoying the team's inboxes.
 *
 * Reference: https://resend.com/docs/api-reference/emails/send-email
 */

const RESEND_API = 'https://api.resend.com/emails';

export interface SendNotificationArgs {
  /** Resend API key — `re_...` from the dashboard. */
  apiKey: string;
  /** Display sender — e.g. `"AllSafe IT <notifications@allsafeit.com>"`. */
  from: string;
  /** Recipient inboxes (resolved from NOTIFICATION_TO_EMAILS env CSV). */
  to: string[];
  data: ContactFormData;
  submissionId: string;
}

export async function sendNotificationEmail(
  args: SendNotificationArgs,
): Promise<StepResult> {
  const start = Date.now();

  const subject = `New contact form: ${args.data.firstName} ${args.data.lastName}${args.data.company ? ` (${args.data.company})` : ''}`;
  const text = renderText(args.data, args.submissionId);
  const html = renderHtml(args.data, args.submissionId);

  // ── Dev fallback ───────────────────────────────────────────────
  // No API key = local dev or misconfigured. Log instead of sending so
  // you can verify the flow end-to-end without quota burn.
  if (!args.apiKey) {
    console.log('[email.ts] No RESEND_API_KEY set. Email would be:');
    console.log(`From:    ${args.from}`);
    console.log(`To:      ${args.to.join(', ')}`);
    console.log(`Reply-To: ${args.data.email}`);
    console.log(`Subject: ${subject}`);
    console.log('---');
    console.log(text);
    return {
      ok: true,
      durationMs: Date.now() - start,
      meta: { mode: 'dev_log_only' },
    };
  }

  try {
    const res = await fetch(RESEND_API, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${args.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: args.from,
        to: args.to,
        reply_to: args.data.email,
        subject,
        html,
        text,
      }),
    });

    if (!res.ok) {
      // Capture Resend's error body for log triage. Bounded to 500 chars
      // so a misbehaving server can't blow up our log line.
      const body = await res.text().catch(() => '<unreadable>');
      return {
        ok: false,
        durationMs: Date.now() - start,
        error: `resend_${res.status}`,
        meta: { body: body.slice(0, 500) },
      };
    }

    const json = (await res.json()) as { id?: string };
    return {
      ok: true,
      durationMs: Date.now() - start,
      meta: { messageId: json.id },
    };
  } catch (err) {
    return {
      ok: false,
      durationMs: Date.now() - start,
      error: 'resend_throw',
      meta: {
        message: err instanceof Error ? err.message : String(err),
      },
    };
  }
}

// ── Email body templates ─────────────────────────────────────────

function renderText(d: ContactFormData, id: string): string {
  return [
    'New contact form submission',
    `Submission ID: ${id}`,
    '',
    `Name:     ${d.firstName} ${d.lastName}`,
    `Email:    ${d.email}`,
    `Phone:    ${d.phone || '—'}`,
    `Company:  ${d.company || '—'}`,
    `Services: ${d.services.length > 0 ? d.services.join(', ') : '—'}`,
    `Source:   ${d.sourceUrl || '—'}`,
  ].join('\n');
}

function renderHtml(d: ContactFormData, id: string): string {
  const esc = (s: string) =>
    s.replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c] as string));

  const row = (label: string, value: string) =>
    `<tr>
       <td style="padding:8px 12px;color:#5a6478;font-weight:600;width:120px;white-space:nowrap;vertical-align:top;">${esc(label)}</td>
       <td style="padding:8px 12px;color:#001944;">${esc(value || '—')}</td>
     </tr>`;

  return `<!doctype html>
<html><body style="margin:0;padding:24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;background:#f5f7fa;">
  <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden;border:1px solid rgba(0,25,68,0.08);">
    <div style="padding:20px 24px;background:#001944;color:#fff;">
      <div style="font-size:12px;opacity:0.7;text-transform:uppercase;letter-spacing:0.04em;">AllSafe IT</div>
      <div style="font-size:18px;font-weight:600;margin-top:4px;">New contact form submission</div>
    </div>
    <table style="width:100%;border-collapse:collapse;">
      ${row('Name', `${d.firstName} ${d.lastName}`)}
      ${row('Email', d.email)}
      ${row('Phone', d.phone)}
      ${row('Company', d.company)}
      ${row('Services', d.services.join(', '))}
      ${row('Source URL', d.sourceUrl)}
    </table>
    <div style="padding:12px 24px;background:#f9fafc;border-top:1px solid rgba(0,25,68,0.08);color:#5a6478;font-size:12px;">
      Submission ID: <code style="font-family:Menlo,Consolas,monospace;">${esc(id)}</code>
    </div>
  </div>
</body></html>`;
}
