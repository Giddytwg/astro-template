import type { TinaField } from "tinacms";
import { SEO_FIELDS } from "./seo";
import { FAQS_FIELD } from "./faqs";
import { STATUS_FIELD } from "./status";
import { PAGE_SETTINGS_FIELD } from "./page-settings";

/**
 * Shared field schema applied to ALL four service category collections
 * (Managed IT, Cybersecurity, IT Consulting, IT Infrastructure & Cloud).
 *
 * Webflow source of truth: the managed-it collection schema, fetched live via
 * MCP `get_collection_details`. managed-it is the most complete of the four
 * — it has both `cta` and `link-description-text`, which the other three are
 * missing. We standardize on managed-it's superset so editors see the same
 * panel across categories. cybersecurity / it-consulting / it-infrastructure
 * items will simply have empty `cta` and/or `linkDescriptionText` values.
 *
 * STRICT NAMING RULE
 *   Every field name below is the camelCase form of its Webflow slug.
 *   No suffixes, no shortenings, no invented names. If Webflow doesn't
 *   expose a slug, it's not in this schema. The two exceptions are
 *   `featuredImageAlt` (extracted from Webflow's Image.alt sub-property
 *   at migration time) and `status` (derived from system `isDraft` /
 *   `isArchived` flags). `faqs` is a structural reshape — flattens
 *   Webflow's 10 flat fields (faq1..faq5 + answer1..answer5) into a
 *   single array editors can reorder.
 *
 * Webflow slug              → Tina field name
 * ─────────────────────────────────────────────────────────────────────
 *  name                     → name
 *  slug                     → (filename — Tina-managed)
 *  short-description-for-   → shortDescriptionForCards
 *  cards
 *  featured-image           → featuredImage  (+ derived featuredImageAlt)
 *  sub-heading              → subHeading
 *  overview-of-content      → overviewOfContent
 *  content                  → content (isBody)
 *  faq1..faq5 +             → faqs[] (derived array of {q, a})
 *  answer1..answer5
 *  meta-title               → metaTitle   ─┐
 *  meta-description         → metaDescription } via SEO_FIELDS
 *  nav-heading              → navHeading
 *  project-number           → projectNumber
 *  cta                      → cta
 *  link-description-text    → linkDescriptionText
 *  isDraft / isArchived     → status (derived)
 */
export const SERVICE_FIELDS: TinaField[] = [
  // ── 1. Name (Webflow required) ─────────────────────────────────
  {
    type: "string",
    name: "name",
    label: "Name",
    isTitle: true,
    required: true,
  },

  // Visibility (derived from Webflow system isDraft / isArchived).
  STATUS_FIELD,

  // ── 2. Short Description for Cards ─────────────────────────────
  {
    type: "string",
    name: "shortDescriptionForCards",
    label: "Short Description for Cards",
    ui: {
      component: "textarea",
      description:
        "Short blurb shown in service grids and card components.",
    },
  },

  // ── 3. Featured image ──────────────────────────────────────────
  {
    type: "image",
    name: "featuredImage",
    label: "Featured image",
    ui: { description: "Hero image. Used in the service detail page hero + grids." },
  },
  {
    type: "string",
    name: "featuredImageAlt",
    label: "Featured image alt text",
    ui: {
      description:
        "Extracted from the Webflow image's alt at migration time. " +
        "Required for accessibility.",
    },
  },

  // ── 4. Sub Heading ─────────────────────────────────────────────
  {
    type: "rich-text",
    name: "subHeading",
    label: "Sub Heading",
    description:
      "Shown as the hero subhead. Bold, italic, links supported.",
  },

  // ── 5. Overview of Content (RichText) ─────────────────────────
  {
    type: "rich-text",
    name: "overviewOfContent",
    label: "Overview of Content",
    description:
      "Appears DIRECTLY under the H1 on the service detail page. " +
      "Short intro paragraph(s) that set up the article body below.",
  },

  // ── 6. Content (RichText, MDX body) ────────────────────────────
  {
    type: "rich-text",
    name: "content",
    label: "Content",
    isBody: true,
  },

  // ── 7. FAQs & answers (derived from flat faq1..faq5 + answer1..answer5) ──
  FAQS_FIELD,

  // ── 8. Meta Title ─────────────────────────────────────────────
  // ── 9. Meta Description ───────────────────────────────────────
  ...SEO_FIELDS,

  // ── 10. Nav Heading ───────────────────────────────────────────
  {
    type: "string",
    name: "navHeading",
    label: "Nav Heading",
    ui: {
      description: "Label used in dropdown menus and breadcrumb badges.",
    },
  },

  // ── 11. Project Number (sort order) ───────────────────────────
  {
    type: "number",
    name: "projectNumber",
    label: "Project Number",
    ui: {
      description: "Sort order in service grids. Lower numbers appear first.",
    },
  },

  // ── 12. Cta ───────────────────────────────────────────────────
  {
    type: "string",
    name: "cta",
    label: "Cta",
    ui: {
      description:
        "Short CTA headline / button copy used on the final contact section.",
    },
  },

  // ── 13. Link Description text ─────────────────────────────────
  {
    type: "string",
    name: "linkDescriptionText",
    label: "Link Description text",
    ui: {
      component: "textarea",
      description:
        "Body text for the final CTA card. Only `managed-it` populates " +
        "this in Webflow today — the other 3 service collections will " +
        "have it empty until those Webflow fields are added.",
    },
  },
  PAGE_SETTINGS_FIELD,
];
