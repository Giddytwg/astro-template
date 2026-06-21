import type { Collection, Template } from "tinacms";
import { PAGE_SETTINGS_FIELD } from "./shared/page-settings";

/**
 * Pages — block-based singletons for editable "static" pages (Home, About,
 * Why Choose Us, etc).
 *
 * Each page is a single JSON file under src/content/pages/ holding SEO meta
 * + an ordered `blocks` list. Each block has a `_template` discriminator
 * that maps to a section component in src/components/Blocks.astro.
 *
 * Field type policy
 *   • Headings, eyebrow, headingAccent              → `rich-text` (inline-only
 *                                                     toolbar; rendered with
 *                                                     richTextToHtmlInline)
 *   • Paragraph / lead / body / intro / outro       → `rich-text` (full toolbar;
 *                                                     rendered with richTextToHtml)
 *   • Short labels (button text, URLs, item titles) → `string`
 *
 *   Field-name consistency: any field name used on multiple blocks MUST
 *   carry the same type across all of them — mixed types crash codegen
 *   with a GraphQL union conflict.
 *
 * Adding a block:
 *   1. Append a template below
 *   2. Add the matching zod entry in src/content.config.ts (blockSchema)
 *   3. Register the component in src/components/Blocks.astro REGISTRY
 */

// Headings, eyebrow, and headingAccent use `rich-text` with the FULL editor
// toolbar — editors get the same WYSIWYG as body fields. The renderer
// (richTextToHtmlInline in src/lib/rich-text.ts) strips any block-level
// wrappers an editor inserts (h1-h6, paragraphs, lists) and emits only
// inline marks, so the surrounding <h1>/<h2>/<h3> tag in the component
// is always well-formed regardless of what the editor produces.
const CONTENT_BLOCKS: Template[] = [
  {
    name: "heroSplit",
    label: "Hero — Split",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      {
        type: "rich-text",
        name: "headingAccent",
        label: "Heading — accent fragment",
        description:
          "Optional prefix shown in dark color before the main heading.",
      },
      {
        type: "rich-text",
        name: "subheading",
        label: "Subheading",
        description: "Lead paragraph below the headline.",
      },
      { type: "image", name: "image", label: "Hero image" },
      { type: "string", name: "imageAlt", label: "Hero image alt text" },
      { type: "string", name: "ctaLabel", label: "CTA label" },
      { type: "string", name: "ctaHref", label: "CTA link" },
      {
        type: "object",
        name: "avatars",
        label: "Avatar group (next to CTA)",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.name ?? "Avatar" }) },
        fields: [
          { type: "image", name: "src", label: "Image" },
          { type: "string", name: "name", label: "Name (alt)" },
        ],
      },
    ],
  },
  {
    name: "sectionIntro",
    label: "Section intro",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading (required)",
        description: "Required — the build will fail if left empty.",
      },
      {
        type: "rich-text",
        name: "body",
        label: "Body (required)",
        description: "Required. Paragraphs, links, bold/italic.",
      },
    ],
  },
  {
    name: "strategicSupport",
    label: "Strategic support",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      {
        type: "rich-text",
        name: "eyebrow",
        label: "Eyebrow",
        description: "Small heading shown above the body.",
      },
      {
        type: "rich-text",
        name: "body",
        label: "Body",
        description:
          "Lead paragraph(s) + any bulleted lists. Use the rich-text toolbar's " +
          "list button to add bullets; bold the term at the start of each bullet.",
      },
      { type: "image", name: "image", label: "Side image" },
      { type: "string", name: "imageAlt", label: "Side image alt text" },
    ],
  },
  {
    name: "ebookCta",
    label: "E-book CTA",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      { type: "rich-text", name: "body", label: "Body" },
      {
        type: "string",
        name: "redirectTo",
        label: "Post-submit redirect",
        ui: { description: "e.g. /lead-magnet-download" },
      },
      { type: "image", name: "coverImage", label: "Book cover image" },
      { type: "string", name: "coverImageAlt", label: "Cover image alt text" },
      { type: "string", name: "submitText", label: "Submit button label" },
    ],
  },
  {
    name: "faqSection",
    label: "FAQ section",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      { type: "rich-text", name: "lead", label: "Lead paragraph" },
      {
        type: "object",
        name: "faqs",
        label: "Questions",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.q ?? "Question" }) },
        fields: [
          { type: "string", name: "q", label: "Question" },
          { type: "rich-text", name: "a", label: "Answer" },
        ],
      },
    ],
  },

  // ─── Service-landing blocks ───────────────────────────────
  {
    name: "heroService",
    label: "Hero — Service (image right)",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      {
        type: "rich-text",
        name: "lead",
        label: "Lead paragraph(s)",
        description:
          "Paragraphs supported. Use paragraph breaks for pain/solution split.",
      },
      { type: "image", name: "image", label: "Hero image" },
      { type: "string", name: "imageAlt", label: "Hero image alt text" },
    ],
  },
  {
    name: "introSplit",
    label: "Intro — split (heading + body + image)",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      { type: "rich-text", name: "body", label: "Body" },
      { type: "image", name: "image", label: "Image (optional)" },
      { type: "string", name: "imageAlt", label: "Image alt text" },
    ],
  },
  {
    name: "valueMetrics",
    label: "Value metrics (stat cards)",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      {
        type: "object",
        name: "metrics",
        label: "Metrics",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.label ?? "Metric" }) },
        fields: [
          { type: "string", name: "label", label: "Headline statement" },
          { type: "rich-text", name: "body", label: "Supporting body" },
          {
            type: "string",
            name: "icon",
            label: "Icon (image path OR inline SVG markup)",
            ui: {
              component: "textarea",
              description:
                "Optional. Editor: paste an SVG, or use `/images/icons/foo.svg`.",
            },
          },
          {
            type: "string",
            name: "iconClass",
            label: "Icon extra class (optional)",
          },
        ],
      },
    ],
  },
  {
    name: "problemsGrid",
    label: "Problems grid",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      { type: "rich-text", name: "intro", label: "Intro" },
      {
        type: "object",
        name: "problems",
        label: "Problems",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.title ?? "Problem" }) },
        fields: [
          { type: "string", name: "title", label: "Title" },
          { type: "rich-text", name: "body", label: "Body" },
          {
            type: "string",
            name: "icon",
            label: "Icon (image path OR inline SVG markup)",
            ui: {
              component: "textarea",
              description:
                "Optional. Paste SVG markup or use `/images/icons/foo.svg`.",
            },
          },
        ],
      },
    ],
  },
  {
    name: "numberedListSplit",
    label: "Numbered list — split",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      { type: "rich-text", name: "intro", label: "Intro" },
      {
        type: "object",
        name: "items",
        label: "List items",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.term ?? "Item" }) },
        fields: [
          { type: "string", name: "term", label: "Bold term" },
          { type: "rich-text", name: "body", label: "Body" },
        ],
      },
      { type: "rich-text", name: "outro", label: "Outro" },
      { type: "image", name: "image", label: "Side image" },
      { type: "string", name: "imageAlt", label: "Side image alt text" },
      {
        type: "string",
        name: "bg",
        label: "Background",
        options: [
          { value: "gradient", label: "Gradient" },
          { value: "plain", label: "Plain" },
        ],
      },
    ],
  },
  {
    name: "whyChooseAccordion",
    label: "Why-choose accordion",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      { type: "rich-text", name: "intro", label: "Intro" },
      {
        type: "object",
        name: "items",
        label: "Accordion items",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.label ?? "Item" }) },
        fields: [
          { type: "string", name: "label", label: "Title" },
          { type: "rich-text", name: "body", label: "Body" },
          {
            type: "string",
            name: "icon",
            label: "Icon (image path OR inline SVG markup)",
            ui: {
              component: "textarea",
              description: "Optional. Falls back to a green check.",
            },
          },
          {
            type: "string",
            name: "iconClass",
            label: "Icon extra class (optional)",
          },
        ],
      },
      { type: "image", name: "image", label: "Side image" },
      { type: "string", name: "imageAlt", label: "Side image alt text" },
      { type: "boolean", name: "imageLeft", label: "Image on the left" },
      {
        type: "string",
        name: "bg",
        label: "Background",
        options: [
          { value: "gradient", label: "Gradient" },
          { value: "plain", label: "Plain" },
        ],
      },
    ],
  },
  {
    name: "serviceAreas",
    label: "Service areas (map / image)",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      {
        type: "string",
        name: "mapEmbedUrl",
        label: "Map embed URL (optional)",
      },
      { type: "string", name: "addressLine", label: "Address line (optional)" },
      { type: "string", name: "pinLabel", label: "Pin label (optional)" },
      { type: "image", name: "image", label: "Image (used when no map URL)" },
      { type: "string", name: "imageAlt", label: "Image alt text" },
      {
        type: "string",
        name: "bg",
        label: "Background",
        options: [
          { value: "gradient", label: "Gradient" },
          { value: "plain", label: "Plain" },
        ],
      },
    ],
  },
  {
    name: "accreditations",
    label: "Accreditations",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      {
        type: "rich-text",
        name: "body",
        label: "Body",
        description: "Paragraphs supported. Inline links via the toolbar.",
      },
    ],
  },
  {
    name: "awardsBanner",
    label: "Awards banner",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
      },
      { type: "rich-text", name: "body", label: "Body" },
      { type: "image", name: "image", label: "Right-column image" },
      { type: "string", name: "imageAlt", label: "Image alt text" },
      {
        type: "string",
        name: "bg",
        label: "Background",
        options: [
          { value: "plain", label: "Plain" },
          { value: "gradient", label: "Gradient" },
        ],
      },
      { type: "boolean", name: "showLogos", label: "Show MSP logo pair" },
    ],
  },
];

// ─── Now-editable section blocks (formerly widget blocks) ───
// These were originally widget-only (zero config beyond `enabled`) but
// editors asked for control over their heading/body/items. They keep
// their hardcoded defaults — when the editor leaves a field blank the
// component falls back to what was rendered before.
const EDITABLE_WIDGETS: Template[] = [
  {
    name: "awardMarquee",
    label: "Award marquee",
    fields: [
      {
        type: "rich-text",
        name: "label",
        label: "Top label",
        description:
          "Caption shown above the scrolling logo strip. Logos themselves are not editable in CMS.",
      },
    ],
  },
  {
    name: "serviceCardGrid",
    label: "Service card grid",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "lead", label: "Lead paragraph" },
      {
        type: "object",
        name: "cards",
        label: "Service cards",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.heading ?? "Card" }) },
        fields: [
          { type: "string", name: "heading", label: "Card heading" },
          {
            type: "string",
            name: "tagline",
            label: "Tagline (italic line under heading)",
          },
          { type: "rich-text", name: "body", label: "Body" },
          { type: "image", name: "icon", label: "Icon (image — SVG/PNG)" },
          { type: "string", name: "href", label: "Link URL" },
          { type: "string", name: "label", label: "Link text" },
        ],
      },
    ],
  },
  {
    name: "tiredOfWaiting",
    label: "Tired of waiting (icon list)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "image", name: "image", label: "Side image" },
      { type: "string", name: "imageAlt", label: "Side image alt text" },
      {
        type: "object",
        name: "items",
        label: "Icon items",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.heading ?? "Item" }) },
        fields: [
          { type: "rich-text", name: "heading", label: "Item heading" },
          { type: "rich-text", name: "body", label: "Item body" },
          { type: "image", name: "icon", label: "Icon (image — SVG/PNG)" },
        ],
      },
    ],
  },
  {
    name: "itServices",
    label: "IT services overview",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "body", label: "Body" },
      { type: "image", name: "image", label: "Side image" },
      { type: "string", name: "imageAlt", label: "Side image alt text" },
      {
        type: "object",
        name: "metrics",
        label: "Metric boxes (3 cards row)",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.value ?? "Metric" }) },
        fields: [
          {
            type: "string",
            name: "value",
            label: "Big metric (e.g. 24/7, 99.999%)",
          },
          {
            type: "rich-text",
            name: "explainer",
            label: "Explainer text above the metric",
          },
        ],
      },
    ],
  },
  {
    name: "incAward",
    label: "Inc 5000 award",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "body", label: "Body" },
      { type: "image", name: "image", label: "Side image" },
      { type: "string", name: "imageAlt", label: "Side image alt text" },
      { type: "image", name: "badgeImage", label: "Award badge image" },
      { type: "string", name: "badgeAlt", label: "Award badge alt text" },
      { type: "string", name: "ctaLabel", label: "CTA button label" },
      { type: "string", name: "ctaHref", label: "CTA button URL" },
    ],
  },
  {
    name: "locationCards",
    label: "Location cards",
    fields: [
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
        description:
          "Location data (cities, addresses, phones) is shared site-wide and edited in src/data/locations.ts.",
      },
    ],
  },
  {
    name: "trustChecklist",
    label: "Trust checklist (accordion)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "image", name: "image", label: "Side image" },
      { type: "string", name: "imageAlt", label: "Side image alt text" },
      {
        type: "object",
        name: "items",
        label: "Checklist items",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.label ?? "Item" }) },
        fields: [
          { type: "string", name: "label", label: "Label (accordion title)" },
          { type: "rich-text", name: "body", label: "Body" },
        ],
      },
    ],
  },
  {
    name: "contactSection",
    label: "Contact form section",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "body", label: "Body (above the form)" },
    ],
  },
  {
    name: "legalContent",
    label: "Legal content (privacy / terms)",
    fields: [
      { type: "string", name: "title", label: "Page title (h1)" },
      {
        type: "string",
        name: "lastUpdated",
        label: "Version / Last-updated line",
      },
      {
        type: "rich-text",
        name: "body",
        label: "Body",
        description: "Full legal body. Headings, lists, links all supported.",
      },
    ],
  },

  // ─── CMS-driven sections — heading/lead editable, items pulled from collections ───
  {
    name: "testimonials",
    label: "Testimonials slider (CMS-driven)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      {
        type: "rich-text",
        name: "lead",
        label: "Lead paragraph",
        description:
          "Editor controls heading + lead. Testimonial cards are managed in the Testimonials collection.",
      },
    ],
  },
  {
    name: "industriesGrid",
    label: "Industries grid (CMS-driven)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      {
        type: "rich-text",
        name: "lead",
        label: "Lead paragraph",
        description:
          "Editor controls heading + lead. Industry cards are pulled from the Industries collection.",
      },
    ],
  },
  {
    name: "blogGrid",
    label: "Blog grid (CMS-driven)",
    fields: [
      {
        type: "rich-text",
        name: "eyebrow",
        label: "Eyebrow (e.g. [AllSafe IT Blog])",
      },
      { type: "rich-text", name: "heading", label: "Heading" },
      {
        type: "rich-text",
        name: "lead",
        label: "Lead paragraph",
        description:
          "Editor controls eyebrow + heading + lead. Blog posts are pulled from the Blog collection.",
      },
    ],
  },
];

export const PageCollection: Collection = {
  name: "page",
  label: "Pages",
  path: "src/content/pages",
  format: "json",
  ui: {
    router: ({ document }) => {
      const filename = document._sys.filename;

      if (filename === "home") return "/";
      if (filename === "about") return "/about";
      if (filename === "contact-us") return "/contact-us";

      return `/${filename}`;
    },
  },
  defaultItem: () => ({ blocks: [] }),
  fields: [
    { type: "string", name: "name", label: "Internal name", required: true },
    { type: "string", name: "title", label: "SEO title", required: true },
    {
      type: "string",
      name: "description",
      label: "SEO description",
      ui: { component: "textarea" },
    },
    { type: "string", name: "canonical", label: "Canonical URL" },
    {
      type: "object",
      name: "blocks",
      label: "Page sections",
      list: true,
      templates: [...CONTENT_BLOCKS, ...EDITABLE_WIDGETS],
    },
    PAGE_SETTINGS_FIELD,
  ],
};
