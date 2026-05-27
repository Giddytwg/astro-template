/**
 * Industries converter.
 * Webflow collection ID: 6933dd51a3a037ea210302ba
 * Output:                src/content/industries/<slug>.mdx
 *
 * Key transformation: flat faq1..faq5 + answer1..answer5 → faqs: [{q,a}, ...]
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { iterateItems, normalizeImage, type WebflowItem } from "../webflow.js";
import { registerItem } from "../lookup.js";
import { buildMdx } from "../frontmatter.js";
import { htmlToMdx } from "../markdown.js";
import { downloadAsset } from "../assets.js";
import type { RunOptions, CollectionReport } from "../types.js";

const COLLECTION_ID = "6933dd51a3a037ea210302ba";
const TARGET_DIR = "src/content/industries";

export async function migrateIndustries(
  opts: RunOptions
): Promise<CollectionReport> {
  console.log(`\n[industry] fetching items…`);
  const report: CollectionReport = {
    collection: "industry",
    items: 0,
    errors: [],
    warnings: [],
  };

  let count = 0;
  for await (const item of iterateItems(COLLECTION_ID)) {
    if (opts.limit && count >= opts.limit) break;
    try {
      const warnings = await convertItem(item, opts);
      report.warnings.push(...warnings);
      count++;
    } catch (err) {
      report.errors.push(`${item.id}: ${(err as Error).message}`);
      console.error(`  ✗ ${item.id}: ${(err as Error).message}`);
    }
  }
  report.items = count;
  console.log(`  ${count} item${count === 1 ? "" : "s"} migrated`);
  return report;
}

async function convertItem(
  item: WebflowItem,
  opts: RunOptions
): Promise<string[]> {
  const fd = item.fieldData as Record<string, unknown>;
  const slug = (fd.slug as string) ?? slugify((fd.name as string) ?? item.id);
  const status = computeStatus(item);
  const warnings: string[] = [];

  // ── Images
  const featured = normalizeImage(fd["featured-image"]);
  const iconBlue = normalizeImage(fd["blue-icon-2"]);
  const iconWhite = normalizeImage(fd["white-icon-2"]);
  const featuredLocal = featured
    ? await downloadAsset(featured.url, {
        collection: "industry",
        slug,
        dryRun: opts.dryRun,
        skipAssets: opts.skipAssets,
      })
    : undefined;
  const iconBlueLocal = iconBlue
    ? await downloadAsset(iconBlue.url, {
        collection: "industry",
        slug,
        dryRun: opts.dryRun,
        skipAssets: opts.skipAssets,
      })
    : undefined;
  const iconWhiteLocal = iconWhite
    ? await downloadAsset(iconWhite.url, {
        collection: "industry",
        slug,
        dryRun: opts.dryRun,
        skipAssets: opts.skipAssets,
      })
    : undefined;

  // ── Body images
  const bodyHtml = (fd.content as string) ?? "";
  for (const src of extractImageUrls(bodyHtml)) {
    try {
      await downloadAsset(src, {
        collection: "industry",
        slug,
        dryRun: opts.dryRun,
        skipAssets: opts.skipAssets,
      });
    } catch (e) {
      warnings.push(`Body image fetch failed (${src}): ${(e as Error).message}`);
    }
  }

  // ── Rich text: overview + content
  const overview = htmlToMdx(
    (fd["overview-of-content"] as string) ?? "",
    warnings
  );
  const body = htmlToMdx(bodyHtml, warnings);

  // ── FAQ flatten: faq1..faq5 / answer1..answer5
  const faqs = flattenFaqs(fd);

  const data = {
    title: fd.name as string,
    status,
    lead: ((fd["sub-heading"] as string) ?? "").trim(),
    cardDescription: fd["short-description-for-cards"] as string | undefined,
    subheading: fd["sub-heading"] as string | undefined,
    navHeading: fd["nav-heading"] as string | undefined,
    order: parseNumber(fd["project-number"]),
    featuredImage: featuredLocal,
    featuredImageAlt: featured?.alt ?? "",
    iconBlue: iconBlueLocal,
    iconWhite: iconWhiteLocal,
    overview: overview || undefined,
    faqs: faqs.length ? faqs : undefined,
    metaTitle: fd["meta-title"] as string | undefined,
    metaDescription: fd["meta-description"] as string | undefined,
    ctaCopy: fd.cta as string | undefined,
    ctaBody: undefined as string | undefined,
  };

  const path = join(opts.projectRoot, TARGET_DIR, `${slug}.mdx`);
  const content = buildMdx(data, body, {
    order: [
      "title",
      "status",
      "lead",
      "cardDescription",
      "subheading",
      "navHeading",
      "order",
      "featuredImage",
      "featuredImageAlt",
      "iconBlue",
      "iconWhite",
      "overview",
      "faqs",
      "metaTitle",
      "metaDescription",
      "ctaCopy",
      "ctaBody",
    ],
  });

  if (!opts.dryRun) {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content);
  }
  registerItem(item.id, "industry", slug);
  console.log(`  ✓ ${data.title}  →  ${TARGET_DIR}/${slug}.mdx`);
  return warnings;
}

function flattenFaqs(
  fd: Record<string, unknown>
): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = [];
  for (let i = 1; i <= 5; i++) {
    const q = (fd[`faq${i}`] as string | undefined)?.trim();
    const a = (fd[`answer${i}`] as string | undefined)?.trim();
    if (q && a) out.push({ q, a });
  }
  return out;
}

function extractImageUrls(html: string): string[] {
  const out: string[] = [];
  const re = /<img[^>]+src=["']([^"']+)["']/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) out.push(m[1]);
  return out;
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");
}

function parseNumber(v: unknown): number | undefined {
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
}

function computeStatus(item: WebflowItem): "published" | "draft" | "archived" {
  if (item.isArchived) return "archived";
  if (item.isDraft) return "draft";
  return "published";
}
