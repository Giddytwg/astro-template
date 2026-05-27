import type { TinaField } from "tinacms";

/**
 * Final-CTA body override. Empty by default — page templates render the
 * standard site-wide CTA copy when this field is empty.
 */
export const CTA_BODY_FIELD: TinaField = {
  type: "string",
  name: "ctaBody",
  label: "Final CTA Body Override (optional)",
  ui: { component: "textarea" },
};
