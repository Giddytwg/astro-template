import type { Collection } from "tinacms";
import { SEO_FIELDS } from "./shared/seo";
import { STATUS_FIELD } from "./shared/status";

/**
 * Testimonials.
 *
 * Files: src/content/testimonial/<slug>.mdx · Route: /testimonials/<slug>
 *
 * Schema mirrors live Webflow Testimonials collection 1:1 (MCP-confirmed),
 * including the typo `tetsimonialNew` (Webflow's slug is literally
 * `tetsimonial-new` and cannot be renamed there — preserved verbatim).
 *
 * Webflow slug          → Tina field
 * ────────────────────────────────────────
 *  name                 → name (Webflow displayName: "Prominent Title")
 *  subtitle             → subtitle
 *  photo                → photo
 *  testimonial          → testimonial (PlainText, isBody — the canonical quote)
 *  tetsimonial-new      → tetsimonialNew (RichText)  [sic — Webflow's typo]
 *  testimonial-long     → testimonialLong (RichText)
 *  hide                 → hide (Switch)
 *  show-dark-logo       → showDarkLogo (Switch)
 *  show-light-logo      → showLightLogo (Switch)
 *  long-text            → longText (Switch — gates long-form variant)
 *  number-order         → numberOrder
 *  meta-title           → metaTitle
 *  meta-description     → metaDescription
 *  isDraft / Archived   → status (derived)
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
    {
      type: "string",
      name: "name",
      label: "Prominent Title",
      isTitle: true,
      required: true,
    },
    STATUS_FIELD,

    { type: "image", name: "photo", label: "Photo" },
    { type: "string", name: "subtitle", label: "Subtitle" },

    // ── Canonical short quote (Webflow PlainText) → MDX body ──
    {
      type: "rich-text",
      name: "testimonial",
      label: "Testimonial (short quote)",
      isBody: true,
      description:
        "Webflow's `testimonial` PlainText. The canonical short quote " +
        "rendered in card sliders.",
    },

    {
      type: "rich-text",
      name: "tetsimonialNew",
      label: "Tetsimonial new (rich text)",
      description:
        "Webflow slug `tetsimonial-new` (preserved typo). Optional " +
        "alternate rich-text variant.",
    },
    {
      type: "rich-text",
      name: "testimonialLong",
      label: "Testimonial long (rich text)",
      description:
        "Long-form variant. Gate on the `longText` Switch below.",
    },

    { type: "boolean", name: "hide", label: "Hide" },
    { type: "boolean", name: "showDarkLogo", label: "Show dark logo" },
    { type: "boolean", name: "showLightLogo", label: "Show light logo" },
    {
      type: "boolean",
      name: "longText",
      label: "Long text?",
      description:
        "Flip on to opt this testimonial into the long-form card variant.",
    },

    { type: "number", name: "numberOrder", label: "Number order" },

    ...SEO_FIELDS,
  ],
};
