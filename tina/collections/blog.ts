import type { Collection } from "tinacms";
import { STATUS_FIELD } from "./shared/status";
import { PAGE_SETTINGS_FIELD } from "./shared/page-settings";

/**
 * Published Blog Category options for the Blog Post category dropdown.
 *
 * This list is static because Tina's admin config is compiled into a
 * browser bundle (`tinacms dev`) — Node `fs` isn't available there, so
 * we can't scan `src/content/blog-category/*.json` at runtime.
 *
 * ── Keep in sync with `src/content/blog-category/*.json` ─────
 * When you add or rename a Blog Category:
 *   1. Create/rename the JSON under `src/content/blog-category/`.
 *   2. Add a matching `{ value, label }` entry below.
 *   3. Draft/archived categories: omit from this list.
 *
 * `value` MUST match the filename (without `.json`) because it's the
 * slug that blog frontmatter references (`category: <slug>`).
 */
const BLOG_CATEGORY_OPTIONS: Array<{ value: string; label: string }> = [
  { value: "business", label: "Business" },
  { value: "insights", label: "Insights" },
  { value: "security", label: "Security" },
];

/**
 * Blog Posts.
 *
 * Files: src/content/blog/<slug>.mdx · Route: /blog/<slug>
 *
 * Schema mirrors the live Webflow Blog Posts collection 1:1 (MCP-confirmed).
 * Note: blog uses meta-title-for-blogs / meta-description-for-blogs as its
 * SEO field slugs (NOT the generic meta-title / meta-description used by
 * other collections), so this collection does NOT use the shared SEO_FIELDS
 * fragment — fields are declared inline with their correct Webflow-derived
 * names.
 *
 * Webflow slug                 → Tina field
 * ─────────────────────────────────────────────────────────────────────
 *  name                        → name
 *  introduction-paragraph      → introductionParagraph
 *  main-image                  → mainImage (+ derived mainImageAlt)
 *  thumbnail-image             → thumbnailImage
 *  category (Reference)        → category (stored as slug string)
 *  author    (Reference)       → author   (stored as slug string)
 *  first-published-date        → firstPublishedDate
 *  post---featured             → postFeatured (Switch)
 *  post-body                   → postBody (RichText, isBody)
 *  meta-title-for-blogs        → metaTitleForBlogs
 *  meta-description-for-blogs  → metaDescriptionForBlogs
 *  faq-schema-json             → faqSchemaJson
 *  isDraft / isArchived        → status (derived)
 *
 * Why category / author are string fields, not type: "reference":
 *   @tinacms/cli + graphql versions in this repo have a known reference
 *   field bug that crashes `tinacms build` codegen. We store the
 *   referenced item's filename as a plain string; Astro templates resolve
 *   via getEntry('blogCategory', slug).
 */
export const BlogCollection: Collection = {
  name: "blog",
  label: "Blog Posts",
  path: "src/content/blog",
  format: "mdx",
  ui: {
    // Force new filenames to lowercase kebab-case so posts created in the
    // Tina admin match the migrated posts (which came from lowercase Webflow
    // slugs). Without this, Tina keeps the title's original capitalization
    // (e.g. "Best MSP in Pasadena" → Best-MSP-in-Pasadena.mdx).
    filename: {
      slugify: (values) =>
        String(values?.name ?? "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
    },
    router({ document }) {
      return `/blog/${document._sys.filename}`;
    },
  },
  defaultItem: () => ({
    firstPublishedDate: new Date().toISOString(),
    postFeatured: false,
    status: "published",
  }),
  fields: [
    { type: "string", name: "name", label: "Name", isTitle: true, required: true },
    STATUS_FIELD,

    { type: "image", name: "mainImage", label: "Main Image" },
    {
      type: "string",
      name: "mainImageAlt",
      label: "Main Image alt text",
      ui: { description: "Extracted from the Webflow image's alt." },
    },
    {
      type: "image",
      name: "thumbnailImage",
      label: "Thumbnail image (optional)",
      ui: { description: "Falls back to Main Image if empty." },
    },

    {
      type: "rich-text",
      name: "introductionParagraph",
      label: "Introduction Paragraph",
      description: "Appears just before the Post Body. Bold, italic, links supported.",
    },

    {
      // Dropdown of published Blog Category slugs.
      //
      // We can't use `type: "reference"` — the tinacms/cli graphql
      // codegen still crashes with `possibleType.getFields is not a
      // function` on our current TinaCMS version (verified 2026-07).
      // Retry once we upgrade past the known regression.
      //
      // Instead: `type: "string"` with `options` computed at Tina
      // schema-load time from the blog-category collection. Wire format
      // stays identical (bare slug string), so existing blog frontmatter
      // needs no migration.
      //
      // Adding a new category → add `src/content/blog-category/<slug>.json`
      // and re-run `tinacms build`. Draft/archived categories are hidden.
      type: "string",
      name: "category",
      label: "Category",
      options: BLOG_CATEGORY_OPTIONS,
      description:
        "Referenced Blog Category (published only). Add a new category under `src/content/blog-category/` to make it appear here.",
    },
    {
      type: "string",
      name: "author",
      label: "Author (slug reference)",
      description:
        "Enter the author slug (e.g. 'bones-ijeoma'). Must match a file in src/content/author/.",
    },
    {
      type: "datetime",
      name: "firstPublishedDate",
      label: "First Published Date",
      required: true,
    },
    { type: "boolean", name: "postFeatured", label: "Post - Featured?" },

    { type: "rich-text", name: "postBody", label: "Post Body", isBody: true },

    {
      type: "string",
      name: "faqSchemaJson",
      label: "FAQ Schema JSON (optional)",
      ui: {
        component: "textarea",
        description:
          "FAQPage JSON-LD. Rendered as a <script> tag in the blog template.",
      },
    },

    {
      type: "string",
      name: "metaTitleForBlogs",
      label: "Meta Title for Blogs",
      ui: { description: "55–65 chars." },
    },
    {
      type: "string",
      name: "metaDescriptionForBlogs",
      label: "Meta Description for Blogs",
      ui: { component: "textarea", description: "~155 chars." },
    },
    PAGE_SETTINGS_FIELD,
  ],
};
