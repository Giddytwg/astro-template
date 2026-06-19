import type { PageSettings } from '../content.config';

/**
 * Inputs the page template knows even without the editor filling anything.
 * Used as the fallback chain when `pageSettings.*` is blank.
 */
export interface PageSettingsDefaults {
  /** Page title — used when `seoTitle` is empty. */
  name?: string;
  /** Page description — used when `seoDescription` is empty. */
  description?: string;
}

/**
 * Resolved bundle ready to spread into `<Base {...} />`. Every field is
 * fully fallen-back; the page template never has to think about defaults.
 */
export interface ResolvedPageSettings {
  title: string;
  description: string;
  canonical?: string;
  noindex: boolean;
  ogTitle: string;
  ogDescription: string;
  ogImage?: string;
  /** Parsed JSON-LD. Invalid JSON in the editor is silently dropped. */
  schema?: object | object[];
  /** Raw HTML injected before </head>. */
  headScript?: string;
  /** Raw HTML injected just before </body>. */
  footerScript?: string;
}

/**
 * Apply Webflow-style fallback chain: explicit field → SEO field → defaults.
 *
 * Editors only need to override what's actually different from the page name
 * / description. Mirrors how Webflow's per-page panel cascades fields.
 */
export function resolvePageSettings(
  settings: PageSettings | undefined,
  defaults: PageSettingsDefaults,
): ResolvedPageSettings {
  const s = settings ?? {};
  const title = s.seoTitle ?? defaults.name ?? '';
  const description = s.seoDescription ?? defaults.description ?? '';
  const ogTitle = s.ogTitle ?? title;
  const ogDescription = s.ogDescription ?? description;

  let parsedSchema: object | object[] | undefined;
  if (s.schemaJson && s.schemaJson.trim()) {
    try {
      parsedSchema = JSON.parse(s.schemaJson);
    } catch (err) {
      if (import.meta.env.DEV) {
        console.warn('[page-settings] Invalid JSON in schemaJson — skipping.', err);
      }
    }
  }

  return {
    title,
    description,
    canonical: s.canonical || undefined,
    noindex: s.noIndex === true,
    ogTitle,
    ogDescription,
    ogImage: s.ogImage || undefined,
    schema: parsedSchema,
    headScript: s.headScript || undefined,
    footerScript: s.footerScript || undefined,
  };
}
