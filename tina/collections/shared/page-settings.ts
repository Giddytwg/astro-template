import type { TinaField } from "tinacms";

/**
 * Page Settings — Webflow-parity per-page configuration.
 *
 * One collapsible group rendered at the bottom of every CMS page form.
 * Mirrors Webflow's "Page settings" panel (General → SEO → Open Graph →
 * Custom code). Every field is OPTIONAL; the page templates apply
 * sensible fallbacks (page name, lead, site-default OG image, …).
 *
 * Editor UX: Tina collapses this `object` field by default, so the form
 * stays clean. Power users expand to override SEO/social/sitemap.
 *
 * Add to a collection by spreading inside `fields`:
 *   fields: [..., PAGE_SETTINGS_FIELD]
 */
export const PAGE_SETTINGS_FIELD: TinaField = {
  type: "object",
  name: "pageSettings",
  label: "Page Settings (SEO · Social · Custom code)",
  ui: {
    description:
      "Optional overrides for this page's SEO, social share preview, sitemap presence and custom code. Same as Webflow's per-page settings panel.",
  },
  fields: [
    // ── SEO ─────────────────────────────────────────────────
    {
      type: "string",
      name: "seoTitle",
      label: "SEO title",
      ui: {
        description:
          "Browser tab + Google result title (55–65 chars). Falls back to the page name.",
      },
    },
    {
      type: "string",
      name: "seoDescription",
      label: "SEO description",
      ui: {
        component: "textarea",
        description:
          "Meta description (≈155 chars). Falls back to the page lead / short description.",
      },
    },
    {
      type: "string",
      name: "canonical",
      label: "Canonical URL override",
      ui: {
        description:
          "Use only when this page duplicates content from another canonical URL. Defaults to this page's own URL.",
      },
    },
    {
      type: "boolean",
      name: "noIndex",
      label: "Hide from search engines",
      ui: {
        description:
          "When ON, emits a `noindex, nofollow` robots tag so Google won't list this page.",
      },
    },

    // ── Sitemap ────────────────────────────────────────────
    {
      type: "boolean",
      name: "sitemapInclude",
      label: "Include in sitemap.xml",
      ui: {
        description:
          "ON by default. Turn OFF for thank-you pages, lead-magnet downloads, etc.",
      },
    },
    {
      type: "number",
      name: "sitemapPriority",
      label: "Sitemap priority (0.0 – 1.0)",
      ui: {
        description:
          "Optional. 1.0 = highest, 0.1 = lowest. Most pages can leave this blank.",
      },
    },

    // ── Open Graph (Facebook / LinkedIn / Twitter cards) ───
    {
      type: "string",
      name: "ogTitle",
      label: "Social share title",
      ui: { description: "Falls back to SEO title." },
    },
    {
      type: "string",
      name: "ogDescription",
      label: "Social share description",
      ui: {
        component: "textarea",
        description: "Falls back to SEO description.",
      },
    },
    {
      type: "image",
      name: "ogImage",
      label: "Social share image",
      ui: {
        description:
          "1200×630 recommended. Falls back to the site default OG image.",
      },
    },

    // ── Schema.org structured data ─────────────────────────
    {
      type: "string",
      name: "schemaJson",
      label: "JSON-LD schema markup",
      ui: {
        component: "textarea",
        description:
          "Paste valid JSON-LD. Rendered inside a <script type=\"application/ld+json\"> tag. Invalid JSON is silently skipped.",
      },
    },

    // ── Custom code (Webflow page-level custom code) ───────
    {
      type: "string",
      name: "headScript",
      label: "Custom code — inside <head>",
      ui: {
        component: "textarea",
        description:
          "Raw HTML injected before </head>. Use for per-page tracking pixels, verification tags, preloads, etc. Save bad markup at your own risk.",
      },
    },
    {
      type: "string",
      name: "footerScript",
      label: "Custom code — before </body>",
      ui: {
        component: "textarea",
        description:
          "Raw HTML injected just before </body>. Use for Calendly widgets, late-loading analytics, etc.",
      },
    },
  ],
};
