import type { Collection } from "tinacms";
import { SEO_FIELDS } from "./shared/seo";
import { STATUS_FIELD } from "./shared/status";

/**
 * Blog Categories — referenced from Blog Posts.
 *
 * Stored as JSON (one tiny file per category) because the body of a
 * category is metadata only — no editorial content. JSON parses faster
 * than MDX for these small files.
 *
 * Files live at: src/content/blog-category/<slug>.json
 * Route:         /blog-categories/<slug>
 */
export const BlogCategoryCollection: Collection = {
  name: "blogCategory",
  label: "Blog Categories",
  path: "src/content/blog-category",
  format: "json",
  ui: {
    router({ document }) {
      return `/blog-categories/${document._sys.filename}`;
    },
  },
  fields: [
    {
      type: "string",
      name: "name",
      label: "Category Name",
      isTitle: true,
      required: true,
    },
    STATUS_FIELD,
    ...SEO_FIELDS,
  ],
};
