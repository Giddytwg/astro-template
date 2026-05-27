import type { Collection } from "tinacms";
import { SEO_FIELDS } from "./shared/seo";
import { STATUS_FIELD } from "./shared/status";

/**
 * Customers — case studies / client testimonials with metrics.
 *
 * Files live at: src/content/customer/<slug>.mdx
 * Route:         /customers/<slug>  (when a page template is added later)
 */
export const CustomerCollection: Collection = {
  name: "customer",
  label: "Customers / Case Studies",
  path: "src/content/customer",
  format: "mdx",
  ui: {
    router: ({ document }) => `/customers/${document._sys.filename}`,
  },
  fields: [
    { type: "string", name: "title", label: "Customer Name", isTitle: true, required: true },
    STATUS_FIELD,
    { type: "string", name: "caseStudyTitle", label: "Case Study Title" },
    { type: "string", name: "summary", label: "Summary", ui: { component: "textarea" } },
    { type: "string", name: "location", label: "Location" },
    { type: "string", name: "industry", label: "Industry" },
    { type: "string", name: "servicesUsed", label: "Services Used" },
    { type: "image", name: "mainImage", label: "Main Image" },
    { type: "image", name: "secondaryImage", label: "Secondary Image" },
    { type: "image", name: "customerLogo", label: "Customer Logo" },
    { type: "image", name: "customerAvatar", label: "Customer Avatar" },
    { type: "string", name: "introduction", label: "Introduction", ui: { component: "textarea" } },
    { type: "string", name: "quote", label: "Quote", ui: { component: "textarea" } },
    { type: "string", name: "quoteAuthor", label: "Quote Author" },
    { type: "string", name: "quoteAuthorPosition", label: "Quote Author Position" },
    {
      type: "object",
      name: "metrics",
      label: "Metrics",
      list: true,
      ui: { itemProps: (i) => ({ label: i?.value ?? "Metric" }) },
      fields: [
        { type: "string", name: "value", label: "Value (e.g. 100%, 2x, 300k)" },
        { type: "string", name: "explainer", label: "Explainer Text" },
      ],
    },
    { type: "number", name: "order", label: "Sort Order" },
    ...SEO_FIELDS,
    { type: "rich-text", name: "body", label: "Main Article", isBody: true },
  ],
};
