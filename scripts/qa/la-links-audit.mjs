#!/usr/bin/env node
// Site-wide link audit: Webflow vs Astro. Deterministic — pure HTTP fetch + string parsing,
// no LLM, no randomness. Grew out of Nadeem's 3 LA-page flags (2026-07-12) but runs sitewide
// by default since the same failure modes (Tina rich-text stripping attributes, dead hrefs) can
// hit any page:
//   (1) link attributes not present  → rel/target diff on external links present on both sides
//   (2) internal links not working   → live HTTP status check on every internal href on Astro
//   (3) service cards links removed  → card-context link presence diff (added/removed)
// "Design is buggy for some sections" is NOT checked here — a static fetch can't see layout/
// animation. Re-run visual-parity.mjs (screenshot pixel diff) for that one.
//
// Usage:
//   node la-links-audit.mjs                 # full site (every shared path, Webflow ∩ Astro)
//   node la-links-audit.mjs [NEW_BASE]       # same, against a different NEW host (run-all.sh convention)
//   node la-links-audit.mjs --la             # just the 12-page LA set this was born from
//   node la-links-audit.mjs /path1 /path2    # explicit paths
//   OLD=… node la-links-audit.mjs            # override the Webflow baseline
//
// OLD = Webflow baseline (staging survives the cutover), NEW = live Astro.

import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));

const argv = process.argv.slice(2);
const pathArgs = argv.filter(a => a.startsWith('/'));
const baseArg = argv.find(a => /^https?:\/\//i.test(a));

const OLD = (process.env.OLD || 'https://allsafeit.webflow.io').replace(/\/$/, '');
const NEW = (baseArg || process.env.NEW || 'https://www.allsafeit.com').replace(/\/$/, '');

const LA_PATHS = [
  '/locations/managed-it-services-los-angeles',
  '/locations/cloud-services-los-angeles',
  '/locations/cybersecurity-services-los-angeles',
  '/locations/it-consulting-los-angeles',
  '/industries/healthcare-it-services-los-angeles',
  '/industries/hospitality-it-services-los-angeles',
  '/industries/it-services-for-business-management-los-angeles',
  '/industries/it-services-for-construction-los-angeles',
  '/industries/it-services-for-manufacturing-los-angeles',
  '/industries/it-services-for-media-industry-los-angeles',
  '/industries/it-services-for-non-profit-los-angeles',
  '/industries/retail-it-services-los-angeles',
];

const hostOf = u => { try { return new URL(u, NEW).host.replace(/^www\./, ''); } catch { return ''; } };
const isInternal = u => { const h = hostOf(u); return h === 'allsafeit.com' || h === 'allsafeit.webflow.io' || u.startsWith('/') || u.startsWith('#'); };
const isExt = u => /^https?:/i.test(u) && !isInternal(u);
const normPath = u => { try { return new URL(u, NEW).pathname.replace(/\/$/, '') || '/'; } catch { return u.split('#')[0].replace(/\/$/, '') || u; } };
const extKey = u => { try { const x = new URL(u); return (x.host.replace(/^www\./, '') + x.pathname).replace(/\/$/, '').toLowerCase(); } catch { return u.toLowerCase(); } };

// ponytail: "in a card" = nearest PRECEDING class="...card..." in document order, not real DOM
// ancestry (no HTML parser here, matches the regex style of the sibling scripts). Good enough
// to surface candidates — verify visually before removing anything.
function extractLinks(html) {
  const classPositions = [];
  const CLASS_RE = /class="([^"]*)"/g;
  let cm;
  while ((cm = CLASS_RE.exec(html))) classPositions.push({ pos: cm.index, cls: cm[1] });
  const nearestIsCard = pos => {
    for (let i = classPositions.length - 1; i >= 0; i--) {
      if (classPositions[i].pos > pos) continue;
      return /card/i.test(classPositions[i].cls);
    }
    return false;
  };

  const links = [];
  const A_RE = /<a\s+([^>]*)href=["']([^"']+)["']([^>]*)>/gi;
  let m;
  while ((m = A_RE.exec(html))) {
    const attrs = `${m[1]} ${m[3]}`;
    const href = m[2];
    if (!href || href.startsWith('javascript:') || href.startsWith('#')) continue;
    const rel = (attrs.match(/rel=["']([^"']+)["']/i) || [, ''])[1];
    const target = (attrs.match(/target=["']([^"']+)["']/i) || [, ''])[1];
    links.push({ href, rel, target, inCard: nearestIsCard(m.index) });
  }
  return links;
}

async function fetchLinks(base, path) {
  const res = await fetch(base + path);
  return { status: res.status, links: extractLinks(await res.text()) };
}

const statusCache = new Map();
async function checkStatus(url) {
  if (statusCache.has(url)) return statusCache.get(url);
  let status;
  try {
    let res = await fetch(url, { method: 'HEAD' });
    if (res.status === 405 || res.status === 501) res = await fetch(url, { method: 'GET' });
    status = res.status;
  } catch { status = 0; }
  statusCache.set(url, status);
  return status;
}

async function auditPath(path) {
  let o, n;
  try { [o, n] = await Promise.all([fetchLinks(OLD, path), fetchLinks(NEW, path)]); }
  catch (e) { console.log(`\n${path}\n  ⚠️ fetch error: ${e.message}`); return { path, error: true }; }

  // 1. rel/target ATTRIBUTES LOST on external links present on both sides (host+path key).
  // Only the WF-had-it/AS-dropped-it direction is a regression — AS adding noopener/noreferrer
  // that WF never had is Astro being safer, not a bug, so that direction is never flagged.
  const relTokens = s => new Set((s || '').toLowerCase().split(/\s+/).filter(Boolean));
  const oExt = new Map(), nExt = new Map();
  for (const l of o.links) if (isExt(l.href)) oExt.set(extKey(l.href), l);
  for (const l of n.links) if (isExt(l.href)) nExt.set(extKey(l.href), l);
  const attrDiffs = [];
  for (const [k, ol] of oExt) {
    const nl = nExt.get(k);
    if (!nl) continue; // presence diffs are page-parity.mjs's job, not this script's
    const lostRel = [...relTokens(ol.rel)].filter(t => !relTokens(nl.rel).has(t));
    const lostTarget = ol.target && !nl.target;
    if (lostRel.length || lostTarget) {
      attrDiffs.push({ href: ol.href, oldRel: ol.rel, newRel: nl.rel, oldTarget: ol.target, newTarget: nl.target, lostRel });
    }
  }

  // 2. internal links on Astro that don't resolve (real HTTP status, redirects followed)
  const nInt = [...new Set(n.links.filter(l => isInternal(l.href)).map(l => normPath(l.href)))];
  const CHUNK = 8;
  const statuses = [];
  for (let i = 0; i < nInt.length; i += CHUNK) {
    statuses.push(...await Promise.all(nInt.slice(i, i + CHUNK).map(async p => ({ path: p, status: await checkStatus(NEW + p) }))));
  }
  const broken = statuses.filter(s => s.status === 0 || s.status >= 400);

  // 3. card-context link diffs (by normalized path, domain-agnostic)
  const oCard = new Map(), nCard = new Map();
  for (const l of o.links) if (l.inCard) oCard.set(normPath(l.href), l.href);
  for (const l of n.links) if (l.inCard) nCard.set(normPath(l.href), l.href);
  const cardAdded = [...nCard].filter(([k]) => !oCard.has(k)).map(([, u]) => u);
  const cardRemoved = [...oCard].filter(([k]) => !nCard.has(k)).map(([, u]) => u);

  const flags = [];
  if (attrDiffs.length) flags.push(`${attrDiffs.length} rel/target diff`);
  if (broken.length) flags.push(`${broken.length} broken internal link${broken.length > 1 ? 's' : ''}`);
  if (cardAdded.length) flags.push(`${cardAdded.length} card-link added`);
  if (cardRemoved.length) flags.push(`${cardRemoved.length} card-link removed`);

  console.log(`\n${'═'.repeat(70)}\n${path}   ${flags.length ? '⚠️  ' + flags.join(' · ') : '✅ clean'}`);
  attrDiffs.forEach(d => console.log(`  ⤷ ${d.href}\n      WF  rel="${d.oldRel}" target="${d.oldTarget}"\n      AS  rel="${d.newRel}" target="${d.newTarget}"`));
  broken.forEach(b => console.log(`  ⤷ BROKEN ${b.path} → ${b.status}`));
  cardAdded.forEach(u => console.log(`  ⤷ card-link ADDED on Astro (candidate to remove): ${u}`));
  cardRemoved.forEach(u => console.log(`  ⤷ card-link on Webflow, gone on Astro: ${u}`));

  return { path, attrDiffs, broken, cardAdded, cardRemoved, flags };
}

// ── main ──
let paths;
if (pathArgs.length) paths = pathArgs;
else if (argv.includes('--la')) paths = LA_PATHS;
else {
  const smPaths = async (base, sm) => [...(await (await fetch(base + sm)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(m => m[1].replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '') || '/');
  const wf = new Set(await smPaths(OLD, '/sitemap.xml'));
  const as = new Set(await smPaths(NEW, '/sitemap-0.xml'));
  paths = [...wf].filter(p => as.has(p)).sort();
  console.log(`Full-site mode: ${paths.length} shared paths (Webflow ∩ Astro).`);
}

console.log(`OLD (Webflow) ${OLD}\nNEW (Astro)   ${NEW}\nAuditing ${paths.length} page(s)…`);

const results = [];
for (let i = 0; i < paths.length; i += 6) results.push(...await Promise.all(paths.slice(i, i + 6).map(auditPath)));

const ok = results.filter(r => !r.error);
const bad = ok.filter(r => r.flags.length);
console.log(`\n${'═'.repeat(70)}\nSUMMARY: ${ok.length} pages, ${bad.length} with issues`);

const md = [`# Link audit — ${OLD} vs ${NEW}`, '', `${ok.length} pages checked, ${bad.length} with issues. Design/visual bugs not covered — use visual-parity.mjs.`, ''];
for (const r of ok) {
  if (!r.flags.length) continue;
  md.push(`## ${r.path}`, r.flags.join(' · '), '');
  if (r.attrDiffs.length) { md.push('**rel/target attribute diffs (external links present on both sides):**'); r.attrDiffs.forEach(d => md.push(`- \`${d.href}\` — WF \`rel="${d.oldRel}" target="${d.oldTarget}"\` -> AS \`rel="${d.newRel}" target="${d.newTarget}"\``)); md.push(''); }
  if (r.broken.length) { md.push('**broken internal links (live status check):**'); r.broken.forEach(b => md.push(`- \`${b.path}\` -> ${b.status}`)); md.push(''); }
  if (r.cardAdded.length) { md.push('**card-context links added on Astro (candidates to remove):**'); r.cardAdded.forEach(u => md.push(`- \`${u}\``)); md.push(''); }
  if (r.cardRemoved.length) { md.push('**card-context links on Webflow, missing on Astro:**'); r.cardRemoved.forEach(u => md.push(`- \`${u}\``)); md.push(''); }
}
if (!bad.length) md.push('All pages clean on the checks this script covers.');
writeFileSync(join(HERE, 'la-links-audit.md'), md.join('\n'));
writeFileSync(join(HERE, 'la-links-audit.json'), JSON.stringify({ old: OLD, new: NEW, checked: ok.length, flagged: bad.length, pages: bad }, null, 2));
console.log(`\nWrote la-links-audit.md + la-links-audit.json`);
process.exitCode = bad.length ? 1 : 0;
