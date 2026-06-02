import { defineMiddleware } from 'astro:middleware';
import { LEGACY_REDIRECTS } from './data/redirects';

/**
 * Legacy URL redirects — hostname-independent.
 *
 * Runs in the Cloudflare Worker for any request that doesn't match a static
 * asset in dist/. Works identically on the workers.dev staging URL, on the
 * production allsafeit.com domain, and on any preview URL — because it's
 * pure code, not zone-scoped Cloudflare config.
 *
 * Why not Astro's `redirects` config or public/_redirects?
 *   Both compile to Cloudflare's _redirects file, which has a 100-rule cap
 *   on Workers Static Assets. Our 271 legacy URLs trip the cap.
 *
 * Why not Cloudflare Bulk Redirects?
 *   Bulk Redirects are zone-scoped — they require a hostname (e.g.
 *   allsafeit.com) attached to a Cloudflare account. The workers.dev
 *   subdomain isn't a zone, so Bulk Redirects can't apply there.
 *
 * Performance: middleware only runs for paths Cloudflare DIDN'T find as
 * a static file. Every prerendered page (~290 of them) is served directly
 * from edge cache without ever invoking the Worker. So this only adds
 * latency to legacy URL hits and genuine 404s — both rare.
 */

// Webflow's 4 service categories sat at the bare path (e.g.
// /cybersecurity/managed-firewall). The Astro site nests them under
// /services/. These prefix maps turn any unhandled /<category>/<rest>
// into /services/<category>/<rest>.
const SERVICE_WILDCARDS: ReadonlyArray<readonly [string, string]> = [
  ['/managed-it/', '/services/managed-it/'],
  ['/cybersecurity/', '/services/cybersecurity/'],
  ['/it-consulting/', '/services/it-consulting/'],
  ['/it-infrastructure-and-cloud/', '/services/it-infrastructure-and-cloud/'],
] as const;

export const onRequest = defineMiddleware(async (ctx, next) => {
  const { pathname, search } = ctx.url;

  // ── 1. Exact-match legacy redirects ─────────────────────────────────
  // Try `pathname + search` first so query-string-specific entries (e.g.
  // /?oxy_user_library=service-banner) match before the bare pathname.
  const exact =
    LEGACY_REDIRECTS[pathname + search] ?? LEGACY_REDIRECTS[pathname];
  if (exact) {
    const target = exact.startsWith('http')
      ? exact
      : new URL(exact, ctx.url.origin).href;
    return ctx.redirect(target, 301);
  }

  // ── 2. Service-category prefix wildcards ────────────────────────────
  for (const [from, to] of SERVICE_WILDCARDS) {
    if (pathname.startsWith(from)) {
      const rest = pathname.slice(from.length);
      const dest = new URL(to + rest + search, ctx.url.origin).href;
      return ctx.redirect(dest, 301);
    }
  }

  // ── 3. No redirect — pass through to Astro's router. ────────────────
  // If no route matches, Astro returns 404 (the static 404 page).
  return next();
});
