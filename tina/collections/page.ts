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
      {
        type: "boolean",
        name: "mirrorImage",
        label: "Mirror hero image (horizontal flip)",
        description:
          "Default on — matches Webflow's other location heroes. Turn off when the photo contains readable text (e.g. LA's Hollywood sign).",
      },
      {
        type: "object",
        name: "video",
        label: "Hero background video (optional)",
        description:
          "Autoplay/muted/loop video used by the four service pillar pages. Takes precedence over the image when provided.",
        fields: [
          { type: "image", name: "poster", label: "Poster image (shown while video loads)" },
          { type: "string", name: "mp4", label: "MP4 source URL" },
          { type: "string", name: "webm", label: "WebM source URL (optional)" },
        ],
      },
    ],
  },
  {
    name: "introSplit",
    label: "Intro — split (heading + body + wide image)",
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
    name: "splitContent",
    label: "Split content (heading + body + square image, alternating sides)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "body", label: "Body" },
      { type: "image", name: "image", label: "Side image" },
      { type: "string", name: "imageAlt", label: "Side image alt text" },
      {
        type: "boolean",
        name: "imageRight",
        label: "Image on the right",
        description: "Off = image left + content right. On = image right + content left.",
      },
      {
        type: "boolean",
        name: "sticky",
        label: "Sticky image while scrolling",
        description: "On = image pins under the navbar while long body text scrolls (matches Webflow's location-page pattern). Off on mobile.",
      },
      {
        type: "string",
        name: "bg",
        label: "Background",
        options: [
          { value: "plain", label: "Plain" },
          { value: "gradient", label: "Gradient" },
        ],
      },
    ],
  },
  {
    name: "linkList",
    label: "Link list (heading + grouped links — used for sitemap, footer sections)",
    fields: [
      { type: "rich-text", name: "heading", label: "Section heading" },
      {
        type: "object",
        name: "items",
        label: "Links",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.label ?? "Link" }) },
        fields: [
          { type: "string", name: "label", label: "Link label" },
          { type: "string", name: "href", label: "Link URL" },
        ],
      },
    ],
  },
  {
    name: "serviceCardList",
    label: "Service card list (3-up, title + body)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "lead", label: "Lead paragraph" },
      {
        type: "object",
        name: "items",
        label: "Service cards",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.title ?? "Service card" }) },
        fields: [
          { type: "rich-text", name: "title", label: "Title" },
          { type: "rich-text", name: "description", label: "Description" },
        ],
      },
    ],
  },
  {
    // Distinct from `serviceCardList` — this variant renders WF's
    // service-pillar `.light-card` pattern: off-white card, a per-item
    // "Explore [heading]" badge link at the bottom, hover flips bg to
    // brand-dark + text to white (link stays accent-blue).
    name: "serviceCardLink",
    label: "Service card (link)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "lead", label: "Lead paragraph" },
      {
        type: "object",
        name: "items",
        label: "Cards",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.title ?? "Card" }) },
        fields: [
          { type: "rich-text", name: "title", label: "Title" },
          { type: "rich-text", name: "description", label: "Description" },
          {
            type: "string",
            name: "href",
            label: "Link URL",
            description:
              "Destination for the 'Explore [title]' badge link at the bottom of the card.",
          },
        ],
      },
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
            // Rich-text so editors can add inline links / bold / italic via
            // the Tina toolbar. Component parses with `richTextToHtmlInline`
            // which handles both JSON trees and plain strings, so any
            // legacy string values already saved keep rendering unchanged.
            // See feedback-rich-text-fields memory.
            type: "rich-text",
            name: "intro",
            label: "Intro paragraph",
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
  // ─── Industries page blocks ───────────────────────────────
  {
    name: "heroGrid",
    label: "Hero — Grid (heading + lead + image + metric badge + portrait)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "lead", label: "Lead paragraph" },
      { type: "image", name: "image", label: "Square image (left)" },
      { type: "string", name: "imageAlt", label: "Square image alt text" },
      { type: "image", name: "portrait", label: "Portrait image (right)" },
      { type: "string", name: "portraitAlt", label: "Portrait image alt text" },
      { type: "string", name: "metricBadge", label: "Metric badge text" },
      { type: "string", name: "metricNumber", label: "Big metric number (e.g. 100+)" },
      { type: "string", name: "metricLabel", label: "Metric label (e.g. \"Across 8+ industries\")" },
      { type: "string", name: "ctaText", label: "CTA button label" },
      { type: "string", name: "ctaHref", label: "CTA button URL" },
    ],
  },
  {
    name: "partnerMarquee",
    label: "Partner marquee (scrolling logo strip)",
    fields: [
      {
        type: "rich-text",
        name: "label",
        label: "Top label",
        description: "Caption above the scrolling logos. Logo list is hardcoded site-wide.",
      },
    ],
  },
  {
    name: "ctaBanner",
    label: "CTA banner (heading + lead + button)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "lead", label: "Lead paragraph" },
      { type: "string", name: "ctaLabel", label: "CTA button label" },
      { type: "string", name: "ctaHref", label: "CTA button URL" },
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
        ui: { itemProps: (i) => ({ label: "Card" }) },
        fields: [
          { type: "rich-text", name: "heading", label: "Card heading" },
          {
            type: "rich-text",
            name: "tagline",
            label: "Tagline (italic line under heading)",
          },
          { type: "rich-text", name: "body", label: "Body" },
          { type: "image", name: "icon", label: "Icon (image — SVG/PNG)" },
          {
            type: "string",
            name: "href",
            label: "Link URL (optional)",
            description:
              "When set, renders an 'Explore [heading]' link at the bottom of the card (matches Webflow's home page cards).",
          },
          {
            type: "string",
            name: "linkLabel",
            label: "Link label (optional)",
            description: "Overrides the default 'Explore [heading]' text.",
          },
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
          "Editor controls heading + lead. If `Cards` below is empty, the grid falls back to the shared industries list in src/data/industries.ts.",
      },
      {
        type: "object",
        name: "cards",
        label: "Cards (overrides shared industries list)",
        description:
          "Populate to render editor-controlled cards for this page (e.g. the home page uses different copy than /industries). Leave empty to use the shared list.",
        list: true,
        ui: { itemProps: (i) => ({ label: "Industry card" }) },
        // heading + description are rich-text so this block's cards subfields
        // line up with every other `cards[]` block on a page — Tina unions
        // same-named subfields across templates and would fail codegen if the
        // types diverged.
        fields: [
          { type: "rich-text", name: "heading", label: "Card heading (e.g. Manufacturing)" },
          { type: "rich-text", name: "description", label: "Description" },
          { type: "string", name: "href", label: "Link URL" },
          { type: "string", name: "linkLabel", label: "Link label (optional — defaults to heading)" },
          { type: "image", name: "iconWhite", label: "Icon (white variant, shown on hover)" },
          { type: "image", name: "iconBlue", label: "Icon (blue variant, shown by default)" },
        ],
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
  {
    name: "sectionCenteredCards",
    label: "Section — centered H2 + cards",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "intro", label: "Intro" },
      {
        type: "object",
        name: "cards",
        label: "Cards",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.title ?? "Card" }) },
        fields: [
          { type: "string", name: "title", label: "Title" },
          { type: "rich-text", name: "description", label: "Description" },
        ],
      },
    ],
  },
  {
    name: "sectionCertifications",
    label: "Section — certifications + recognitions",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "lead", label: "Lead paragraph (below heading, above marquee)" },
      {
        type: "object",
        name: "marqueeLogos",
        label: "Marquee logos (scrolling badge strip)",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.alt ?? "Logo" }) },
        fields: [
          { type: "image", name: "image", label: "Logo image" },
          { type: "string", name: "alt", label: "Alt text" },
        ],
      },
      { type: "string", name: "certLabel", label: "Certifications subheading (e.g. \"Our Certifications\")" },
      {
        type: "object",
        name: "certifications",
        label: "Certifications",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.title ?? "Certification" }) },
        fields: [
          { type: "string", name: "title", label: "Title" },
          { type: "rich-text", name: "body", label: "Body" },
        ],
      },
      { type: "string", name: "recLabel", label: "Recognitions subheading (e.g. \"Industry Recognitions\")" },
      {
        type: "object",
        name: "recognitions",
        label: "Industry recognitions",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.title ?? "Recognition" }) },
        fields: [
          { type: "string", name: "title", label: "Title" },
          { type: "rich-text", name: "body", label: "Body" },
        ],
      },
    ],
  },
  {
    name: "sectionIndustriesInline",
    label: "Section — inline industries grid (icons + rich text, no anchor)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "intro", label: "Intro" },
      {
        type: "object",
        name: "industries",
        label: "Industries",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.title ?? "Industry" }) },
        fields: [
          { type: "image", name: "icon", label: "Icon image" },
          { type: "string", name: "iconAlt", label: "Icon alt text" },
          { type: "string", name: "title", label: "Title" },
          { type: "rich-text", name: "body", label: "Body (rich text — supports inline links)" },
        ],
      },
    ],
  },
  {
    name: "sectionBody2Col",
    label: "Section — body 2-col (numbered questions)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "intro", label: "Intro" },
      {
        type: "object",
        name: "items",
        label: "Items",
        list: true,
        ui: { itemProps: (i) => ({ label: i?.question ?? "Item" }) },
        fields: [
          { type: "string", name: "number", label: "Number (e.g. \"1\")" },
          { type: "string", name: "question", label: "Question / Title" },
          { type: "rich-text", name: "answer", label: "Answer" },
        ],
      },
    ],
  },
  {
    name: "sectionOfficeCard",
    label: "Section — office card + map",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "string", name: "officeName", label: "Office name (e.g. \"Los Angeles, CA\")" },
      { type: "rich-text", name: "body", label: "Office details (address, phone, description)" },
      {
        type: "string",
        name: "mapEmbed",
        label: "Map embed (paste iframe HTML)",
        ui: {
          component: "textarea",
          description: "Paste the Google Maps embed iframe here.",
        },
      },
    ],
  },
  {
    name: "sectionAreasEmbed",
    label: "Section — areas served (code embed)",
    fields: [
      { type: "rich-text", name: "heading", label: "Heading" },
      { type: "rich-text", name: "intro", label: "Intro" },
      {
        type: "string",
        name: "tableEmbed",
        label: "Table / grid embed (paste HTML)",
        ui: {
          component: "textarea",
          description:
            "Paste the full comparison-table HTML. Wrapper class .comparison-table-copy > .div-block-34 > .table-col will render styled by default.",
        },
      },
      { type: "rich-text", name: "footer", label: "Footer note (below table)" },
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

// ─────────────────────────────────────────────────────────────
// Contact Us template (Path B) — single named-section page.
// .astro keeps the hand-coded layout; named fields override
// the hardcoded defaults via the `pick()` helper.
// ─────────────────────────────────────────────────────────────
const ContactUsTemplate: Template = {
  name: "contactUs",
  label: "Contact Us",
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
      label: "Hero",
      fields: [
        { type: "string", name: "badge", label: "Badge text" },
        { type: "string", name: "heading", label: "H1 heading" },
      ],
    },
    { type: "string", name: "conversationHeading", label: "Conversation heading" },

    {
      type: "object",
      name: "contactBox",
      label: "Contact box (dark)",
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        { type: "string", name: "salesLabel", label: "Sales label" },
        { type: "string", name: "salesPhone", label: "Sales phone (display)" },
        { type: "string", name: "supportLabel", label: "Support label" },
        { type: "string", name: "supportPhone", label: "Support phone (display)" },
      ],
    },
    {
      type: "object",
      name: "locationCards",
      label: "Location cards",
      list: true,
      ui: { itemProps: (i) => ({ label: i?.city ?? "Location" }) },
      fields: [
        { type: "string", name: "city", label: "City" },
        { type: "string", name: "address", label: "Street address" },
        { type: "string", name: "cityLine", label: "City + ZIP line" },
      ],
    },

    PAGE_SETTINGS_FIELD,
  ],
};

// ─────────────────────────────────────────────────────────────
// Careers template (Path B).
// ─────────────────────────────────────────────────────────────
const CareersTemplate: Template = {
  name: "careers",
  label: "Careers",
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
      label: "Hero (dark, split)",
      fields: [
        {
          type: "string",
          name: "heading",
          label: "H1 heading (HTML allowed for <span>)",
          ui: { component: "textarea" },
        },
        {
          type: "string",
          name: "lead",
          label: "Lead paragraph (HTML allowed — <br /> for line breaks)",
          ui: { component: "textarea" },
        },
        { type: "string", name: "ctaLabel", label: "CTA button label" },
        { type: "string", name: "ctaHref", label: "CTA button URL" },
        { type: "image", name: "imageSrc", label: "Hero image" },
        { type: "string", name: "imageAlt", label: "Hero image alt text" },
      ],
    },
    {
      type: "object",
      name: "mission",
      label: "Our Mission section",
      fields: [
        { type: "string", name: "badge", label: "Badge text" },
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "body",
          label: "Body",
          ui: { component: "textarea" },
        },
        { type: "image", name: "image1Src", label: "Mission image 1 (large left)" },
        { type: "string", name: "image1Alt", label: "Mission image 1 alt text" },
        { type: "image", name: "image2Src", label: "Mission image 2 (top right)" },
        { type: "string", name: "image2Alt", label: "Mission image 2 alt text" },
        { type: "image", name: "image3Src", label: "Mission image 3 (bottom right)" },
        { type: "string", name: "image3Alt", label: "Mission image 3 alt text" },
      ],
    },
    {
      type: "object",
      name: "openings",
      label: "Current job openings section",
      fields: [
        { type: "string", name: "badge", label: "Badge text" },
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "lead",
          label: "Lead paragraph",
          ui: { component: "textarea" },
        },
        { type: "string", name: "ctaLabel", label: "CTA button label" },
        { type: "string", name: "ctaHref", label: "CTA button URL" },
      ],
    },

    PAGE_SETTINGS_FIELD,
  ],
};

// ─────────────────────────────────────────────────────────────
// Support template (Path B).
// ─────────────────────────────────────────────────────────────
const SupportTemplate: Template = {
  name: "support",
  label: "Remote Support",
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
      label: "Centered hero (light gradient)",
      fields: [
        { type: "string", name: "badge", label: "Badge text" },
        { type: "string", name: "heading", label: "H1 heading" },
      ],
    },
    {
      type: "object",
      name: "portalCards",
      label: "Portal cards (dark, 2-up)",
      list: true,
      ui: { itemProps: (i) => ({ label: i?.heading ?? "Portal card" }) },
      fields: [
        { type: "string", name: "heading", label: "Card heading" },
        {
          type: "string",
          name: "body",
          label: "Card body",
          ui: { component: "textarea" },
        },
        { type: "string", name: "ctaText", label: "CTA text (e.g. \"Visit the X →\")" },
        { type: "string", name: "href", label: "Link URL" },
      ],
    },
    {
      type: "object",
      name: "helpfulLinks",
      label: "Helpful links section",
      fields: [
        { type: "string", name: "sectionHeading", label: "Section heading" },
        {
          type: "object",
          name: "links",
          label: "Links",
          list: true,
          ui: { itemProps: (i) => ({ label: i?.title ?? "Link" }) },
          fields: [
            { type: "string", name: "title", label: "Link title" },
            {
              type: "string",
              name: "description",
              label: "Link description",
              ui: { component: "textarea" },
            },
            { type: "string", name: "href", label: "Link URL" },
            { type: "string", name: "label", label: "CTA label (e.g. \"Download ZIP\")" },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "contact",
      label: "Contact section",
      fields: [
        { type: "string", name: "heading", label: "Contact heading" },
      ],
    },

    PAGE_SETTINGS_FIELD,
  ],
};

// ─────────────────────────────────────────────────────────────
// Areas We Serve template (Path B).
// ─────────────────────────────────────────────────────────────
const AreasWeServeTemplate: Template = {
  name: "areasWeServe",
  label: "Areas We Serve",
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
      label: "Hero",
      fields: [
        { type: "string", name: "heading", label: "H1 heading" },
        {
          type: "string",
          name: "lead",
          label: "Lead paragraph",
          ui: { component: "textarea" },
        },
      ],
    },
    {
      type: "object",
      name: "california",
      label: "California region",
      fields: [
        { type: "string", name: "heading", label: "Region heading" },
        {
          type: "object",
          name: "locations",
          label: "California locations",
          list: true,
          ui: { itemProps: (i) => ({ label: i?.name ?? "Location" }) },
          fields: [
            { type: "string", name: "name", label: "City name" },
            { type: "string", name: "href", label: "Link (leave blank for plain text)" },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "arizona",
      label: "Arizona region",
      fields: [
        { type: "string", name: "heading", label: "Region heading" },
        {
          type: "object",
          name: "locations",
          label: "Arizona locations",
          list: true,
          ui: { itemProps: (i) => ({ label: i?.name ?? "Location" }) },
          fields: [
            { type: "string", name: "name", label: "City name" },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "offices",
      label: "Our offices section",
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "lead",
          label: "Lead paragraph",
          ui: { component: "textarea" },
        },
        {
          type: "object",
          name: "maps",
          label: "Office maps",
          list: true,
          ui: { itemProps: (i) => ({ label: i?.label ?? "Office" }) },
          fields: [
            { type: "string", name: "label", label: "Label (e.g. \"Pasadena, California\")" },
            { type: "string", name: "src", label: "Google Maps embed src URL" },
            { type: "string", name: "address", label: "Address line (optional)" },
          ],
        },
      ],
    },

    PAGE_SETTINGS_FIELD,
  ],
};

// ─────────────────────────────────────────────────────────────
// Testimonials page template (Path B).
// Card content comes from the `testimonial` collection; this
// template only covers the wrapper text (hero badge, headings).
// ─────────────────────────────────────────────────────────────
const TestimonialsPageTemplate: Template = {
  name: "testimonialsPage",
  label: "Testimonials Page",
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
        { type: "string", name: "badge", label: "Badge text" },
        { type: "string", name: "heading", label: "H1 heading" },
        {
          type: "string",
          name: "ratingPrefix",
          label: "Rating prefix (e.g. \"4.8\")",
        },
        {
          type: "string",
          name: "ratingSuffix",
          label: "Rating suffix template — `{count}` is replaced with the testimonial count",
        },
      ],
    },
    {
      type: "object",
      name: "reviews",
      label: "Reviews from Our Customers section",
      fields: [
        { type: "string", name: "heading", label: "Section heading" },
      ],
    },

    PAGE_SETTINGS_FIELD,
  ],
};

// ─────────────────────────────────────────────────────────────
// Why Choose Us template (Path B) — the heaviest page.
// Sectors row pulls from the `industries` collection; templates
// here cover wrapper text, content blocks, and the lists.
// ─────────────────────────────────────────────────────────────
const WhyChooseUsTemplate: Template = {
  name: "whyChooseUs",
  label: "Why Choose Us",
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
        { type: "string", name: "badge", label: "Badge text" },
        { type: "string", name: "heading", label: "H1 heading" },
      ],
    },
    {
      type: "object",
      name: "preventsDowntime",
      label: '"Prevents downtime" section',
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "body",
          label: "Body (HTML allowed — <strong>, <br />)",
          ui: { component: "textarea" },
        },
        { type: "image", name: "image", label: "Side image" },
        { type: "string", name: "imageAlt", label: "Side image alt text" },
        { type: "image", name: "flowItem1Image", label: "Flow item 1 image" },
        { type: "string", name: "flowItem1Label", label: "Flow item 1 label" },
        { type: "string", name: "flowItem2Label", label: "Flow item 2 label" },
      ],
    },
    {
      type: "object",
      name: "transform",
      label: '"Transform" section',
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "body",
          label: "Body (HTML allowed)",
          ui: { component: "textarea" },
        },
        { type: "image", name: "image", label: "Side image" },
        { type: "string", name: "imageAlt", label: "Side image alt text" },
      ],
    },
    {
      type: "object",
      name: "built",
      label: '"Built to support growing businesses" section',
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "object",
          name: "cards",
          label: "Service cards (4)",
          list: true,
          ui: { itemProps: (i) => ({ label: i?.heading ?? "Card" }) },
          fields: [
            { type: "string", name: "heading", label: "Card heading" },
            { type: "image", name: "image", label: "Card image" },
            { type: "string", name: "alt", label: "Card image alt text" },
            {
              type: "string",
              name: "items",
              label: "Bullet list (one item per line)",
              list: true,
            },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "problems",
      label: '"The problems we solve" tabs section',
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "lead",
          label: "Lead paragraph",
          ui: { component: "textarea" },
        },
        {
          type: "object",
          name: "tabs",
          label: "Problem tabs",
          list: true,
          ui: { itemProps: (i) => ({ label: i?.label ?? "Tab" }) },
          fields: [
            { type: "string", name: "label", label: "Tab label" },
            {
              type: "string",
              name: "content",
              label: "Tab content (HTML allowed)",
              ui: { component: "textarea" },
            },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "ai",
      label: '"AI enhancement" section',
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "body",
          label: "Body (HTML allowed)",
          ui: { component: "textarea" },
        },
        {
          type: "object",
          name: "cards",
          label: "AI cards (4)",
          list: true,
          ui: { itemProps: (i) => ({ label: i?.heading ?? "Card" }) },
          fields: [
            { type: "string", name: "heading", label: "Card heading" },
            {
              type: "string",
              name: "body",
              label: "Card body",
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
      ],
    },
    {
      type: "object",
      name: "sectors",
      label: '"Comprehensive technology services for every sector" — wrapper text only (cards are CMS-driven)',
      fields: [
        { type: "string", name: "heading", label: "Heading" },
      ],
    },
    {
      type: "object",
      name: "smallBusiness",
      label: '"Managed services for small business" section',
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "body",
          label: "Body (HTML allowed)",
          ui: { component: "textarea" },
        },
        { type: "image", name: "image", label: "Side image" },
        { type: "string", name: "imageAlt", label: "Side image alt text" },
      ],
    },
    {
      type: "object",
      name: "locationsSection",
      label: "Locations / map cards section",
      fields: [
        {
          type: "string",
          name: "heading",
          label: "Heading (HTML allowed — <br />)",
          ui: { component: "textarea" },
        },
        {
          type: "object",
          name: "maps",
          label: "Map cards",
          list: true,
          ui: { itemProps: (i) => ({ label: i?.label ?? "Map" }) },
          fields: [
            { type: "string", name: "label", label: "Map label" },
            { type: "string", name: "src", label: "Google Maps embed src URL" },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "awards",
      label: '"Awards, certifications & industry trust" section',
      fields: [
        { type: "string", name: "heading", label: "Heading" },
        {
          type: "string",
          name: "body",
          label: "Body (HTML allowed)",
          ui: { component: "textarea" },
        },
        {
          type: "object",
          name: "badges",
          label: "Award badges",
          list: true,
          ui: { itemProps: (i) => ({ label: i?.alt ?? "Badge" }) },
          fields: [
            { type: "image", name: "src", label: "Badge image" },
            { type: "string", name: "alt", label: "Badge alt text" },
          ],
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
  //   src/content/pages/services/managed-it.json                           → /services/managed-it
  //
  // Top-level files map by basename. Files under `locations/main-locations/`
  // keep the `/locations/` URL prefix (handled by src/pages/locations/[slug].astro).
  // Files under `locations/service-areas/` render at a flat URL — they're
  // city-targeted city/IT-support pages that have always lived at the root.
  // Files under `services/` keep the `/services/` URL prefix (the four
  // pillar pages: managed-it, cybersecurity, it-consulting,
  // it-infrastructure-and-cloud) — handled by src/pages/services/[pillar].astro.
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

      if (parts[0] === "services") {
        return `/services/${base}`;
      }

      // service-areas/* and any other nested file → flat URL
      return `/${base}`;
    },
  },
  templates: [
    BlocksPageTemplate,
    AboutUsTemplate,
    ContactUsTemplate,
    CareersTemplate,
    SupportTemplate,
    AreasWeServeTemplate,
    TestimonialsPageTemplate,
    WhyChooseUsTemplate,
  ],
};
