# AllSafe IT — Project Documentation

> Production website for AllSafe IT, built on Astro + TinaCMS.
> Migrated from a Webflow site (allsafeit.com) in 2026.
> Devs can use this as refrence

---

## Overview

This is a static-first marketing + blog website for **AllSafe IT** — a Los
Angeles managed IT services provider. The site is built with **Astro 5**,
content is authored through **TinaCMS** (which writes MDX/Markdown files
back to the git repo), and deployed as static HTML.

**Live site**: https://www.allsafeit.com
**Project root**: `C:\Users\USER\Desktop\Project\tina-astro-starter-main\tina-astro-starter-main`

The website was migrated from Webflow CMS to a self-hosted Astro+Tina
stack to gain editor control, a git-based content workflow, performance
gains from static generation, and to remove the Webflow vendor dependency.

---

## Tech Stack

| Layer                                 | Choice                                     | Version                           |
| ------------------------------------- | ------------------------------------------ | --------------------------------- |
| Framework                             | [Astro](https://astro.build)               | ^5.16.16                          |
| Headless CMS                          | [TinaCMS](https://tina.io)                 | ^3.8.1 (CLI ^2.3.1)               |
| UI runtime (for Tina components only) | React                                      | 18.3.1                            |
| Styling                               | [Tailwind CSS v4](https://tailwindcss.com) | ^4.1.14 (via `@tailwindcss/vite`) |
| MDX                                   | `@astrojs/mdx`                             | ^4.3.13                           |
| Sitemap                               | `@astrojs/sitemap`                         | ^3.7.0                            |
| Forms anti-spam                       | Cloudflare Turnstile                       | —                                 |
| Node                                  | 22.12.0+                                   | (managed via `engines.node`)      |
| Editor (recommended)                  | VS Code with Astro + ESLint extensions     | —                                 |

---

## Quick Start

### Prerequisites

- Node.js ≥ 22.12.0
- A GitHub account with access to this repository
- (For production) A TinaCMS Cloud account at https://app.tina.io

### Install

```powershell
git clone <repo-url>
cd tina-astro-starter-main
npm install
```

### Local Development

There are **two** dev modes. Pick the right one:

```powershell
# Fast site-only dev (no Tina admin loaded)
npm run dev
# → http://localhost:4321

# Full local dev with Tina admin
npm run tdev
# → http://localhost:4321/  (site)
# → http://localhost:4321/admin  (Tina admin)
```

For editor-facing work, use `tdev`. For pure component/style iteration,
`dev` is faster.

### Environment Variables

Copy `.env.example` (if present) or create `.env` with:

```
# Tina Cloud (required for `npm run build`; not needed for `npm run dev`/`tdev`)
PUBLIC_TINA_CLIENT_ID=<your-tina-project-client-id>
TINA_TOKEN=<your-tina-read-token>

# Webflow API (only needed if re-running the migration ETL script)
WEBFLOW_TOKEN=<webflow-site-token>

# Optional: override the canonical site URL for sitemap generation
# SITE_URL=https://www.allsafeit.com
```

The `.env` file is git-ignored. Never commit secrets.

---

## Available Commands

| Command                   | Description                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------ |
| `npm run dev`             | Astro dev server on port 4321 (no Tina admin)                                                    |
| `npm run tdev`            | TinaCMS dev server + Astro dev server (admin available at `/admin`)                              |
| `npm run build`           | Full production build: `tinacms build && astro build` — requires Tina Cloud env vars             |
| `npm run preview`         | Serve the `dist/` build locally (smoke test before deploy)                                       |
| `npm run migrate:webflow` | One-off ETL script — pulls Webflow CMS items to MDX. See [Migration History](#migration-history) |
| `npm run astro -- <cmd>`  | Run any Astro CLI command (e.g. `npm run astro -- check`)                                        |

The `migrate:webflow` script supports flags: `--dry-run`, `--limit=N`,
`--only=collection-a,collection-b`, `--skip-assets`. Run with `--help` for
the full list.

---

## Project Structure

```
.
├── astro.config.mjs                # Astro config — see "Custom Vite plugins" below
├── tailwind.config.mjs             # Tailwind v4 design tokens (mostly CSS-var driven)
├── tsconfig.json                   # Strict TS + React JSX
├── package.json
├── .env                            # local secrets (git-ignored)
├── astro-tina-directive/           # Custom `client:tina` directive for visual editing
├── public/                         # Static assets served at root
│   ├── admin/                      # Tina admin SPA (built by `tinacms build`/`dev`)
│   ├── images/                     # All public images, organized by collection
│   │   ├── blog/<slug>/
│   │   ├── industry/<slug>/
│   │   ├── service/<category>/<slug>/
│   │   └── ...
│   └── files/                      # Static PDFs etc.
├── scripts/
│   ├── migrate-webflow/            # ETL: Webflow → Tina/MDX
│   │   ├── index.ts                # CLI entry
│   │   ├── webflow.ts              # Webflow API client
│   │   ├── assets.ts               # Asset downloader + URL rewrite
│   │   ├── markdown.ts             # HTML → MDX (Turndown + curly-brace escape)
│   │   ├── frontmatter.ts          # YAML frontmatter writer
│   │   ├── lookup.ts               # Reference resolver
│   │   └── collections/            # One converter per collection
│   ├── fix-mdx-curly-braces.mjs    # One-off MDX rescue tool
│   └── extract-webflow-css.mjs     # CSS audit helper
├── tina/                           # TinaCMS schema
│   ├── config.ts                   # Master config — registers all collections
│   ├── collections/                # One file per collection
│   │   ├── blog.ts                 # Blog Posts (refs blogCategory + author)
│   │   ├── blog-category.ts        # Categories (referenced by blog)
│   │   ├── author.ts               # Authors (referenced by blog)
│   │   ├── industry.ts             # Industry vertical pages
│   │   ├── service-managed-it.ts
│   │   ├── service-cybersecurity.ts
│   │   ├── service-it-consulting.ts
│   │   ├── service-it-infrastructure-and-cloud.ts
│   │   ├── customer.ts             # Case studies (Phase 2)
│   │   ├── testimonial.ts          # Phase 2
│   │   ├── team-member.ts          # Phase 2
│   │   ├── job-opening.ts          # Phase 2
│   │   ├── career.ts               # Phase 2
│   │   ├── professional-service.ts # Phase 2
│   │   ├── global-config.ts        # Currently DISABLED — see Known Issues
│   │   └── shared/                 # Reusable field fragments
│   │       ├── seo.ts              # metaTitle + metaDescription
│   │       ├── faqs.ts             # FAQ object-list
│   │       ├── cta.ts              # CTA body override
│   │       ├── status.ts           # published/draft/archived enum
│   │       └── service-fields.ts   # Shared field set for all 4 service collections
│   └── __generated__/              # GraphQL client + types (regenerated; safe to delete)
└── src/
    ├── content.config.ts           # Astro content collection schemas (Zod)
    ├── content/                    # All MDX/MD/JSON content
    │   ├── blog/<slug>.mdx
    │   ├── blog-category/<slug>.json
    │   ├── author/<slug>.md
    │   ├── industries/<slug>.mdx
    │   └── services/<category>/<slug>.mdx
    ├── layouts/
    │   └── Base.astro              # Master page layout (SEO, navbar, footer, font preload)
    ├── pages/                      # File-based routing
    │   ├── index.astro             # Homepage
    │   ├── blog/[slug].astro       # Blog post detail
    │   ├── blog-categories/[slug].astro
    │   ├── author/[slug].astro
    │   ├── industries/[slug].astro
    │   ├── services/[category]/[slug].astro
    │   └── ... (static pages: about-us, contact-us, location pages, etc.)
    ├── components/
    │   ├── Base components (Container, Section, Button, Navbar, Footer, etc.)
    │   ├── primitives/
    │   │   └── Icon.astro
    │   ├── sections/               # Drop-in page-section blocks (40+ components)
    │   │   ├── HeroSplit.astro
    │   │   ├── FaqSection.astro
    │   │   ├── TestimonialsSlider.astro
    │   │   └── ... etc
    │   └── forms/                  # Dedicated forms (one per Webflow form)
    │       ├── InquiryForm.astro
    │       ├── EbookEmailForm.astro
    │       └── AssetTagReportingForm.astro
    ├── data/                       # Static data (testimonials, FAQs, navigation, schemas)
    ├── styles/
    │   └── global.css              # Design tokens, base typography, breakpoints
    └── scripts/                    # Browser scripts (init, nav, slider)
```

---

## Content Architecture

### Astro content collections vs Tina collections

Two parallel schema systems:

1. **Tina collections** (`tina/collections/*`) — define the editor experience: what fields show in the admin, validation rules, defaults
2. **Astro Zod schemas** (`src/content.config.ts`) — define what data shape Astro expects when rendering pages

Both **read and write the same MDX/MD/JSON files on disk**. They must stay
in sync but can have slightly different validation strictness (e.g. some
fields are required in Tina but optional in Zod, because legacy migrated
items have empty fields).

### Storage format per collection

| Collection                  | File format                     | Path pattern                                 |
| --------------------------- | ------------------------------- | -------------------------------------------- |
| blog                        | MDX (rich body + frontmatter)   | `src/content/blog/<slug>.mdx`                |
| blogCategory                | JSON (metadata-only)            | `src/content/blog-category/<slug>.json`      |
| author                      | MD (markdown bio + frontmatter) | `src/content/author/<slug>.md`               |
| industry                    | MDX                             | `src/content/industries/<slug>.mdx`          |
| service-\*                  | MDX                             | `src/content/services/<category>/<slug>.mdx` |
| customer, testimonial, etc. | MDX                             | `src/content/<collection>/<slug>.mdx`        |

### References

Only two cross-collection references:

- `blog.category` → `blogCategory` collection (single-reference)
- `blog.author` → `author` collection (single-reference)

References are stored as the referenced item's filename slug (e.g. `category: business` in a blog post's frontmatter).

### Status field

Every collection has a `status: published | draft | archived` field
(defaults to `published`). Astro page templates can filter on this to
exclude non-published items from production builds while keeping them
editable in Tina.

### Image handling

All images live under `public/images/<collection>/<slug>/<filename>`. The
Tina config (`tina/config.ts`) is set to `mediaRoot: "images"` so that
when an editor uploads through the admin, the file lands at the same
convention and the saved frontmatter path matches what Astro expects.

---

## Tina CMS Setup

### Local dev workflow

```powershell
npm run tdev
```

This boots both:

- Tina dev server (port 4001) — admin SPA + GraphQL endpoint
- Astro dev server (port 4321) — the actual site

Visit `http://localhost:4321/admin`. The admin reads/writes the local
content files directly — no cloud round-trip in dev mode.

### Production / Tina Cloud

`npm run build` runs `tinacms build && astro build`. The first step
validates the schema against Tina Cloud and compiles the admin SPA with
your project's clientId baked in.

Required env vars (see `.env` setup above):

- `PUBLIC_TINA_CLIENT_ID` — the project's UUID
- `TINA_TOKEN` — a read token from the project's API tokens page

Setting up a new Tina Cloud project:

1. https://app.tina.io → Create Project → connect this GitHub repo
2. Wait for initial repo sync (~3–10 min for first index)
3. Generate Client ID + Token from the project dashboard
4. Paste into `.env`
5. `npm run build` should now succeed

---

## Custom Vite plugins (in `astro.config.mjs`)

### `tinaAdminDevFix`

A dev-only Vite middleware that does **two things**:

1. Redirects `/admin` → `/admin/index.html` (Astro doesn't auto-resolve
   directory-index for files served from `public/`)
2. Patches a bug in `@tinacms/cli@2.3.1` where the admin stub HTML has
   asset URLs without the `/admin/` base prefix — leads to "Failed
   loading TinaCMS assets" errors. The middleware reads the stub from
   disk, rewrites the URLs, and serves the patched HTML on the fly.

In production builds, neither of these matters: `tinacms build` writes a
proper bundled SPA, and static hosts (Vercel/Netlify) handle directory
indexes natively.

---

## Migration History

### Phase 0 — Schema Scaffolding (complete)

- Tina collections created for all 14 entities
- Astro Zod schemas added
- 4-way service split (matches Webflow's structure)
- `status` field added to all collections
- Astro page templates added for `blog-categories/[slug]` and `author/[slug]`

### Phase 1 — Core Editorial ETL (complete)

Migrated via `scripts/migrate-webflow/`. Results:

| Collection                          | Items         | Assets                    |
| ----------------------------------- | ------------- | ------------------------- |
| blog-category                       | 3             | 0                         |
| author                              | 1             | 1                         |
| blog                                | 202           | 588                       |
| industry                            | 8             | 40                        |
| service-managed-it                  | 6             | (in services total)       |
| service-cybersecurity               | 5             |                           |
| service-it-consulting               | 7             |                           |
| service-it-infrastructure-and-cloud | 7             | services: 59 total        |
| **TOTAL Phase 1**                   | **239 items** | **~690 assets / ~125 MB** |

### Phase 2 — Secondary Collections (complete)

| Collection           | Items                              |
| -------------------- | ---------------------------------- |
| customer             | 0 (Webflow's collection was empty) |
| testimonial          | 25                                 |
| team-member          | 12                                 |
| job-opening          | 2                                  |
| career               | 1                                  |
| professional-service | 7                                  |
| **TOTAL Phase 2**    | **47 items**                       |

### Phase 3 — Tina Cloud setup (in progress)

- `npm run build` requires valid Tina Cloud credentials
- See [Production Deployment](#production-deployment) for setup steps

---

## Form Components

Three dedicated form components, one per unique Webflow form. **Not
extended from each other** — each is a self-contained component for
context-specific evolution:

| Component                     | Where used                                                                        |
| ----------------------------- | --------------------------------------------------------------------------------- |
| `InquiryForm.astro`           | `/contact-us`, all CMS-templated detail pages, homepage bottom — 17-field inquiry |
| `EbookEmailForm.astro`        | Homepage EbookCta section, ebook landing pages — 1-field email capture            |
| `AssetTagReportingForm.astro` | `/client-asset-tag-reporting` — replaces Webflow's Basin iframe                   |

All forms use Cloudflare Turnstile (site key in the components). Form
submission destinations need to be wired up to whatever backend you use
(Netlify Forms, Formspree, Basin, etc.) before deployment.

---

## Known Issues & Gotchas

### Editorial data quality (from migration)

Issues Webflow had that we faithfully preserved — editors should clean up
incrementally via Tina admin:

- 104 / 202 blog posts missing `featuredImageAlt` (accessibility regression)
- 8 blog posts missing `category`
- 3 blog posts missing `lead` (excerpt)
- 1 blog post (`return-policy`) missing `author`
- All 8 industries have empty `sub-heading` (mapped from Webflow's empty `lead`)
- 2 industries have swapped name↔slug (Webflow editor error: "Manufacturing" → `it-services-for-construction-los-angeles`)

These are accepted in the Zod schema as optional fields with template-side fallbacks.

### `GlobalConfigCollection` is disabled

Commented out in `tina/config.ts`. Re-enable when ready to give editors
control over Navbar/Footer/global SEO. Steps:

1. Uncomment the import + the array entry
2. Create `src/content/config/config.json` with shape `{ seo, nav, contactLinks }`
3. Wire `Navbar.astro` / `Footer.astro` to read from that JSON

### Astro renders bare `<h2>` at h4-size

Webflow's design uses `<h2>` semantic tags at h4 visual scale (32px),
reserving the larger h2-size (51px) for `.h2` utility class. Our
`global.css` matches this. If you want a real 51px heading, use `<h2 class="h2">…</h2>`.

### Windows MAX_PATH

Some migrated blog images have very long filenames (Google AI Studio
generated paths). Windows' default 260-char path limit can choke git
operations. Fix:

```powershell
git config --global core.longpaths true
```

### Image filenames have ugly hashes

Some Webflow assets come with hex-hash prefixes the converter couldn't
fully clean. They render fine but look noisy in URLs. Acceptable; can be
batch-renamed later if desired.

---

## Production Deployment

### Build verification (do this before first deploy)

```powershell
# With valid Tina Cloud env vars in .env
npm run build
npm run preview
# Visit http://localhost:4321
# Visit http://localhost:4321/admin (should show real Tina admin, not error)
```

### Deployment platform setup

Tested with: **Vercel**, **Netlify**, **Cloudflare Pages**. All work with the same config:

| Setting          | Value                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------- |
| Build command    | `npm run build`                                                                         |
| Output directory | `dist`                                                                                  |
| Node version     | 22.x                                                                                    |
| Env vars         | `PUBLIC_TINA_CLIENT_ID`, `TINA_TOKEN` (NOT `WEBFLOW_TOKEN` — that's only for migration) |

The site is fully static — no server runtime needed. The admin SPA at
`/admin` is also static and authenticates against Tina Cloud at runtime.

---

## Useful References

| Topic                     | Link                                                    |
| ------------------------- | ------------------------------------------------------- |
| Astro docs                | https://docs.astro.build                                |
| Astro Content Collections | https://docs.astro.build/en/guides/content-collections/ |
| Tina docs                 | https://tina.io/docs                                    |
| Tina collections schema   | https://tina.io/docs/reference/types/                   |
| Tina Cloud                | https://app.tina.io                                     |
| Webflow Data API v2       | https://developers.webflow.com/v2.0.0/reference/intro   |
| Cloudflare Turnstile      | https://developers.cloudflare.com/turnstile/            |
| Tailwind v4               | https://tailwindcss.com/docs/v4-beta                    |

---

## Migration Source Material (for future reference)

The migration was driven from the live Webflow site at `www.allsafeit.com`:

| Webflow item   | Value                      |
| -------------- | -------------------------- |
| Site ID        | `691bbcb19d346b7748f2fd5b` |
| Workspace ID   | `67bcb5809a9df4cb04f5ac95` |
| Default branch | `main`                     |
| Locale         | English only               |

Original Webflow had **14 CMS collections** (all migrated). The ETL
script in `scripts/migrate-webflow/` is idempotent — re-running it pulls
the latest from Webflow and updates files. If you need to resync content
from Webflow (e.g. to pull editorial changes made there after migration),
you can still do so as long as the `WEBFLOW_TOKEN` is valid.
