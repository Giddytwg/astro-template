import type { TinaField } from "tinacms";

/**
 * Standard SEO meta fields. Used by every detail collection.
 * Both fields are optional — page templates fall back to title / lead
 * when these are empty.
 */
export const SEO_FIELDS: TinaField[] = [
  {
    type: "string",
    name: "metaTitle",
    label: "SEO Meta Title (optional)",
    ui: { description: "55–65 chars. Falls back to title if empty." },
  },
  {
    type: "string",
    name: "metaDescription",
    label: "SEO Meta Description (optional)",
    ui: {
      component: "textarea",
      description: "~155 chars. Falls back to lead if empty.",
    },
  },
];
