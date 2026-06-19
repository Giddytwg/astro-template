#!/usr/bin/env node
/**
 * Build-time scan of every page-level CMS entry → sitemap overrides JSON.
 *
 * Walks each content collection that maps to a public URL, parses each
 * entry's `pageSettings`, and writes a tiny manifest:
 *   { exclude: ["/url1", …], priority: { "/url2": 0.8, … } }
 *
 * The Astro sitemap integration (configured in astro.config.mjs) reads
 * this manifest synchronously at build time. Entries with
 *   - noIndex === true        → excluded from sitemap.xml
 *   - sitemapInclude === false → excluded from sitemap.xml
 *   - sitemapPriority set      → that priority is applied
 *
 * Manifest path: src/data/sitemap-overrides.json (gitignored).
 *
 * Run automatically by `npm run build` before `astro build`. Cold checkouts
 * that run `astro build` directly will just have an empty manifest until
 * this script runs — the sitemap integration handles a missing file
 * gracefully (no overrides applied).
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { glob } from 'node:fs/promises';
import { dirname } from 'node:path';
import yaml from 'js-yaml';

const COLLECTIONS = [
  {
    // Recursive — page JSON files may live in subfolders (e.g. `services/`)
    // for editor organization. URLs are flat: the basename is the slug.
    dir: 'src/content/pages',
    pattern: '**/*.json',
    urlFor: (slug) => {
      const base = slug.split(/[\\/]/).pop();
      return base === 'home' ? '/' : `/${base}`;
    },
  },
  {
    dir: 'src/content/blog',
    pattern: '*.mdx',
    urlFor: (slug) => `/blog/${slug}`,
  },
  {
    dir: 'src/content/blog-category',
    pattern: '*.json',
    urlFor: (slug) => `/blog-categories/${slug}`,
  },
  {
    dir: 'src/content/author',
    pattern: '*.md',
    urlFor: (slug) => `/author/${slug}`,
  },
  {
    dir: 'src/content/industries',
    pattern: '*.mdx',
    urlFor: (slug) => `/industries/${slug}`,
  },
  {
    // Service entries are under category subdirs (e.g. cybersecurity/it-support.mdx)
    // and the URL preserves that path: /services/<category>/<slug>.
    dir: 'src/content/services',
    pattern: '**/*.mdx',
    urlFor: (slugWithSubdir) => `/services/${slugWithSubdir.replace(/\\/g, '/')}`,
  },
];

const OUT_PATH = 'src/data/sitemap-overrides.json';

const exclude = [];
const priority = {};

async function readPageSettings(filePath) {
  const raw = await readFile(filePath, 'utf8');
  if (filePath.endsWith('.json')) {
    try {
      const data = JSON.parse(raw);
      return data?.pageSettings ?? null;
    } catch {
      return null;
    }
  }
  const fm = raw.match(/^---\s*\n([\s\S]*?)\n---/);
  if (!fm) return null;
  try {
    const data = yaml.load(fm[1]);
    return data?.pageSettings ?? null;
  } catch {
    return null;
  }
}

for (const col of COLLECTIONS) {
  for await (const rel of glob(col.pattern, { cwd: col.dir })) {
    const filePath = `${col.dir}/${rel}`;
    const slug = rel.replace(/\.(json|mdx|md)$/, '');
    const url = col.urlFor(slug);

    const settings = await readPageSettings(filePath);
    if (!settings) continue;

    if (settings.noIndex === true || settings.sitemapInclude === false) {
      exclude.push(url);
    }
    if (typeof settings.sitemapPriority === 'number') {
      priority[url] = settings.sitemapPriority;
    }
  }
}

await mkdir(dirname(OUT_PATH), { recursive: true });
await writeFile(OUT_PATH, JSON.stringify({ exclude, priority }, null, 2) + '\n', 'utf8');

console.log(`✓ sitemap overrides written to ${OUT_PATH}`);
console.log(`  excluded URLs:        ${exclude.length}`);
console.log(`  priority overrides:   ${Object.keys(priority).length}`);
