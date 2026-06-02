import type { Collection } from "tinacms";
import { STATUS_FIELD } from "./shared/status";

/**
 * Careers.
 *
 * Files: src/content/career/<slug>.mdx
 *
 * Webflow slug         → Tina field
 * ────────────────────────────────────────
 *  name                → name
 *  location            → location
 *  basis               → basis
 *  description         → description (RichText, isBody)
 *  isDraft / Archived  → status (derived)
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
    { type: "string", name: "name", label: "Name", isTitle: true, required: true },
    STATUS_FIELD,
    { type: "string", name: "location", label: "Location" },
    { type: "string", name: "basis", label: "Basis" },
    { type: "rich-text", name: "description", label: "Description", isBody: true },
  ],
};
