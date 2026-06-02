import type { Collection } from "tinacms";
import { SEO_FIELDS } from "./shared/seo";
import { STATUS_FIELD } from "./shared/status";

/**
 * Professional IT Services.
 *
 * Files: src/content/professional-service/<slug>.mdx
 *
 * Webflow slug                → Tina field
 * ───────────────────────────────────────────────────
 *  name                       → name
 *  main-image                 → mainImage
 *  short-description          → shortDescription
 *  hero-section-description   → heroSectionDescription
 *  main-text                  → mainText (RichText, isBody)
 *  meta-title                 → metaTitle
 *  meta-description           → metaDescription
 *  nav-heading                → navHeading
 *  project-number             → projectNumber
 *  isDraft / Archived         → status (derived)
 */
export const ProfessionalServiceCollection: Collection = {
  name: "professionalService",
  label: "Professional IT Services",
  path: "src/content/professional-service",
  format: "mdx",
  ui: {
    router: ({ document }) => `/professional-it-services/${document._sys.filename}`,
  },
  fields: [
    { type: "string", name: "name", label: "Name", isTitle: true, required: true },
    STATUS_FIELD,
    { type: "image", name: "mainImage", label: "Main image" },
    {
      type: "string",
      name: "shortDescription",
      label: "Short description",
      ui: { component: "textarea" },
    },
    {
      type: "string",
      name: "heroSectionDescription",
      label: "Hero section description",
      ui: { component: "textarea" },
    },
    { type: "string", name: "navHeading", label: "Nav heading" },
    { type: "number", name: "projectNumber", label: "Project number" },
    { type: "rich-text", name: "mainText", label: "Main text", isBody: true },
    ...SEO_FIELDS,
  ],
};
