import type { Collection } from "tinacms";
import { SEO_FIELDS } from "./shared/seo";
import { STATUS_FIELD } from "./shared/status";

/**
 * Authors — referenced from Blog Posts.
 *
 * Stored as Markdown so the bio can be rich text (rendered as the body).
 * One file per author.
 *
 * Files live at: src/content/author/<slug>.md
 * Route:         /author/<slug>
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
    {
      type: "string",
      name: "name",
      label: "Full Name",
      isTitle: true,
      required: true,
    },
    STATUS_FIELD,
    {
      type: "string",
      name: "position",
      label: "Position / Title (optional)",
    },
    {
      type: "image",
      name: "picture",
      label: "Profile Picture (optional)",
    },
    {
      type: "number",
      name: "order",
      label: "Sort Order (optional)",
      ui: { description: "Lower numbers appear first in author lists." },
    },
    ...SEO_FIELDS,
    {
      type: "rich-text",
      name: "body",
      label: "Bio",
      isBody: true,
    },
  ],
};
