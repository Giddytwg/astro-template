import type { TinaField } from "tinacms";
import { SEO_FIELDS } from "./seo";
import { FAQS_FIELD } from "./faqs";
import { CTA_BODY_FIELD } from "./cta";
import { STATUS_FIELD } from "./status";

/**
 * Shared field schema used by all four service category collections
 * (Managed IT, Cybersecurity, IT Consulting, IT Infrastructure & Cloud).
 *
 * Mirrors the Webflow CMS shape for the corresponding 4 collections —
 * see audit document §3.2 for the per-field mapping.
 */
export const SERVICE_FIELDS: TinaField[] = [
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
    name: "cardDescription",
    label: "Card Description (short, for grids)",
  },
  {
    type: "image",
    name: "featuredImage",
    label: "Hero Featured Image",
    ui: { description: "Recommended — used in hero + service grids." },
  },
  {
    type: "string",
    name: "featuredImageAlt",
    label: "Featured Image Alt Text",
    ui: { description: "Recommended for accessibility." },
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
  },
  {
    type: "number",
    name: "order",
    label: "Sort Order",
  },
  {
    type: "string",
    name: "lead",
    label: "Hero Subhead",
    ui: {
      component: "textarea",
      description: "Recommended — appears as the subhead in the hero.",
    },
  },
  {
    type: "string",
    name: "topIntro",
    label: "Top Intro (HTML allowed)",
    ui: {
      component: "textarea",
      description: "Optional intro shown under the breadcrumb.",
    },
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
    label: "CTA Copy",
  },
  CTA_BODY_FIELD,
  {
    type: "rich-text",
    name: "body",
    label: "Body",
    isBody: true,
  },
];
