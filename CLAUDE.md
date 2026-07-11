# CLAUDE.md — allsafeit-astro-website

Source for **allsafeit.com**. Astro + TinaCMS, deployed as a **Cloudflare Worker**.
Migrating off Webflow — cutover imminent. Planning/status lives in the vault project
`allsafeit-website-migration` (not in this repo).

The README is human onboarding and has drifted. Where they disagree, this file is right:
it's **Astro 5.16**, not 6; a **Cloudflare Worker** (`dist/_worker.js`), not Pages; redirects
live in `src/data/redirects.ts`, not a `_redirects` file.

## The content model — three tiers (read before editing any page copy)

Content is edited two ways that hit the **same git-backed markdown/JSON**: directly in the
repo (CLI), or through TinaCMS Cloud (the `/admin` app, for non-devs). Tina is a UI over these
files, not a separate store — the CLI is a strict superset of what Tina can do. But pages fall
into three tiers, and the tier decides who can edit a page and which file wins.

**Tier 1 — collection markdown (the bulk).** `src/content/{blog,testimonial,industries,
team-member,professional-service,author,career,job-opening}/` and `src/content/services/<pillar>/`.
Rendered by dynamic routes (`blog/[slug].astro`, `services/[category]/[slug].astro`,
`locations/[slug].astro`, etc.). One source of truth = the content file. Edit freely from CLI or
Tina, no ambiguity.

**Tier 2 — the eight `page`-collection pages.** These have a `.astro` shell in `src/pages/` AND a
JSON entry in `src/content/pages/`. Two sub-patterns:

- **Homepage** (`index.astro` → `home.json`): pure **block list** (`_template: "blocks"`, ~16
  ordered blocks rendered by `components/Blocks.astro`). All copy is in the JSON. No hardcoded
  fallback — a missing/malformed `home.json` throws. Cleanest page in the repo. Edit `home.json`.

- **The other seven** (`about-us`, `contact-us`, `areas-we-serve`, `careers`, `why-choose-us`,
  `support`, `testimonials`): the `.astro` shell holds a **full set of hardcoded copy constants**
  plus a `pick(cmsValue, hardcodedDefault)` cascade. Each `.astro` reads its JSON entry and, per
  field, uses the CMS value if non-blank else the constant.

  **The trap:** the live copy is the JSON in `src/content/pages/*.json` (currently fully
  populated, so CMS wins on every field). Editing the hardcoded constant inside the `.astro` does
  **nothing** — the non-blank JSON overrides it. To change these pages, edit the `.json`, not the
  `.astro`. The constants are only a safety net so a blank JSON can't render a broken page. The
  one real gotcha: blanking a field in Tina resurrects the old hardcoded default, which may not be
  what you expect.

**Tier 3 — pure hardcoded `.astro` (~17 pages).** `product-descriptions`, `makeadifference`,
`hris`, the 3 co-managed ebook pages, `client-asset-tag-reporting`, `customer-referral-program`,
`lead-magnet-download`, `positive-experience-program-google`,
`how-to-submit-an-add-or-remove-user-request`, `allsafe-app-clear-login-authorization`,
`it-services-for-manufacturing-los-angeles`, `work-smarter-share-safer-lunch-learn-pasadena`,
`thank-you`, `form-not-received`, `unsubscribed`. **Invisible to Tina** — a dev is the only way to
change them. (This is why `/product-descriptions` lost ~81% of its text: hardcoded, so the content
migration skipped it.) Tracked as a delegated task to convert these to `page`-collection entries.

Quick check for any page: `grep -l "getEntry('page'" src/pages/*.astro` → Tier 2; the rest of
`src/pages/*.astro` (minus `404`/`sitemap`) → Tier 3.

## Build & deploy

```bash
npm run build   # tinacms build --skip-cloud-checks
                #   → node scripts/generate-sitemap-overrides.mjs
                #   → astro build
                #   → tsx scripts/build-worker-wrapper.mjs   (wraps dist into the Worker)
npm run tdev    # tinacms dev -c "astro dev"  — run the editor UI locally against the repo
npm run dev     # astro only, no Tina
```

- **Output:** `output: 'static'` by default (`@astrojs/cloudflare` v12 adapter); individual routes
  opt into on-demand SSR. Final artifact is a Worker at `dist/_worker.js` (see `wrangler.jsonc`).
- **Deploy trigger:** *likely* Cloudflare Workers Builds watching `main` (branch
  `cloudflare/workers-autoconfig` + README both point that way). **Unconfirmed — verify in the CF
  dashboard.** No GitHub Actions in the repo. If it's not auto-wired, prod ships via manual
  `wrangler deploy`, which would be a single-contractor dependency worth closing before cutover.
- `main` → production (`allsafeit.com` after DNS cutover). Other branches → preview deploys.

## Footguns

- **Node 22.12+, not newer.** Tina's `better-sqlite3` native dep breaks on Node 25. `.nvmrc` pins
  it; use `fnm`/`nvm`.
- **Env vars (from 1Password `TinaCloud — allsafeit-website`).** `.env` needs the TinaCloud client
  ID + read tokens, and for search **both** `TINA_SEARCH_TOKEN` and `VITE_TINA_SEARCH_ENABLED=true`
  — the config gates on two signals (Node build side + Vite browser side); miss either and admin
  search silently drops. See the header comment in `tina/config.ts`.
- **Redirects** are code, not a `_redirects` file: `src/data/redirects.ts` (`LEGACY_REDIRECTS`,
  imported by `astro.config.mjs`) + `scripts/generate-redirects.mjs`. `wrangler.jsonc` sets
  `html_handling: "drop-trailing-slash"` — trailing-slash normalization is the adapter's job, not
  a rule you add.
- **Content schema** is validated in `src/content.config.ts` — change field shapes there before
  adding frontmatter keys, or the build fails validation. Tina collection schemas in `tina/` must
  stay in sync with it.
- `canonical`/`og:image` are hardcoded to the prod `www.allsafeit.com` domain by design — they
  resolve at cutover, so pre-cutover crawls will flag them as broken. Not a bug.

## Migration-check toolkit

Lives in the **vault**, not this repo: `projects/marketing/seo/run-all.sh` (URL/content/schema
parity, CWV via PSI, tech-SEO crawl, preflight). Run it against the Worker preview URL before
cutover; it regenerates `migration-report.html` as the punch-list.
