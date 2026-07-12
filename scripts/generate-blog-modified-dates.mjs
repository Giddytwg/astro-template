#!/usr/bin/env node
/**
 * Build-time: real `dateModified` per blog post, from git history.
 *
 * Writes { "<slug>": "<committer-date ISO>", … } for every
 * src/content/blog/*.mdx to src/data/blog-modified-dates.json.
 * blog/[slug].astro reads it (in getStaticPaths) and uses the value as the
 * BlogPosting `dateModified`, clamped to >= datePublished. A missing file
 * or missing entry → that post falls back to datePublished.
 *
 * Gitignored + regenerated on every build (mirrors generate-sitemap-overrides).
 *
 * Single pass: `git log --name-only` is reverse-chronological, so the first
 * time we see a file it's that file's most-recent commit — one git process
 * walks the whole history instead of spawning git per file.
 *
 * Shallow-clone guard: a depth-1 clone (some CI setups) sees only one commit,
 * so history is incomplete and any dates we derive would be wrong/misleading
 * to search engines. If the repo is shallow, emit an empty manifest and let
 * every post fall back to datePublished.
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import path from 'node:path';

const BLOG_DIR = path.join('src', 'content', 'blog');
const OUT = path.join('src', 'data', 'blog-modified-dates.json');

const git = (args) => {
  try {
    return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim();
  } catch {
    return '';
  }
};

const map = {};

if (git(['rev-parse', '--is-shallow-repository']) === 'true') {
  console.warn('[blog-modified-dates] shallow clone — empty manifest (posts use datePublished)');
} else {
  const log = git(['log', '--format=commit %cI', '--name-only', '--', BLOG_DIR]);
  let currentDate = '';
  for (const line of log.split('\n')) {
    const c = line.match(/^commit (\S+)$/);
    if (c) {
      currentDate = c[1];
      continue;
    }
    const m = line.match(/^src\/content\/blog\/(.+)\.mdx$/);
    if (m && currentDate && !(m[1] in map)) {
      map[m[1]] = currentDate; // first sighting = most-recent commit for this file
    }
  }
}

writeFileSync(OUT, JSON.stringify(map, null, 2) + '\n');
console.log(`[blog-modified-dates] wrote ${Object.keys(map).length} dates → ${OUT}`);
