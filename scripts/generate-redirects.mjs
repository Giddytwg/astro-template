#!/usr/bin/env node
/**
 * Reads the legacy redirects CSV exported from Webflow and emits a
 * normalized TypeScript map for Astro's `redirects` config to consume.
 *
 * Normalizations applied (so the output is clean for Astro):
 *   1. `/foo,https://www.allsafeit.com/bar` → `/foo: /bar` (strip self-host)
 *   2. `/foo,https://www.allsafeit.com`     → `/foo: /` (just the root)
 *   3. `/foo,/allsafeit.com`                → `/foo: /` (typo in source CSV)
 *   4. External destinations kept as-is (WP media → Webflow CDN, etc.)
 *   5. Duplicate sources reported and last-write-wins
 *   6. Self-referencing (`/foo` → `/foo`) skipped
 *
 * Run:
 *   node scripts/generate-redirects.mjs
 *
 * Inputs:
 *   ../allsafeit-webflow/allsafe-REDIRECTS.csv   (relative to project root)
 *
 * Outputs:
 *   src/data/redirects.ts
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(__dirname, '..');
const CSV_PATH = resolve(PROJECT_ROOT, '../../allsafeit-webflow/allsafe-REDIRECTS.csv');
const OUT_PATH = resolve(PROJECT_ROOT, 'src/data/redirects.ts');
const SELF_HOST = 'https://www.allsafeit.com';

/**
 * Manual overrides — applied AFTER reading the CSV.
 *
 * The Webflow CSV is treated as a faithful copy of what's configured
 * in Webflow's redirects panel. When we need to correct a destination
 * (because the original target doesn't exist in the new Astro routing
 * tree, or the source CSV has a typo we can't fix upstream), the fix
 * lives HERE — not in the CSV.
 *
 * This way:
 *   - Re-exporting the CSV from Webflow doesn't wipe our corrections.
 *   - All deviations from Webflow are documented in one place.
 *   - Each override carries a short reason.
 */
const OVERRIDES = {
  // The legacy Webflow CSV pointed these at `/managed-it/it-helpdesk-support`,
  // a path that doesn't exist in the new Astro routing tree. Sending visitors
  // to the right sub-service detail page instead.
  '/2hours-free-it-support': '/services/managed-it/help-desk',
  '/hollywood-it-support-and-it-consulting-in-los-angeles': '/services/managed-it/help-desk',
  '/it-support-in-los-angeles': '/services/managed-it/help-desk',

  // New per-testimonial detail URLs surfaced after the initial CSV export
  // (Webflow keeps publishing one URL per testimonial item). These follow
  // the existing convention: collapse all `/testimonials/<slug>` to the
  // single `/testimonials` page since we don't render per-card detail pages.
  '/testimonials/craig-tools-inc': '/testimonials',
  '/testimonials/shoaib-aziz': '/testimonials',

  // ─── 89 broken /blog/* links discovered by post-migration audit ────────────
  // All confirmed 404 on Webflow live too — the linking blog posts cross-
  // reference old posts that have since been deleted. Routes them somewhere
  // sensible so external backlinks don't land on a 404.

  // Award/recognition posts → /why-choose-us (the page that now lists awards).
  '/blog/allsafe-it-crn-msp-500-list-2025': '/why-choose-us',
  '/blog/allsafe-it-receives-first-review-on-clutch': '/why-choose-us',
  '/blog/allsafe-it-recognized-in-los-angeles-business-journals-the-lists-2026': '/why-choose-us',
  '/blog/allsafe-it-recognized-on-crn-2018-msp-500-list': '/why-choose-us',
  '/blog/allsafe-it-recognized-on-crns-2022-msp-500-list': '/why-choose-us',
  '/blog/allsafeit-clutch': '/why-choose-us',
  '/blog/allsafeit-making-their-presence-felt-in-the-la-it-industry': '/why-choose-us',
  '/blog/allsafeit-most-reviewed-cybersecurity-los-angeles': '/why-choose-us',
  '/blog/allsafeit-top-los-angeles-it-services-company-by-upcity': '/why-choose-us',
  '/blog/crn-msp-500-2024': '/why-choose-us',
  '/blog/crn-next-gen-250-list-2017': '/why-choose-us',
  '/blog/seven-years-on-the-crn-msp-500-list-heres-what-were-actually-proud-of': '/why-choose-us',

  // Topic/category URLs (Webflow archives that don't exist here) → closest
  // blog-categories slug we generate.
  '/blog/cybersecurity': '/blog-categories/security',
  '/blog/cybersecurity-services': '/blog-categories/security',
  '/blog/ransomware': '/blog-categories/security',
  '/blog/phishing-scams': '/blog-categories/security',
  '/blog/artificial-intelligence': '/blog-categories/business',

  // Date archive URLs (no archive feature) → blog index.
  '/blog/2023': '/blog',
  '/blog/2024': '/blog',

  // ~70 deleted blog posts — catch-all to /blog. The link text inside posts
  // that pointed here was stripped at sweep time; these 301s exist purely for
  // external backlink continuity.
  '/blog/4-lessons-to-learn-from-deltas-dr-failure': '/blog',
  '/blog/5-reasons-to-buy-office-365-from-allsafe-it': '/blog',
  '/blog/6-things-you-can-do-to-avoid-zoom-fatigue': '/blog',
  '/blog/ai-and-phishing-emails': '/blog',
  '/blog/apple-security-update': '/blog',
  '/blog/are-cloud-computing-solutions-worth-implementing': '/blog',
  '/blog/back-to-school-cybersecurity-tips': '/blog',
  '/blog/benefits-of-hiring-it-consulting-firm': '/blog',
  '/blog/benefits-of-on-premise-phone-systems': '/blog',
  '/blog/boosting-business-success-with-prompt-engineering': '/blog',
  '/blog/business-missing-100k-hidden-efficiency-ai-opportunity': '/blog',
  '/blog/calculating-the-cost-of-it-downtime-for-industries': '/blog',
  '/blog/can-your-mobile-phone-get-infected-with-malware': '/blog',
  '/blog/chrome-extensions-6-productivity-boosters': '/blog',
  '/blog/client-feedback-promotion': '/blog',
  '/blog/deepfake-scams': '/blog',
  '/blog/deepfakes-cybercrime': '/blog',
  '/blog/edge-super-duper-secure-mode': '/blog',
  '/blog/email-fatigue-security-risk': '/blog',
  '/blog/fall-for-allsafe-it': '/blog',
  '/blog/fbi-email-hack': '/blog',
  '/blog/fbi-warning-deepfake-driven-sextortion': '/blog',
  '/blog/free-antivirus-real-time-protection-2024': '/blog',
  '/blog/free-antivirus-real-time-protection-2026': '/blog',
  '/blog/free-bdr-report': '/blog',
  '/blog/healthcare-and-cybersecurity': '/blog',
  '/blog/helping-small-businesses-get-access-to-capital': '/blog',
  '/blog/how-bbb-accreditation-elevates-it-support-reliability-in-los-angeles': '/blog',
  '/blog/how-to-fasttrack-an-urgent-ticket': '/blog',
  '/blog/how-to-improve-customer-service': '/blog',
  '/blog/how-to-measure-anything-in-cybersecurity-risk': '/blog',
  '/blog/how-to-protect-your-small-business-from-cyberthreats': '/blog',
  '/blog/how-to-recognize-protect-yourself-against-gift-card-scams': '/blog',
  '/blog/in-house-vs-managed-it-services': '/blog',
  '/blog/it-professional-services': '/blog',
  '/blog/it-support-for-business': '/blog',
  '/blog/kaiser-permanente-email-hack': '/blog',
  '/blog/managed-detection-and-response': '/blog',
  '/blog/microsoft-copilot-boost-business-productivity-and-creativity': '/blog',
  '/blog/national-cybersecurity-strategy-2023': '/blog',
  '/blog/onedriveblog': '/blog',
  '/blog/ransomware-attack-on-lausd': '/blog',
  '/blog/ransomware-in-education': '/blog',
  '/blog/ransomware-in-healthcare': '/blog',
  '/blog/remote-working-for-business-continuity': '/blog',
  '/blog/removable-media-cybersecurity': '/blog',
  '/blog/reopening-the-office-post-pandemic': '/blog',
  '/blog/sales-cloud-vs-service-cloud': '/blog',
  '/blog/smishing-text-spam': '/blog',
  '/blog/social-engineering-in-action': '/blog',
  '/blog/solarwinds-and-fireeye-breached-what-you-should-know': '/blog',
  '/blog/staying-safe-secure-on-social-media': '/blog',
  '/blog/taming-ai-chaos-why-a-managed-ai-platform-saves-money-and-keeps-your-business-secure': '/blog',
  '/blog/the-evolving-tactics-of-ransomware-phishing-attacks-in-2023': '/blog',
  '/blog/the-human-element': '/blog',
  '/blog/the-human-firewall': '/blog',
  '/blog/the-power-of-proactive-cybersecurity-for-your-businesses': '/blog',
  '/blog/the-rising-threat-of-cyber-attacks-on-the-legal-industry': '/blog',
  '/blog/this-season-gives-the-gift-of-allsafe-it': '/blog',
  '/blog/top-cybersecurity-threats': '/blog',
  '/blog/turn-your-employees-into-it-security-superheroes': '/blog',
  '/blog/upgrade-your-business-equipment-to-save-on-taxes': '/blog',
  '/blog/voice-ai-balancing-innovation-and-security': '/blog',
  '/blog/ways-to-manage-and-motivate-remote-teams': '/blog',
  '/blog/what-are-it-management-services': '/blog',
  '/blog/what-are-the-benefits-of-cloud-managed-services': '/blog',
  '/blog/what-happens-when-you-pay-the-ransom': '/blog',
  '/blog/what-is-your-data-worth-on-the-dark-web': '/blog',
  '/blog/what-to-do-if-you-have-been-attacked': '/blog',
  '/blog/what-you-need-to-know-about-spear-phishing': '/blog',

  // 2 legacy `professional-it-services` duplicate URLs that Webflow canonicalises
  // to existing service-pillar sub-pages. 301 to those canonicals.
  '/professional-it-services/artificial-intelligence-los-angeles': '/services/it-consulting/artificial-intelligence',
  '/professional-it-services/microsoft-365-optimization-los-angeles': '/services/it-infrastructure-and-cloud/office-365',

  // ─── Backlink-equity recovery (post-migration audit, 2026-07-11) ───────────
  // URLs with real 16-month GSC / Ahrefs backlink history that 404 or soft-404
  // to the homepage on BOTH current Webflow and the new build. Not migration
  // regressions — pre-existing rot — but cutover is the moment to recover the
  // equity since we now own the redirect map. Each points at the closest live
  // page. AZ location targets (/it-services-chandler, /it-support-phoenix-az)
  // deliberately NOT included — they need a targeting decision (no AZ page
  // exists yet); left as-is pending that call.
  '/home': '/',                                                              // legacy WP home path
  '/it-support': '/services/managed-it',                                     // generic head term, high backlink value
  '/services/hipaa-security-overview': '/services/it-consulting/hipaa-security-overview', // missing pillar segment; real page exists
  '/blog/it-project-planning': '/blog',                                      // deleted post, backlinked; route to blog index
  '/author/rredullaallsafeit-com': '/blog',                                  // legacy WordPress author archive
  '/author/asitadmin': '/blog',                                              // legacy WordPress author archive
  '/category/uncategorized': '/blog',                                        // legacy WordPress category archive

  // Slug realigned to WF canonical: WF publishes this post at
  // `/blog/best-msp-in-orange-county`. Our earlier import produced
  // `best-managed-it-services-in-orange-county`; redirect that path so
  // any inbound links we may have accumulated under it still land.
  '/blog/best-managed-it-services-in-orange-county': '/blog/best-msp-in-orange-county',
};

const raw = readFileSync(CSV_PATH, 'utf-8');
const lines = raw.split(/\r?\n/).filter((l) => l.trim().length > 0);
const [, ...rows] = lines; // drop header

const map = new Map();
const issues = [];
let dupeCount = 0;
let selfRefCount = 0;

for (const row of rows) {
  // Naive CSV split — none of the entries contain commas inside values.
  const commaIdx = row.indexOf(',');
  if (commaIdx === -1) continue;
  const source = row.slice(0, commaIdx).trim();
  let target = row.slice(commaIdx + 1).trim();

  if (!source) continue;

  // Normalize the target.
  if (target === '/allsafeit.com' || target === 'allsafeit.com') {
    target = '/';
  } else if (target === SELF_HOST || target === `${SELF_HOST}/`) {
    target = '/';
  } else if (target.startsWith(`${SELF_HOST}/`)) {
    target = target.slice(SELF_HOST.length); // strip prefix → keeps leading /
  }

  // Ensure internal paths begin with /
  if (!target.startsWith('/') && !target.startsWith('http')) {
    target = `/${target}`;
  }

  // Skip self-references (would create infinite redirect loops).
  if (source === target) {
    selfRefCount++;
    issues.push(`SKIP self-ref: ${source}`);
    continue;
  }

  // Track duplicates.
  if (map.has(source)) {
    dupeCount++;
    issues.push(`DUPE source "${source}" → was "${map.get(source)}", now "${target}" (overwrite)`);
  }

  map.set(source, target);
}

// Apply manual overrides — corrects CSV destinations that point at
// non-existent paths in the Astro routing tree.
let overrideCount = 0;
for (const [src, tgt] of Object.entries(OVERRIDES)) {
  if (map.has(src) && map.get(src) !== tgt) {
    issues.push(`OVERRIDE ${src}: "${map.get(src)}" → "${tgt}"`);
    overrideCount++;
  }
  map.set(src, tgt);
}

// Sort so the output is stable across runs (alphabetical by source).
const sorted = [...map.entries()].sort(([a], [b]) => a.localeCompare(b));

// Generate the TS file.
const lines_out = [
  '// AUTO-GENERATED by scripts/generate-redirects.mjs',
  '// DO NOT EDIT BY HAND — re-run the script to regenerate.',
  '//',
  '// Source: ../allsafeit-webflow/allsafe-REDIRECTS.csv (exported from Webflow).',
  `// Generated: ${new Date().toISOString().split('T')[0]} (${sorted.length} entries).`,
  '//',
  '// Consumed by astro.config.mjs `redirects` option. Astro emits a 301 by',
  '// default for each entry. The Cloudflare Worker handles the redirect at',
  '// the edge — no extra Worker code required.',
  '',
  'export const LEGACY_REDIRECTS: Record<string, string> = {',
];

for (const [source, target] of sorted) {
  // Escape any quote inside the source/target (none expected, but safe).
  const safeSource = JSON.stringify(source);
  const safeTarget = JSON.stringify(target);
  lines_out.push(`  ${safeSource}: ${safeTarget},`);
}

lines_out.push('};');
lines_out.push('');

// Make sure the output dir exists.
mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, lines_out.join('\n'), 'utf-8');

// Report.
console.log(`✓ Wrote ${sorted.length} redirects to ${OUT_PATH}`);
console.log(`  - Input rows:        ${rows.length}`);
console.log(`  - Duplicates merged: ${dupeCount}`);
console.log(`  - Self-refs skipped: ${selfRefCount}`);
console.log(`  - Manual overrides:  ${overrideCount}`);
if (issues.length > 0) {
  console.log('\nIssues:');
  for (const issue of issues) console.log(`  ${issue}`);
}
