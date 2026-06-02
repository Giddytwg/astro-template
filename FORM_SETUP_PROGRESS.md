# Form Submission — Setup Progress

Living doc of the `/api/contact` form submission pipeline. Update as you tick boxes.

---

## Decisions locked in

| Decision | Value | Why |
|---|---|---|
| Form endpoint | `/api/contact` (Astro on Cloudflare Worker) | Same Worker as the site — no extra infrastructure |
| Email service | **Resend** (free 3K/mo) | Cloudflare's `send_email` binding would have required taking over MX on `allsafeit.com`, breaking Office 365 inbound mail. Resend uses TXT records only — no MX disruption. |
| Email sender | `notifications@allsafeit.com` | Root domain, verified in Resend, NO MX changes to existing O365 setup |
| Email recipients | Comma-separated list in `NOTIFICATION_TO_EMAILS` env var | Update without code change; O365 distribution group is even cleaner |
| Captcha (both forms) | **Cloudflare Turnstile** | Free unlimited, Cloudflare-native, replaces reCAPTCHA on ContactForm |
| Webhook fanout | All 3 receive identical Webflow-format payload | One canonical builder; sent to Wingman CRM + lead-webhook (x2 secrets) |
| Webhook retry | 1 retry after 500ms backoff | Catches transient 502/504 |
| Honeypot | Hidden `website` field, off-screen positioning | Bots auto-fill; humans never see it |
| Failure UX | No page reload, ever. Inline `.form-success` / `.form-error` divs toggle | Mirrors Webflow's stock behavior |
| Logging | Structured JSON via console.log → Cloudflare observability | Filter by `submissionId:<uuid>` for end-to-end traces |

---

## Email setup — Resend

### ✅ Code already written

- `src/lib/forms/email.ts` — Resend HTTPS POST, no SDK (~0 KB added bundle), dev fallback logs to console when API key missing
- `src/lib/forms/types.ts` — `FormEnv` shape includes `RESEND_API_KEY`, `NOTIFICATION_TO_EMAILS`, `FROM_EMAIL`, `FROM_NAME`
- `src/pages/api/contact.ts` — calls `sendNotificationEmail` with recipient list + Reply-To = submitter
- `wrangler.jsonc` — `FROM_EMAIL=notifications@allsafeit.com`, `NOTIFICATION_TO_EMAILS=support@allsafeit.com` in `vars` block
- `.env` — placeholder lines for local dev

### 🟡 Pending — what YOU need to do

- [ ] Sign up at [resend.com](https://resend.com) (free tier)
- [ ] Add `allsafeit.com` as a verified domain in Resend
- [ ] Add 3 DNS records to `allsafeit.com` in Cloudflare DNS:
  - [ ] `MX  send  feedback-smtp.us-east-1.amazonses.com (priority 10)`
  - [ ] `TXT send  "v=spf1 include:amazonses.com ~all"`
  - [ ] `TXT resend._domainkey  v=DKIM1; k=rsa; p=...` (long string Resend provides)
- [ ] (Optional) Add Resend SPF include to root TXT: `include:_spf.resend.com`
  - Existing: `v=spf1 include:gy1bfw09jt.powerspf.com ~all`
  - Target:   `v=spf1 include:gy1bfw09jt.powerspf.com include:_spf.resend.com ~all`
  - Skip-able if DKIM-only is acceptable
- [ ] Click **Verify DNS Records** in Resend dashboard → wait for all ✅
- [ ] Resend → API Keys → create scoped key (sending only, `allsafeit.com` only)
- [ ] Paste into `.env` at `RESEND_API_KEY=re_...`
- [ ] `wrangler secret put RESEND_API_KEY` (production)
- [ ] Decide recipients: either expand `NOTIFICATION_TO_EMAILS` to comma-separated list, OR create an O365 distribution group at `notifications@allsafeit.com` that fans out (recommended for >2 recipients — managed by your O365 admin, no code changes)
- [ ] Local smoke test: `npm run dev` → submit form → verify email in `support@allsafeit.com`
- [ ] Production smoke test after deploy

### Constraints to remember

- `notifications@allsafeit.com` is the visible sender (the `From:` line in Outlook)
- `Reply-To:` is the form submitter, so hitting "Reply" in Outlook goes to the lead
- O365 still handles ALL inbound mail at `@allsafeit.com` — nothing changes
- First few sends might land in spam until DKIM reputation builds; mark "not spam" once

---

## Captcha — Cloudflare Turnstile

See companion section below.

---

## Webhook setup

### ✅ Already wired

- `wrangler.jsonc` has all 3 webhook URLs in the `vars` block
- `.env` mirrors them for local dev
- `src/lib/forms/webhooks.ts` fires all 3 in parallel with 1 retry each

### 🟡 Pending

- [ ] Confirm Wingman CRM `/api/webhooks/webflow` accepts the Webflow-format payload (you'll see in their dashboard when first real submission arrives)
- [ ] Confirm both `allsafeit-lead-webhook` workers accept generic JSON payloads (check their Worker dashboard logs for any 4xx)
- [ ] Decide if test submissions during staging should hit the real CRM or not — currently they will (see decision rationale: better to test end-to-end before launch)

---

## Final deployment checklist

- [ ] All DNS verified in Resend dashboard
- [ ] `RESEND_API_KEY` set via `wrangler secret put`
- [ ] `TURNSTILE_SECRET` set via `wrangler secret put`
- [ ] Turnstile hostnames include staging URL + future prod (`allsafeit.com`, `www.allsafeit.com`)
- [ ] `npm run dev` smoke test passes (email logs to console, webhooks fire)
- [ ] `git push` → Cloudflare Workers Build deploys successfully
- [ ] Staging URL test: form submits, email arrives, 3 webhooks fire
- [ ] `wrangler tail` shows clean structured logs

---

## File map — where to look when debugging

| Symptom | First file to check |
|---|---|
| Email not arriving | `src/lib/forms/email.ts` + Resend dashboard logs |
| Captcha failing | `src/lib/forms/recaptcha.ts` + Turnstile dashboard analytics |
| Webhook timing out | `src/lib/forms/webhooks.ts` + Wingman/lead-worker logs |
| Form submitting twice | `src/scripts/contactForm.ts` (look for `data-bound` flag) |
| Success message not showing | `src/scripts/contactForm.ts` — `.form-success` div selector |
| 400 to client | `src/lib/forms/validate.ts` — required fields + captcha + honeypot logic |
| 502 to client | `src/pages/api/contact.ts` — email step failed |

All form logic is in `src/lib/forms/`, `src/pages/api/contact.ts`, and `src/scripts/contactForm.ts`. Nothing else in the codebase needs to be touched to debug a submission issue.
