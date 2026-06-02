import type { Collection } from "tinacms";
import { STATUS_FIELD } from "./shared/status";

/**
 * Customers / Case Studies.
 *
 * Files: src/content/customer/<slug>.mdx · Route: /customers/<slug>
 *
 * Schema mirrors live Webflow Customers collection 1:1 (MCP-confirmed).
 * Webflow Customers has no meta-title / meta-description fields, so this
 * collection does not include SEO frontmatter — page templates fall back
 * to caseStudyTitle / summaryText for OG meta.
 *
 * Webflow slug                → Tina field
 * ───────────────────────────────────────────────────────
 *  name                       → name
 *  main-image                 → mainImage
 *  case-study-title           → caseStudyTitle
 *  summary-text               → summaryText
 *  location                   → location
 *  industry                   → industry
 *  services-used              → servicesUsed
 *  introduction-paragraph     → introductionParagraph
 *  main-article               → mainArticle (RichText, isBody)
 *  quote-from-customer        → quoteFromCustomer
 *  quote-author               → quoteAuthor
 *  quote-author-position      → quoteAuthorPosition
 *  customer-avatar            → customerAvatar
 *  metric-1-number,           → metrics[] (derived array)
 *  metric-1-explainer-text,
 *  metric-2-number,
 *  metric-2-explainer-text
 *  secondary-image            → secondaryImage
 *  order-number               → orderNumber
 *  customer-logo              → customerLogo
 *  isDraft / Archived         → status (derived)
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
    { type: "string", name: "name", label: "Name", isTitle: true, required: true },
    STATUS_FIELD,

    { type: "image", name: "mainImage", label: "Main Image" },
    { type: "image", name: "secondaryImage", label: "Secondary Image" },
    { type: "image", name: "customerLogo", label: "Customer Logo" },
    { type: "image", name: "customerAvatar", label: "Customer Avatar" },

    { type: "string", name: "caseStudyTitle", label: "Case Study Title" },
    {
      type: "string",
      name: "summaryText",
      label: "Summary Text",
      ui: { component: "textarea" },
    },
    {
      type: "string",
      name: "introductionParagraph",
      label: "Introduction Paragraph",
      ui: { component: "textarea" },
    },

    { type: "string", name: "location", label: "Location" },
    { type: "string", name: "industry", label: "Industry" },
    { type: "string", name: "servicesUsed", label: "Services Used" },

    { type: "rich-text", name: "mainArticle", label: "Main Article", isBody: true },

    {
      type: "string",
      name: "quoteFromCustomer",
      label: "Quote from Customer",
      ui: { component: "textarea" },
    },
    { type: "string", name: "quoteAuthor", label: "Quote Author" },
    {
      type: "string",
      name: "quoteAuthorPosition",
      label: "Quote Author Position",
    },

    // Metrics — derived from 4 flat Webflow fields, same pattern as faqs.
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

    { type: "number", name: "orderNumber", label: "Order number" },
  ],
};
