import type { Collection } from "tinacms";
import { SEO_FIELDS } from "./shared/seo";
import { CTA_BODY_FIELD } from "./shared/cta";
import { STATUS_FIELD } from "./shared/status";

/**
 * Blog Posts.
 *
 * Files live at: src/content/blog/<slug>.mdx
 * Route:         /blog/<slug>
 *
 * `category` and `author` are references — the actual values stored in
 * frontmatter are the referenced item's filename (e.g. "security",
 * "kevin-hughes"). Templates resolve those to the full BlogCategory /
 * Author records via `getEntry()`.
 */
export const BlogCollection: Collection = {
  name: "blog",
  label: "Blog Posts",
  path: "src/content/blog",
  format: "mdx",
  ui: {
    router({ document }) {
      return `/blog/${document._sys.filename}`;
    },
  },
  defaultItem: () => ({
    publishDate: new Date().toISOString(),
    featured: false,
    status: "published",
  }),
  fields: [
    {
      type: "string",
      name: "title",
      label: "Title",
      isTitle: true,
      required: true,
    },
    STATUS_FIELD,
    {
      type: "string",
      name: "lead",
      label: "Lead / Excerpt",
      ui: {
        component: "textarea",
        description:
          "Recommended — falls back to title in SEO meta if empty.",
      },
    },
    {
      type: "image",
      name: "featuredImage",
      label: "Featured Image",
      ui: { description: "Recommended for SEO + social card previews." },
    },
    {
      type: "string",
      name: "featuredImageAlt",
      label: "Featured Image Alt Text",
      ui: {
        description:
          "Recommended for accessibility. Describe what the image shows.",
      },
    },
    {
      type: "image",
      name: "thumbnailImage",
      label: "Card Thumbnail (optional)",
      ui: {
        description:
          "Smaller image shown in blog grids. Falls back to Featured Image if empty.",
      },
    },
    // ── category and author stored as plain strings (slug of the referenced
    // item, e.g. "business" or "bones-ijeoma").
    //
    // Why not `type: "reference"`?
    //   @tinacms/cli@2.3.1 + graphql@15.8 has a bug where reference fields
    //   generate GraphQL queries that crash graphql-js validation with
    //   `TypeError: possibleType.getFields is not a function`. The crash
    //   happens during `tinacms build` (production codegen step), blocking
    //   deployment. Local `tinacms dev` works but production build fails.
    //
    // Trade-off vs reference type:
    //   ✓ tinacms build works (production deployable)
    //   ✗ Tina admin shows free-text inputs instead of a dropdown picker
    //     against the BlogCategory / Author collections.
    //   ✗ Editors must type the slug exactly (typo risk)
    //
    // The on-disk data shape is identical either way — Tina stores reference
    // values as slugs in frontmatter. Astro templates resolve via
    // `getEntry('blogCategory', frontmatter.category)`.
    //
    // To revisit: upgrade @tinacms/cli to a major that bundles graphql 16+
    // (likely v3.x when it ships) and restore `type: "reference"`.
    {
      type: "string",
      name: "category",
      label: "Category Slug",
      description:
        "Enter the category slug (e.g. 'business', 'security'). Must match a file in src/content/blog-category/.",
    },
    {
      type: "string",
      name: "author",
      label: "Author Slug",
      description:
        "Enter the author slug (e.g. 'bones-ijeoma'). Must match a file in src/content/author/.",
    },
    {
      type: "datetime",
      name: "publishDate",
      label: "Publish Date",
      required: true,
    },
    {
      type: "boolean",
      name: "featured",
      label: "Featured Post?",
    },
    ...SEO_FIELDS,
    {
      type: "string",
      name: "faqSchemaJson",
      label: "FAQ JSON-LD (optional)",
      ui: {
        component: "textarea",
        description:
          "Paste raw FAQPage JSON-LD. Rendered as a <script> tag in the blog template for SEO.",
      },
    },
    CTA_BODY_FIELD,
    {
      type: "rich-text",
      name: "body",
      label: "Body",
      isBody: true,
    },
  ],
};
