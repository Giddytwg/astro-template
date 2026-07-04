/**
 * Schema.org JSON-LD emission planner.
 *
 * Given a request pathname and an optional CMS-provided JSON-LD override
 * string, return an array of ScriptBlocks — each becomes its own
 * `<script type="application/ld+json">` tag in the rendered HTML.
 *
 * Emission layout matches Webflow's live production:
 *   1. Per-URL page-specific schemas (BreadcrumbList, Service, FAQPage,
 *      WebPage, etc.) — one <script> per schema, in Webflow order.
 *   2. Dynamic-route extras (BlogPosting, per-item Service, etc.) — one
 *      <script> per schema, for routes not present in the static Webflow
 *      export.
 *   3. CMS override entries that didn't match a baseline — appended as
 *      individual <script>s between extras and sitewide.
 *   4. Sitewide graph nodes (Organization + WebSite) — one <script> with
 *      `@graph` wrapper, matching Webflow's site-code injection.
 *
 * Override semantics:
 *   - Editor pastes into Tina's schemaJson field. Accepted formats:
 *       * raw JSON object
 *       * raw JSON array
 *       * `{@graph: [...]}` wrapper
 *       * one or more `<script type="application/ld+json">...</script>`
 *         blocks (copy-pasted from Webflow verbatim)
 *   - Each parsed override entry is matched against baseline entries by:
 *       1. `@id` (exact match, strongest signal)
 *       2. `@type` (first match wins, in per-URL → extras → sitewide order)
 *   - Matched overrides REPLACE the baseline in place, preserving
 *     emission container (individual script vs sitewide @graph).
 *   - Unmatched overrides are APPENDED as individual scripts before the
 *     sitewide @graph.
 *
 * Noindex has NO effect on schema output — matches Webflow live.
 */
import {
  SITEWIDE_GRAPH_NODES,
  PER_URL_SCHEMAS,
  normalisePath,
  type JsonLd,
} from '../data/webflow-schemas';

export interface ScriptBlock {
  /** Object to be passed to JSON.stringify for the <script> body. */
  content: JsonLd;
}

const CONTEXT = 'https://schema.org';

function isJsonLd(v: unknown): v is JsonLd {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

/**
 * Parse a CMS override string into a flat list of top-level JSON-LD nodes.
 *
 * Accepts:
 *   - one or more `<script type="application/ld+json">...</script>` blocks
 *     (Webflow copy-paste). Wrappers are stripped, each block parsed
 *     independently.
 *   - a single JSON-LD object
 *   - an array of JSON-LD objects
 *   - a `{@graph: [...]}` wrapper (unwrapped)
 *
 * Invalid JSON is silently skipped (with a dev-only warning) so a bad
 * paste never breaks a build.
 */
export function parseCmsOverride(raw: string | undefined): JsonLd[] {
  if (!raw || !raw.trim()) return [];

  // Extract every <script type="application/ld+json">...</script> block.
  // If none found, treat the whole input as a single JSON block.
  const blocks: string[] = [];
  const scriptRe = /<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi;
  let m: RegExpExecArray | null;
  while ((m = scriptRe.exec(raw)) !== null) {
    blocks.push(m[1].trim());
  }
  if (blocks.length === 0) blocks.push(raw.trim());

  const out: JsonLd[] = [];
  for (const block of blocks) {
    if (!block) continue;
    let parsed: unknown;
    try {
      parsed = JSON.parse(block);
    } catch (err) {
      if (import.meta.env.DEV) {
        console.warn('[schema-graph] skipping invalid JSON block:', err);
      }
      continue;
    }
    if (Array.isArray(parsed)) {
      for (const e of parsed) if (isJsonLd(e)) out.push(e);
    } else if (isJsonLd(parsed)) {
      const g = (parsed as Record<string, unknown>)['@graph'];
      if (Array.isArray(g)) {
        for (const node of g) if (isJsonLd(node)) out.push(node);
      } else {
        out.push(parsed);
      }
    }
  }
  return out;
}

/**
 * Try to replace an entry in `container` with `override`, matching first
 * by `@id` (strongest), then by `@type`. Returns true if a slot was found
 * and replaced.
 */
function tryReplaceIn(container: JsonLd[], override: JsonLd): boolean {
  const id = typeof override['@id'] === 'string' ? override['@id'] : undefined;
  const type = override['@type'];
  if (id) {
    const idx = container.findIndex((e) => e['@id'] === id);
    if (idx !== -1) { container[idx] = override; return true; }
  }
  if (type !== undefined) {
    const idx = container.findIndex((e) => e['@type'] === type);
    if (idx !== -1) { container[idx] = override; return true; }
  }
  return false;
}

function withContext(node: JsonLd): JsonLd {
  return '@context' in node ? node : { '@context': CONTEXT, ...node };
}

/**
 * Plan the JSON-LD emission for a given pathname.
 *
 * @param pathname      Request pathname (with or without trailing slash).
 * @param cmsJson       Raw string from Tina's schemaJson field.
 * @param extraSchemas  Dynamic-route schemas built by the page itself
 *                      (BlogPosting, per-item Service, etc.).
 * @returns             An array of ScriptBlocks. Each entry becomes its
 *                      own `<script type="application/ld+json">` tag.
 */
export function buildSchemaScripts(
  pathname: string,
  cmsJson?: string,
  extraSchemas: readonly JsonLd[] = [],
): ScriptBlock[] {
  const key = normalisePath(pathname);

  // Deep-copy the three baseline containers so overrides don't mutate
  // the imported constants (which are shared across requests in SSR).
  const perUrl = (PER_URL_SCHEMAS[key] ?? []).map((s) => ({ ...s }));
  const extras = extraSchemas.map((s) => ({ ...s }));
  const sitewide = SITEWIDE_GRAPH_NODES.map((s) => ({ ...s }));

  const overrides = parseCmsOverride(cmsJson);
  const appended: JsonLd[] = [];

  // Each override tries to replace in per-URL first, then extras, then
  // sitewide. First matching container wins so a `BreadcrumbList` override
  // hits the per-URL breadcrumb, not the (nonexistent) sitewide one.
  for (const ov of overrides) {
    if (
      !tryReplaceIn(perUrl, ov) &&
      !tryReplaceIn(extras, ov) &&
      !tryReplaceIn(sitewide, ov)
    ) {
      appended.push(ov);
    }
  }

  // Emission composition — mirrors Webflow live:
  //   individual scripts for per-URL + extras + appended (in that order)
  //   ONE @graph script for sitewide constants
  const blocks: ScriptBlock[] = [];
  for (const s of perUrl) blocks.push({ content: withContext(s) });
  for (const s of extras) blocks.push({ content: withContext(s) });
  for (const s of appended) blocks.push({ content: withContext(s) });
  if (sitewide.length > 0) {
    blocks.push({ content: { '@context': CONTEXT, '@graph': sitewide } });
  }
  return blocks;
}
