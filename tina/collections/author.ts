import type { Collection } from "tinacms";
import { SEO_FIELDS } from "./shared/seo";
import { STATUS_FIELD } from "./shared/status";
import { PAGE_SETTINGS_FIELD } from "./shared/page-settings";

/**
 * Authors — referenced from Blog Posts.
 *
 * Files: src/content/author/<slug>.md · Route: /author/<slug>
 *
 * Webflow slug         → Tina field
 * ──────────────────────────────────────
 *  name                → name
 *  position            → position
 *  picture             → picture
 *  bio                 → bio (RichText, isBody)
 *  number-order        → numberOrder
 *  meta-title          → metaTitle
 *  meta-description    → metaDescription
 *  isDraft / Archived  → status (derived)
 */
export const AuthorCollection: Collection = {
  name: "author",
  label: "Authors",
  path: "src/content/author",
  format: "md",
  ui: {
    router({ document }) {
      return `/author/${document._sys.filename}`;
    },
  },
  fields: [
    { type: "string", name: "name", label: "Name", isTitle: true, required: true },
    STATUS_FIELD,
    { type: "image", name: "picture", label: "Picture" },
    { type: "string", name: "position", label: "Position" },
    { type: "rich-text", name: "bio", label: "Bio", isBody: true },
    ...SEO_FIELDS,
    {
      type: "number",
      name: "numberOrder",
      label: "Number order",
      ui: { description: "Lower numbers appear first in author lists." },
    },
    PAGE_SETTINGS_FIELD,
  ],
};
