/**
 * TinaEditableProvider — visual-editing bridge for any Tina collection.
 *
 * Calling `useTina` registers the page's data with Tina's admin iframe
 * so the sidebar form populates with this item's editable fields. Used
 * by every detail-page template (blog, industry, services, author,
 * blog-categories). Renders nothing visible.
 *
 * Hydrated via `client:tina`, which only hydrates inside iframes (admin
 * context). On the public site, this component never executes — zero
 * payload cost for visitors.
 *
 * ─────────────────────────────────────────────────────────────────────
 * Why the two-component split (outer guard + inner bridge):
 *
 *   `client:tina` controls *hydration*, but Astro still renders every
 *   client component SERVER-SIDE to emit its static HTML. During that
 *   SSR pass `useTina` would run on the server — and Astro's React
 *   renderer + `tinacms/dist/react` resolve React across an ESM/CJS
 *   boundary, so the hook can land in a different React instance than
 *   the one that owns the dispatcher. That mismatch is what produced the
 *   "Invalid hook call" warning on every page render.
 *
 *   The exported component below contains NO hooks, so its early returns
 *   are rules-of-hooks-safe. It bails out during SSR (`window` undefined)
 *   and on the public site (top-level window, i.e. not the admin iframe),
 *   so `useTina` is reached ONLY client-side inside the Tina admin frame
 *   — exactly where a consistent React instance is guaranteed.
 *
 * Why one generic component for all collections:
 *   The bridge logic is identical regardless of collection. The actual
 *   shape of `data` differs but `useTina` accepts it generically. Editing
 *   logic lives in Tina admin; this just registers the data.
 */
import { useTina } from "tinacms/dist/react";

interface TinaProps {
  data: Record<string, unknown>;
  query: string;
  variables: Record<string, unknown>;
}

/**
 * Inner bridge — the ONLY place `useTina` is called. Mounted exclusively
 * client-side inside the Tina admin iframe (see the guard below), so the
 * hook always runs against Tina's own React instance.
 */
function TinaBridge(props: TinaProps) {
  useTina(props);
  return null;
}

export default function TinaEditableProvider(props: TinaProps) {
  // SSR: no DOM. Returning before any hook keeps the server render
  // hookless → eliminates the "Invalid hook call" warning at its source.
  if (typeof window === "undefined") return null;

  // Public site: component is rendered at the top of the window (no
  // iframe parent). Tina editing only happens inside the admin iframe,
  // so there's nothing to register here.
  if (window.self === window.top) return null;

  // Admin iframe only → safe to run the hook.
  return <TinaBridge {...props} />;
}
