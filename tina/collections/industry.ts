import type { Collection } from "tinacms";
import { SEO_FIELDS } from "./shared/seo";
import { FAQS_FIELD } from "./shared/faqs";
import { CTA_BODY_FIELD } from "./shared/cta";
import { STATUS_FIELD } from "./shared/status";

/**
 * Industries — vertical-specific landing pages (Healthcare, Manufacturing, etc.).
 *
 * Files live at: src/content/industries/<slug>.mdx
 * Route:         /industries/<slug>
 *
 * portraitImage / portraitImageAlt are OPTIONAL — Webflow had no portrait
 * field for industries, so the Astro template renders the portrait collage
 * only when these are present.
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
    {
      type: "string",
      name: "title",
      label: "Title",
      isTitle: true,
      required: true,
    },
    STATUS_FIELD,
    {
      type: "string",
      name: "lead",
      label: "Lead / Subhead",
      ui: {
        component: "textarea",
        description: "Recommended — appears as the subhead in the hero.",
      },
    },
    {
      type: "string",
      name: "cardDescription",
      label: "Card Description (short, for grids)",
    },
    {
      type: "string",
      name: "subheading",
      label: "Sub Heading",
      ui: { component: "textarea" },
    },
    {
      type: "string",
      name: "navHeading",
      label: "Nav Heading",
      ui: { description: "Used in nav menu / breadcrumb badges." },
    },
    {
      type: "number",
      name: "order",
      label: "Sort Order",
    },
    {
      type: "image",
      name: "featuredImage",
      label: "Featured (Square) Image",
      ui: { description: "Recommended — used in industry grids + hero." },
    },
    {
      type: "string",
      name: "featuredImageAlt",
      label: "Featured Image Alt Text",
      ui: { description: "Recommended for accessibility." },
    },
    {
      type: "image",
      name: "portraitImage",
      label: "Portrait Image (optional)",
    },
    {
      type: "string",
      name: "portraitImageAlt",
      label: "Portrait Image Alt Text (optional)",
    },
    {
      type: "image",
      name: "iconBlue",
      label: "Blue Icon (optional)",
    },
    {
      type: "image",
      name: "iconWhite",
      label: "White Icon (optional)",
    },
    {
      type: "rich-text",
      name: "overview",
      label: "Overview (above main body)",
    },
    FAQS_FIELD,
    ...SEO_FIELDS,
    {
      type: "string",
      name: "ctaCopy",
      label: "CTA Copy (button label or short callout)",
    },
    CTA_BODY_FIELD,
    {
      type: "rich-text",
      name: "body",
      label: "Body",
      isBody: true,
    },
  ],
};
