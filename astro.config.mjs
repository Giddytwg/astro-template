// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import tinaDirective from "./astro-tina-directive/register";

import cloudflare from "@astrojs/cloudflare";
import { LEGACY_REDIRECTS } from "./src/data/redirects.ts";
import { classifyHref } from "./src/lib/link-policy.ts";

// ─────────────────────────────────────────────────────────────
// Rehype plugin — applies the site-wide external-link policy
// (see src/lib/link-policy.ts) to every anchor produced by the
// MDX pipeline. Same classification the rich-text walker uses,
// so blog MDX links get identical rel/target treatment as CMS
// JSON rich-text links.
//
// HAST anchor shape:
//   { type: 'element', tagName: 'a',
//     properties: { href: 'https://…', rel?: string[], target?: string },
//     children: [...] }
// ─────────────────────────────────────────────────────────────
function rehypeLinkPolicy() {
  const walk = (node) => {
    if (
      node &&
      node.type === "element" &&
      node.tagName === "a" &&
      node.properties &&
      typeof node.properties.href === "string"
    ) {
      const { href, isExternal, shouldNofollow, openInNewTab } = classifyHref(
        node.properties.href,
      );
      // Strip any recognized sentinel from the rendered href.
      node.properties.href = href || "#";
      if (openInNewTab) {
        // Cross-origin (external) needs noopener/noreferrer to defuse
        // reverse-tabnabbing. Same-origin `#targetblank` doesn't — the
        // opened page already has full same-origin access.
        const relParts = [];
        if (shouldNofollow) relParts.push("nofollow");
        if (isExternal) relParts.push("noopener", "noreferrer");
        if (relParts.length > 0) node.properties.rel = relParts;
        node.properties.target = "_blank";
      } else if (shouldNofollow) {
        node.properties.rel = ["nofollow"];
      }
    }
    if (node && Array.isArray(node.children)) {
      for (const child of node.children) walk(child);
    }
  };
  return (tree) => walk(tree);
}

// ─────────────────────────────────────────────────────────────
// Sitemap overrides — read the manifest produced by
// scripts/generate-sitemap-overrides.mjs (runs at the start of `npm run
// build`). Cold checkouts that haven't run the script yet fall through
// to empty overrides, so the sitemap still generates without errors.
// ─────────────────────────────────────────────────────────────
const SITEMAP_OVERRIDES_PATH = "./src/data/sitemap-overrides.json";
/** @type {{ exclude: string[]; priority: Record<string, number> }} */
let sitemapOverrides = { exclude: [], priority: {} };
try {
  if (existsSync(SITEMAP_OVERRIDES_PATH)) {
    sitemapOverrides = JSON.parse(readFileSync(SITEMAP_OVERRIDES_PATH, "utf8"));
  }
} catch (err) {
  console.warn("[astro.config] Failed to read sitemap overrides:", err);
}
const SITEMAP_EXCLUDE = new Set(sitemapOverrides.exclude);
const SITEMAP_PRIORITY = sitemapOverrides.priority;

/** Normalize a sitemap URL to a comparable pathname (no trailing slash). */
function sitemapPath(fullUrl) {
  try {
    const p = new URL(fullUrl).pathname;
    return p === "/" ? "/" : p.replace(/\/$/, "");
  } catch {
    return fullUrl;
  }
}

// ─────────────────────────────────────────────────────────────
// tinaAdminDevFix
//
// One dev-only Vite middleware that does TWO things:
//
// 1) Redirects `/admin` and `/admin/` to `/admin/index.html`.
//    Astro/Vite doesn't auto-resolve directory indexes for files
//    served out of `public/`, so without this, `/admin` returns 404.
//
// 2) Patches a bug in `@tinacms/cli@2.3.1` (and at least 3.8.x):
//    - Tina's dev server (port 4001) sets its Vite `base` to
//      `/<outputFolder>/` — i.e. `/admin/` for our config.
//    - BUT the admin-stub HTML it writes to `public/admin/index.html`
//      references asset URLs WITHOUT that prefix:
//        http://localhost:4001/src/main.tsx
//        http://localhost:4001/@vite/client
//        http://localhost:4001/@react-refresh
//    - Result: the stub's <script> tags fire `onerror`, the fallback
//      "Failed loading TinaCMS assets" page renders, admin never boots.
//
//    The fix below intercepts requests for `/admin/index.html`, reads
//    the stub from disk, and rewrites those URLs to include the
//    `/admin/` prefix (e.g. `http://localhost:4001/admin/src/main.tsx`).
//    The on-disk file is untouched — Tina regenerates it each `tdev`
//    session, and we re-patch on each request.
//
// In production builds, neither concern exists: `tinacms build`
// outputs a real bundled SPA (no Vite stub), and static hosts
// (Vercel/Netlify/etc.) resolve directory indexes natively.
// ─────────────────────────────────────────────────────────────
function tinaAdminDevFix() {
  return {
    name: "tina-admin-dev-fix",
    apply: "serve",
    configureServer(server) {
      // Registering with `use` here runs BEFORE Vite's internal
      // static-file middleware — important so we get a chance to
      // intercept `/admin/index.html` before Vite serves it raw.
      server.middlewares.use((req, res, next) => {
        const reqPath = (req.url || "").split("?")[0];

        // (1) /admin → /admin/index.html
        if (reqPath === "/admin" || reqPath === "/admin/") {
          res.statusCode = 302;
          res.setHeader("Location", "/admin/index.html");
          res.end();
          return;
        }

        // (2) Serve a patched version of the Tina admin stub HTML.
        if (reqPath === "/admin/index.html") {
          const filePath = resolve("./public/admin/index.html");
          if (existsSync(filePath)) {
            let html = readFileSync(filePath, "utf-8");
            // Add the missing `/admin/` segment to any localhost asset
            // URL that doesn't already have it. Negative lookahead
            // ensures we never double-prefix.
            html = html.replace(
              /(http:\/\/localhost:\d+)\/(?!admin\/)/g,
              "$1/admin/",
            );
            res.statusCode = 200;
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(html);
            return;
          }
        }

        next();
      });
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site:
    process.env.SITE_URL ||
    `https://${process.env.VERCEL_URL || "www.allsafeit.com"}`,
  // Default `output: 'static'` (omitted). With the Cloudflare adapter
  // installed, individual routes can opt INTO on-demand SSR by setting
  // `export const prerender = false` — only `/api/contact.ts` does so.
  // Every other file (~60 pages) is built once at build time and served
  // as a static asset by Cloudflare. The Worker only runs for the form
  // endpoint, so static perf is preserved across the entire site.
  // Legacy URL redirects (271 entries from src/data/redirects.ts) are
  // handled at runtime by src/middleware.ts — NOT compiled into Astro's
  // redirects config. Reason: Astro's redirects compile to Cloudflare's
  // _redirects file, which has a 100-rule cap on Workers Static Assets.
  // The middleware runs in the same Cloudflare Worker, so the perf
  // overhead is identical for the only paths it sees (legacy URL hits +
  // genuine 404s). Static prerendered pages never invoke the Worker —
  // they're served directly from edge cache.
  trailingSlash: "never",
  // Prefetch every visible internal <a> when it enters the viewport.
  // ClientRouter can then swap in ~50 ms instead of paying a full HTML
  // roundtrip on each click — kills the "stuck for a second" feel on
  // in-nav clicks. The browser caches these prefetched responses per its
  // own rules, so the extra bandwidth is bounded (only actually-visible
  // links, only once each).
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
  redirects: {},
  integrations: [
    mdx({
      // Apply the site-wide external-link policy to every MDX anchor —
      // matches the walker in src/lib/rich-text.ts.
      rehypePlugins: [rehypeLinkPolicy],
    }),
    sitemap({
      // CMS-driven exclusions: pages where editor set `noIndex: true` or
      // `sitemapInclude: false` in Tina Page Settings.
      filter: (page) => !SITEMAP_EXCLUDE.has(sitemapPath(page)),
      // Per-page priority overrides from `sitemapPriority`.
      serialize(item) {
        const p = SITEMAP_PRIORITY[sitemapPath(item.url)];
        if (typeof p === "number") item.priority = p;
        return item;
      },
    }),
    react(),
    tinaDirective(),
  ],

  vite: {
    // Force a SINGLE React instance across the CLIENT bundle. Without this,
    // Astro's React renderer and TinaCMS's `useTina` hook can resolve to
    // different copies of React, triggering "Invalid hook call" errors when
    // the bridge hydrates inside the admin iframe.
    //
    // NOTE: the SSR-side "Invalid hook call" warning is handled at the source
    // in src/components/tina/TinaEditableProvider.tsx — the exported component
    // is hookless and never reaches `useTina` during server render. We don't
    // bundle tinacms through SSR (`ssr.noExternal`) because it didn't fix the
    // warning and only adds SSR bundling overhead.
    resolve: {
      dedupe: ["react", "react-dom", "tinacms", "@tinacms/toolkit"],
    },
    plugins: [
      tailwindcss(),
      tinaAdminDevFix(), // ← /admin redirect + Tina stub URL patch (dev only)
    ],
    build: {
      rollupOptions: {
        onwarn(warning, warn) {
          // Suppress noisy TinaCMS generated-file warning during build.
          // Tracking issue: https://github.com/tinacms/tinacms/issues/6386
          if (
            warning.code === "UNUSED_EXTERNAL_IMPORT" &&
            warning.exporter === "tinacms/dist/client"
          ) {
            return;
          }
          warn(warning);
        },
      },
    },
  },

  adapter: cloudflare(),
});
