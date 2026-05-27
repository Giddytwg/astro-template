import type { Collection } from "tinacms";
import { STATUS_FIELD } from "./shared/status";

/**
 * Careers — internal career posts (different from Job Openings).
 *
 * Files live at: src/content/career/<slug>.mdx
 */
export const CareerCollection: Collection = {
  name: "career",
  label: "Careers",
  path: "src/content/career",
  format: "mdx",
  ui: {
    router: ({ document }) => `/careers/${document._sys.filename}`,
  },
  fields: [
    { type: "string", name: "title", label: "Title", isTitle: true, required: true },
    STATUS_FIELD,
    { type: "string", name: "location", label: "Location" },
    { type: "string", name: "basis", label: "Basis (Full-time, Part-time, etc.)" },
    { type: "rich-text", name: "body", label: "Description", isBody: true },
  ],
};
