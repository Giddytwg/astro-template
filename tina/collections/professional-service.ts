import type { Collection } from "tinacms";
import { SEO_FIELDS } from "./shared/seo";
import { STATUS_FIELD } from "./shared/status";

/**
 * Professional IT Services — secondary service offerings.
 *
 * Files live at: src/content/professional-service/<slug>.mdx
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
    { type: "string", name: "title", label: "Title", isTitle: true, required: true },
    STATUS_FIELD,
    { type: "image", name: "mainImage", label: "Main Image" },
    { type: "string", name: "shortDescription", label: "Short Description", ui: { component: "textarea" } },
    { type: "string", name: "heroDescription", label: "Hero Section Description", ui: { component: "textarea" } },
    { type: "string", name: "navHeading", label: "Nav Heading" },
    { type: "number", name: "order", label: "Sort Order (Project Number)" },
    ...SEO_FIELDS,
    { type: "rich-text", name: "body", label: "Main Text", isBody: true },
  ],
};
