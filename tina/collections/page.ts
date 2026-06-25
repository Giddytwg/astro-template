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
      {
        type: "string",
        name: "addressLine",
        label: "Address line (optional)",
        ui: { component: "textarea", description: "Above the map. Inline HTML allowed for anchors." },
      },
      { type: "string", name: "pinLabel", label: "Pin label (optional)" },
      { type: "image", name: "image", label: "Image (used when no map URL)" },
      { type: "string", name: "imageAlt", label: "Image alt text" },
      {
        type: "rich-text",
        name: "body",
        label: "Body paragraphs (left column under heading)",
      },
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
    name: "heroCentered",
    label: "Hero — Centered (dark, badge + heading)",
    fields: [
      {
        type: "string",
        name: "badge",
        label: "Badge (eyebrow)",
        ui: { description: "Optional monospace eyebrow above the heading, e.g. \"[About us]\"." },
      },
      {
        type: "rich-text",
        name: "heading",
        label: "Heading",
        description: "HTML allowed via the editor toolbar — line breaks become <br>.",
      },
    ],
  },
  {
    name: "breadcrumb",
    label: "Breadcrumb",
    fields: [
      {
        type: "object",
        name: "crumbs",
        label: "Crumbs (in order)",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.label ?? "Crumb" }) },
        fields: [
          { type: "string", name: "label", label: "Label" },
          {
            type: "string",
            name: "href",
            label: "Link (optional)",
            ui: { description: "Leave blank on the last crumb to auto-link to the current page." },
          },
        ],
      },
    ],
  },
  {
    name: "onboardingProcess",
    label: "Onboarding process (sticky phase cards)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      {
        type: "string",
        name: "stepLabel",
        label: "Step word (default: 'Phase')",
        ui: { description: "Word shown before each phase number — e.g. 'Phase' or 'Step'." },
      },
      { type: "image", name: "image", label: "Side image" },
      { type: "string", name: "imageAlt", label: "Side image alt text" },
      {
        type: "object",
        name: "phases",
        label: "Phases",
        list: true,
        ui: {
          itemProps: (i) => ({
            label: i?.title ? `${i?.number ?? "?"}. ${i.title}` : "Phase",
          }),
        },
        fields: [
          { type: "number", name: "number", label: "Number" },
          { type: "string", name: "title", label: "Title" },
          {
            type: "string",
            name: "body",
            label: "Body",
            ui: { component: "textarea" },
          },
        ],
      },
    ],
  },
  {
    name: "coverageTabs",
    label: "Coverage tabs (4-pane tabbed coverage)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "lead", label: "Lead paragraph" },
      {
        type: "object",
        name: "panels",
        label: "Tab panels",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.heading ?? "Panel" }) },
        fields: [
          { type: "string", name: "heading", label: "Tab label / panel heading" },
          {
            type: "string",
            name: "intro",
            label: "Intro paragraph",
            ui: { component: "textarea" },
          },
          {
            type: "object",
            name: "table",
            label: "Solution table (optional)",
            list: true,
            ui: { itemProps: (i) => ({ label: i?.label ?? "Row" }) },
            fields: [
              { type: "string", name: "label", label: "Solution name" },
              {
                type: "string",
                name: "body",
                label: "What it does",
                ui: { component: "textarea" },
              },
            ],
          },
          {
            type: "string",
            name: "paragraphs",
            label: "Body paragraphs",
            list: true,
            ui: { component: "textarea" },
          },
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

// ─────────────────────────────────────────────────────────────
// Block-based page template — current shape used by Home, Privacy,
// Terms, all 3 main-location pages, and all 23 service-area pages.
// Files store `_template: "blocks"` so Tina knows which form to show.
// ─────────────────────────────────────────────────────────────
const BlocksPageTemplate: Template = {
  name: "blocks",
  label: "Block-based Page",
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

// ─────────────────────────────────────────────────────────────
// About Us template — single named-section page (Path B pattern).
// `.astro` keeps the hand-coded layout; every named field has a
// hardcoded fallback so visual fidelity is guaranteed when blank.
// ─────────────────────────────────────────────────────────────
const AboutUsTemplate: Template = {
  name: "aboutUs",
  label: "About Us",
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
      name: "hero",
      label: "Hero (dark, centered)",
      fields: [
        { type: "string", name: "badge", label: "Badge (eyebrow)" },
        {
          type: "string",
          name: "title",
          label: "Hero heading",
          ui: { component: "textarea" },
        },
      ],
    },
    {
      type: "object",
      name: "teamImage",
      label: "Team image banner",
      fields: [
        { type: "image", name: "src", label: "Image" },
        { type: "string", name: "alt", label: "Alt text" },
      ],
    },
    {
      type: "object",
      name: "weEmpower",
      label: '"We empower businesses..." section',
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "body",
          label: "Body (HTML allowed — use <br /> for line breaks)",
          ui: { component: "textarea" },
        },
      ],
    },
    {
      type: "object",
      name: "twoDecades",
      label: '"Two Decades..." section',
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "body",
          label: "Body",
          ui: { component: "textarea" },
        },
        { type: "image", name: "image", label: "Side image" },
        { type: "string", name: "imageAlt", label: "Side image alt text" },
      ],
    },
    {
      type: "object",
      name: "metrics",
      label: "Metric boxes (3 — blue)",
      list: true,
      ui: { itemProps: (i) => ({ label: i?.heading ?? "Metric" }) },
      fields: [
        { type: "string", name: "number", label: "Big number (e.g. 99.9%)" },
        { type: "string", name: "heading", label: "Heading under number" },
        {
          type: "string",
          name: "body",
          label: "Body",
          ui: { component: "textarea" },
        },
      ],
    },
    {
      type: "object",
      name: "transform",
      label: '"Transform your business..." section',
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "body",
          label: "Body",
          ui: { component: "textarea" },
        },
        { type: "image", name: "image", label: "Side image" },
        { type: "string", name: "imageAlt", label: "Side image alt text" },
        { type: "string", name: "leftBadge", label: "Left badge label" },
        { type: "string", name: "rightBadge", label: "Right badge label" },
      ],
    },
    {
      type: "string",
      name: "standardsHeading",
      label: "Standards section heading",
      ui: { component: "textarea" },
    },
    {
      type: "object",
      name: "standards",
      label: "Standards cards",
      list: true,
      ui: { itemProps: (i) => ({ label: i?.heading ?? "Standard" }) },
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "body",
          label: "Body",
          ui: { component: "textarea" },
        },
        {
          type: "string",
          name: "icon",
          label: "Icon (inline SVG markup)",
          ui: { component: "textarea" },
        },
      ],
    },
    {
      type: "object",
      name: "recognized",
      label: '"Recognized by the Industry" section',
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "body",
          label: "Body",
          ui: { component: "textarea" },
        },
      ],
    },
    { type: "string", name: "faqsHeading", label: "FAQs heading" },
    {
      type: "object",
      name: "faqs",
      label: "FAQs",
      list: true,
      ui: { itemProps: (i) => ({ label: i?.q ?? "Question" }) },
      fields: [
        { type: "string", name: "q", label: "Question" },
        {
          type: "string",
          name: "a",
          label: "Answer",
          ui: { component: "textarea" },
        },
      ],
    },

    PAGE_SETTINGS_FIELD,
  ],
};

export const PageCollection: Collection = {
  name: "page",
  label: "Pages",
  path: "src/content/pages",
  format: "json",
  // Visual preview: Tina admin shows a live iframe of the page next
  // to the editor. The router maps each JSON file's location on disk
  // to its public URL.
  //
  //   src/content/pages/home.json                                          → /
  //   src/content/pages/about-us.json                                      → /about-us
  //   src/content/pages/privacy-policy.json                                → /privacy-policy
  //   src/content/pages/locations/main-locations/managed-it-...-la.json    → /locations/managed-it-services-los-angeles
  //   src/content/pages/locations/service-areas/it-services-glendale.json  → /it-services-glendale
  //
  // Top-level files map by basename. Files under `locations/main-locations/`
  // keep the `/locations/` URL prefix (handled by src/pages/locations/[slug].astro).
  // Files under `locations/service-areas/` render at a flat URL — they're
  // city-targeted city/IT-support pages that have always lived at the root.
  ui: {
    router({ document }) {
      const rel = (document as { _sys: { relativePath: string } })._sys
        .relativePath;
      const noExt = rel.replace(/\.json$/, "");
      const parts = noExt.split("/");
      const base = parts[parts.length - 1];

      if (parts.length === 1 && base === "home") return "/";

      if (parts[0] === "locations" && parts[1] === "main-locations") {
        return `/locations/${base}`;
      }

      // service-areas/* and any other nested file → flat URL
      return `/${base}`;
    },
  },
  templates: [BlocksPageTemplate, AboutUsTemplate],
};
