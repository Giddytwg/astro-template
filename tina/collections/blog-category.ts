import type { Collection } from "tinacms";
import { STATUS_FIELD } from "./shared/status";
import { PAGE_SETTINGS_FIELD } from "./shared/page-settings";

/**
 * Blog Categories — referenced from Blog Posts.
 *
 * Stored as JSON (one tiny file per category) because the body of a
 * category is metadata only.
 *
 * Files: src/content/blog-category/<slug>.json
 * Route: /blog-categories/<slug>
 *
 * Schema mirrors the live Webflow Blog Categories collection 1:1. This
 * collection uses Webflow's `seo-title` / `seo-description` slugs (NOT
 * meta-title / meta-description like other collections), so SEO fields
 * are declared inline rather than via SEO_FIELDS.
 *
 * Webflow slug         → Tina field
 * ──────────────────────────────────────
 *  name                → name
 *  seo-title           → seoTitle
 *  seo-description     → seoDescription
 *  isDraft / Archived  → status (derived)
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
    { type: "string", name: "name", label: "Name", isTitle: true, required: true },
    STATUS_FIELD,
    { type: "string", name: "seoTitle", label: "SEO Title" },
    {
      type: "string",
      name: "seoDescription",
      label: "SEO Description",
      ui: { component: "textarea" },
    },
    PAGE_SETTINGS_FIELD,
  ],
};
