import type { Collection } from "tinacms";
import { SEO_FIELDS } from "./shared/seo";
import { STATUS_FIELD } from "./shared/status";

/**
 * Testimonials.
 *
 * Per Phase 1 decision: `tetsimonial-new` (Webflow's rich-text variant, sic
 * typo) is the canonical quote field. The legacy `testimonial` string and
 * `testimonial-long` rich-text fields are dropped during migration.
 *
 * Files live at: src/content/testimonial/<slug>.mdx
 */
export const TestimonialCollection: Collection = {
  name: "testimonial",
  label: "Testimonials",
  path: "src/content/testimonial",
  format: "mdx",
  ui: {
    router: ({ document }) => `/testimonials/${document._sys.filename}`,
  },
  fields: [
    { type: "string", name: "title", label: "Prominent Title", isTitle: true, required: true },
    STATUS_FIELD,
    { type: "string", name: "subtitle", label: "Subtitle" },
    { type: "image", name: "photo", label: "Photo" },
    { type: "boolean", name: "hide", label: "Hide from public lists" },
    { type: "boolean", name: "showDarkLogo", label: "Show dark logo" },
    { type: "boolean", name: "showLightLogo", label: "Show light logo" },
    { type: "number", name: "order", label: "Sort Order" },
    ...SEO_FIELDS,
    {
      type: "rich-text",
      name: "body",
      label: "Quote (rich text)",
      isBody: true,
      description: "The testimonial quote. Maps from Webflow's tetsimonial-new field.",
    },
  ],
};
