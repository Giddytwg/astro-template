/**
 * Testimonials converter.
 * Webflow collection ID: 6943db1aa93462f11314f6f0
 * Output:                src/content/testimonial/<slug>.mdx
 *
 * Decision (Phase 1): use the `tetsimonial-new` rich-text field (sic typo,
 * Webflow's name) as the canonical body. The legacy `testimonial` string
 * and `testimonial-long` rich-text fields are dropped during migration.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { iterateItems, normalizeImage, type WebflowItem } from "../webflow.js";
import { registerItem } from "../lookup.js";
import { buildMdx } from "../frontmatter.js";
import { htmlToMdx } from "../markdown.js";
import { downloadAsset } from "../assets.js";
import type { RunOptions, CollectionReport } from "../types.js";

const COLLECTION_ID = "6943db1aa93462f11314f6f0";
const TARGET_DIR = "src/content/testimonial";

export async function migrateTestimonials(
  opts: RunOptions
): Promise<CollectionReport> {
  console.log(`\n[testimonial] fetching items…`);
  const report: CollectionReport = {
    collection: "testimonial",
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

  const photo = normalizeImage(fd.photo);
  const photoLocal = photo
    ? await downloadAsset(photo.url, {
        collection: "testimonial",
        slug,
        dryRun: opts.dryRun,
        skipAssets: opts.skipAssets,
      })
    : undefined;

  // Quote body. The plain-string `testimonial` field is the canonical source
  // — the rich-text `tetsimonial-new` is EMPTY for nearly every item (the
  // original Phase-1 assumption was wrong, which is why bodies migrated blank).
  // Fall back to the rich-text field on the rare item where `testimonial` is
  // blank but `tetsimonial-new` has content.
  const plainQuote = ((fd["testimonial"] as string) ?? "").trim();
  const richQuote = (fd["tetsimonial-new"] as string) ?? "";
  const body = plainQuote ? plainQuote : htmlToMdx(richQuote, warnings);

  const data = {
    title: fd.name as string,
    status,
    subtitle: fd.subtitle as string | undefined,
    photo: photoLocal,
    hide: fd.hide === true,
    showDarkLogo: fd["show-dark-logo"] === true,
    showLightLogo: fd["show-light-logo"] === true,
    order: parseNumber(fd["number-order"]),
    metaTitle: fd["meta-title"] as string | undefined,
    metaDescription: fd["meta-description"] as string | undefined,
  };

  const path = join(opts.projectRoot, TARGET_DIR, `${slug}.mdx`);
  const content = buildMdx(data, body);

  if (!opts.dryRun) {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content);
  }
  registerItem(item.id, "testimonial", slug);
  console.log(`  ✓ ${data.title}  →  ${TARGET_DIR}/${slug}.mdx`);
  return warnings;
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9\-]+/g, "-").replace(/^-+|-+$/g, "").replace(/-+/g, "-");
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
