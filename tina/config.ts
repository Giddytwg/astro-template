import { defineConfig } from "tinacms";

// ─────────────────────────────────────────────────────────────
// Search enablement — dual-context gate
//
// Tina evaluates this config in two contexts:
//   1. Node CLI (`tinacms build`, `tinacms dev`) — uploads the search
//      index to Tina Cloud. Reads the real token from process.env
//      (populated by `.env`).
//   2. Vite browser bundle (the /admin app itself) — must render the
//      search UI. Vite shims `process.env.X` to `new Object({}).X`
//      (undefined) for arbitrary vars, so the old conditional evaluated
//      falsy in-browser and the search block was silently dropped from
//      the compiled admin config.
//
// Fix: check TWO signals so both contexts light up.
//   • Node side: process.env.TINA_SEARCH_TOKEN present
//   • Vite side: import.meta.env.VITE_TINA_SEARCH_ENABLED === 'true'
//     — Vite inlines VITE_-prefixed vars into the browser bundle at
//       build time from `.env`. The flag is a boolean marker, not the
//       token itself — the actual TINA_SEARCH_TOKEN never ships to the
//       browser.
//
// `.env` (local + prod) MUST have BOTH:
//   TINA_SEARCH_TOKEN=<real-indexer-token>
//   VITE_TINA_SEARCH_ENABLED=true
// ─────────────────────────────────────────────────────────────
const HAS_SEARCH_TOKEN =
  typeof process !== "undefined" && Boolean(process?.env?.TINA_SEARCH_TOKEN);
const SEARCH_ENABLED_IN_ADMIN =
  typeof import.meta !== "undefined" &&
  (import.meta as { env?: Record<string, string> }).env?.VITE_TINA_SEARCH_ENABLED === "true";
const SEARCH_ENABLED = HAS_SEARCH_TOKEN || SEARCH_ENABLED_IN_ADMIN;

// ── CMS collections (dynamic content lists) ──
import { BlogCollection } from "./collections/blog";
import { BlogCategoryCollection } from "./collections/blog-category";
import { AuthorCollection } from "./collections/author";
import { IndustryCollection } from "./collections/industry";
import { ServiceManagedItCollection } from "./collections/service-managed-it";
import { ServiceCybersecurityCollection } from "./collections/service-cybersecurity";
import { ServiceItConsultingCollection } from "./collections/service-it-consulting";
import { ServiceItInfrastructureCollection } from "./collections/service-it-infrastructure-and-cloud";
import { JobOpeningCollection } from "./collections/job-opening";
import { CareerCollection } from "./collections/career";
import { TeamMemberCollection } from "./collections/team-member";
import { CustomerCollection } from "./collections/customer";
import { TestimonialCollection } from "./collections/testimonial";
import { ProfessionalServiceCollection } from "./collections/professional-service";
// ── Pages (static editable pages + navigation) ──
import { PageCollection } from "./collections/page";
import { NavigationCollection } from "./collections/navigation";

// ─────────────────────────────────────────────────────────────
// GlobalConfigCollection — DISABLED for now.
//
// This collection would let editors manage site-wide settings
// (Navbar links, footer contact links, SEO defaults) from Tina.
// It's disabled until we're ready to give editors that control.
//
// To re-enable later:
//   1. Uncomment the import below.
//   2. Uncomment `GlobalConfigCollection` in the `collections` array.
//   3. Create the seed file `src/content/config/config.json` with
//      shape: { seo: {...}, nav: [...], contactLinks: [...] }.
//   4. Wire the Navbar/Footer .astro files to read from that JSON.
// ─────────────────────────────────────────────────────────────
// import { GlobalConfigCollection } from "./collections/global-config";

// hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,

  // Get these from tina.io.
  // clientId is PUBLIC (it's exposed in the browser / admin URL), so we keep a
  // hardcoded fallback — that way the build only depends on TINA_TOKEN being
  // present in the build env. The TOKEN is secret and must stay in env only.
  clientId:
    process.env.PUBLIC_TINA_CLIENT_ID ||
    process.env.NEXT_PUBLIC_TINA_CLIENT_ID ||
    // Real project ID — must match wrangler.jsonc's PUBLIC_TINA_CLIENT_ID.
    // Cloudflare Pages build-time env vars are separate from the runtime
    // wrangler.jsonc vars, so this fallback is what gets baked into the
    // admin bundle unless the same env var is set in CF Pages "Build"
    // → "Environment variables" (recommended: set it there too so this
    // string doesn't have to be kept in sync manually).
    "03829083-94cc-41c3-b059-57a5b4a5e6d0",
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      // Uploads go to `public/images/`; saved paths look like `/images/<file>`.
      // This matches the convention already used in every existing MDX file
      // (e.g. `featuredImage: /images/landscape-15.webp`).
      mediaRoot: "images",
      publicFolder: "public",
    },
  },

  // ─────────────────────────────────────────────────────────────
  // Search — Tina Cloud's built-in full-text index.
  //
  // The search bar in the Tina admin queries an index of every
  // collection registered below (blog posts, pages, services,
  // industries, authors, etc.). Editors can find any entry by name,
  // title, or body content from one search box.
  //
  // CONDITIONAL: search config is only included when TINA_SEARCH_TOKEN
  // is set. Tina's index-upload step fails the whole build with
  // "403 token does not allow access to this resource" if you provide
  // `search: { tina: { indexerToken: undefined } }` — so we OMIT the
  // search block entirely in environments without the token. Local dev
  // and first-time Cloudflare deploys keep building; search just
  // doesn't show up in the admin until the token is wired.
  //
  // Setup (one-time, in Tina Cloud dashboard):
  //   1. Go to app.tina.io → your project → Tokens
  //   2. Create a "Search Indexer Token" (separate from TINA_TOKEN)
  //   3. Add to env as TINA_SEARCH_TOKEN (build-time only — never
  //      shipped to the browser). On Cloudflare: Workers & Pages →
  //      project → Settings → Variables and Secrets → Secret type.
  //   4. Redeploy. Tina rebuilds the index on each deploy.
  //
  // Tuning:
  //   - indexBatchSize: items processed per indexing batch. 100 is
  //     the default; lower if Tina Cloud rate-limits during large
  //     re-indexes (200+ blog posts).
  //   - maxSearchIndexFieldLength: characters per field stored in
  //     the index. 100 keeps the index small; raise to 500 if
  //     editors complain that searches don't match deeper body text.
  // ─────────────────────────────────────────────────────────────

  ...(SEARCH_ENABLED
    ? {
        search: {
          tina: {
            // Node CLI reads the real token from process.env at index-upload
            // time; the browser bundle receives `undefined` (Vite shim), so
            // fall back to a truthy sentinel so the admin still knows search
            // is on. The sentinel is never used as an actual credential.
            indexerToken:
              (typeof process !== "undefined" &&
                process?.env?.TINA_SEARCH_TOKEN) ||
              "ENABLED",
            stopwordLanguages: ["eng"],
          },
          indexBatchSize: 100,
          maxSearchIndexFieldLength: 100,
        },
      }
    : {}),

  schema: {
    // ─────────────────────────────────────────────────────────────
    // Sidebar order — CMS collections first, then Pages.
    // Tina renders collections flat; consistent label prefixes
    // ("IT Services · …") group the 4 service collections visually.
    // ─────────────────────────────────────────────────────────────
    collections: [
      // ── CMS ───────────────────────────────────────────────────
      BlogCollection,
      BlogCategoryCollection,
      AuthorCollection,
      IndustryCollection,
      // IT Services (4)
      ServiceManagedItCollection,
      ServiceCybersecurityCollection,
      ServiceItConsultingCollection,
      ServiceItInfrastructureCollection,
      // Recruitment
      JobOpeningCollection,
      CareerCollection,
      TeamMemberCollection,
      // Social proof
      CustomerCollection,
      TestimonialCollection,
      // Secondary services
      ProfessionalServiceCollection,

      // ── Pages ─────────────────────────────────────────────────
      PageCollection,
      NavigationCollection,

      // Disabled until footer editing is wanted:
      // GlobalConfigCollection,
    ],
  },
});
