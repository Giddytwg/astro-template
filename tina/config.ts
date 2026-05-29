import { defineConfig } from "tinacms";
import { BlogCollection } from "./collections/blog";
import { BlogCategoryCollection } from "./collections/blog-category";
import { AuthorCollection } from "./collections/author";
import { IndustryCollection } from "./collections/industry";
import { ServiceManagedItCollection } from "./collections/service-managed-it";
import { ServiceCybersecurityCollection } from "./collections/service-cybersecurity";
import { ServiceItConsultingCollection } from "./collections/service-it-consulting";
import { ServiceItInfrastructureCollection } from "./collections/service-it-infrastructure-and-cloud";
// Phase 2 collections
import { CustomerCollection } from "./collections/customer";
import { TestimonialCollection } from "./collections/testimonial";
import { TeamMemberCollection } from "./collections/team-member";
import { JobOpeningCollection } from "./collections/job-opening";
import { CareerCollection } from "./collections/career";
import { ProfessionalServiceCollection } from "./collections/professional-service";
// Site config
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

// Your hosting provider likely exposes this as an environment variable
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
    "f3c93893-9635-4824-8436-7060ba0592c1",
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
  schema: {
    collections: [
      // Editorial
      BlogCollection,
      BlogCategoryCollection,
      AuthorCollection,

      // Industry verticals
      IndustryCollection,

      // Services — one collection per category folder
      ServiceManagedItCollection,
      ServiceCybersecurityCollection,
      ServiceItConsultingCollection,
      ServiceItInfrastructureCollection,

      // Phase 2 — social proof + recruitment + secondary services
      CustomerCollection,
      TestimonialCollection,
      TeamMemberCollection,
      JobOpeningCollection,
      CareerCollection,
      ProfessionalServiceCollection,

      // Site navigation (hybrid: editable + auto-populated dropdowns)
      NavigationCollection,

      // Disabled until footer editing is wanted:
      // GlobalConfigCollection,
    ],
  },
});
