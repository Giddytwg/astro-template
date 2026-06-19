import type { Collection } from "tinacms";
import { SEO_FIELDS } from "./shared/seo";
import { FAQS_FIELD } from "./shared/faqs";
import { STATUS_FIELD } from "./shared/status";
import { PAGE_SETTINGS_FIELD } from "./shared/page-settings";

/**
 * Industries — vertical-specific landing pages.
 *
 * Files: src/content/industries/<slug>.mdx · Route: /industries/<slug>
 *
 * Schema mirrors the live Webflow Industries collection 1:1 (confirmed via
 * MCP). Every Webflow slug becomes a camelCase Tina field name. No invented
 * fields, no suffixes.
 *
 * Webflow slug              → Tina field
 * ─────────────────────────────────────────────────────────────────────
 *  name                     → name
 *  short-description-for-   → shortDescriptionForCards
 *  cards
 *  featured-image           → featuredImage (+ derived featuredImageAlt)
 *  sub-heading              → subHeading
 *  overview-of-content      → overviewOfContent (RichText)
 *  content                  → content (RichText, isBody)
 *  faq1..faq5 +             → faqs[] (derived)
 *  answer1..answer5
 *  meta-title               → metaTitle
 *  meta-description         → metaDescription
 *  nav-heading              → navHeading
 *  project-number           → projectNumber
 *  cta                      → cta
 *  blue-icon-2              → blueIcon2
 *  white-icon-2             → whiteIcon2
 *  homepage--short-desc     → homepageShortDesc
 *  orange-county            → orangeCounty
 *  pasadena                 → pasadena
 *  button-label-text        → buttonLabelText
 *  isDraft / isArchived     → status (derived)
 */
export const IndustryCollection: Collection = {
  name: "industry",
  label: "Industries",
  path: "src/content/industries",
  format: "mdx",
  ui: {
    router({ document }) {
      return `/industries/${document._sys.filename}`;
    },
  },
  fields: [
    { type: "string", name: "name", label: "Name", isTitle: true, required: true },
    STATUS_FIELD,
    {
      type: "string",
      name: "shortDescriptionForCards",
      label: "Short Description for Cards",
      ui: { component: "textarea" },
    },
    { type: "image", name: "featuredImage", label: "Featured image" },
    {
      type: "string",
      name: "featuredImageAlt",
      label: "Featured image alt text",
      ui: { description: "Extracted from the Webflow image's alt." },
    },
    {
      type: "rich-text",
      name: "subHeading",
      label: "Sub Heading",
      description: "Hero subhead. Bold, italic, links supported.",
    },
    {
      type: "rich-text",
      name: "overviewOfContent",
      label: "Overview of Content",
      description: "Appears DIRECTLY under the H1 on the industry detail page.",
    },
    { type: "rich-text", name: "content", label: "Content", isBody: true },
    FAQS_FIELD,
    ...SEO_FIELDS,
    { type: "string", name: "navHeading", label: "Nav Heading" },
    { type: "number", name: "projectNumber", label: "Project Number" },
    { type: "string", name: "cta", label: "Cta" },
    { type: "image", name: "blueIcon2", label: "Blue Icon" },
    { type: "image", name: "whiteIcon2", label: "White Icon" },
    {
      type: "string",
      name: "homepageShortDesc",
      label: "Homepage- short desc",
      ui: { component: "textarea" },
    },
    {
      type: "string",
      name: "orangeCounty",
      label: "Orange County",
      ui: { component: "textarea" },
    },
    {
      type: "string",
      name: "pasadena",
      label: "Pasadena",
      ui: { component: "textarea" },
    },
    {
      type: "string",
      name: "buttonLabelText",
      label: "Link Description text",
      ui: { component: "textarea" },
    },
    PAGE_SETTINGS_FIELD,
  ],
};
