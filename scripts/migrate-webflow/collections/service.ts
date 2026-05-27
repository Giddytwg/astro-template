/**
 * Generic Services converter — parameterized by category.
 *
 * Used 4× — once per Webflow service collection. Output goes into the
 * matching subfolder under src/content/services/<category>.
 *
 * Shared schema; field names match across all four Webflow collections.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { iterateItems, normalizeImage, type WebflowItem } from "../webflow.js";
import { registerItem } from "../lookup.js";
import { buildMdx } from "../frontmatter.js";
import { htmlToMdx } from "../markdown.js";
import { downloadAsset } from "../assets.js";
import type { RunOptions, CollectionReport } from "../types.js";

export interface ServiceVariant {
  category: string; // folder name (e.g. "managed-it")
  collectionId: string; // Webflow collection ID
  tinaName: string; // Tina collection name registered in lookup
  label: string; // logging label
}

export const SERVICE_VARIANTS: ServiceVariant[] = [
  {
    category: "managed-it",
    collectionId: "692eb950a6b4b47e11865770",
    tinaName: "serviceManagedIt",
    label: "service-managed-it",
  },
  {
    category: "cybersecurity",
    collectionId: "692eb99bf4f62ea5a926f03c",
    tinaName: "serviceCybersecurity",
    label: "service-cybersecurity",
  },
  {
    category: "it-consulting",
    collectionId: "692eb97f05707649a9f56d3e",
    tinaName: "serviceItConsulting",
    label: "service-it-consulting",
  },
  {
    category: "it-infrastructure-and-cloud",
    collectionId: "692d7cc6e9a9724c42104cfc",
    tinaName: "serviceItInfrastructure",
    label: "service-it-infrastructure-and-cloud",
  },
];

export async function migrateService(
  variant: ServiceVariant,
  opts: RunOptions
): Promise<CollectionReport> {
  console.log(`\n[${variant.label}] fetching items…`);
  const report: CollectionReport = {
    collection: variant.label,
    items: 0,
    errors: [],
    warnings: [],
  };

  let count = 0;
  for await (const item of iterateItems(variant.collectionId)) {
    if (opts.limit && count >= opts.limit) break;
    try {
      const warnings = await convertItem(item, variant, opts);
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
  variant: ServiceVariant,
  opts: RunOptions
): Promise<string[]> {
  const fd = item.fieldData as Record<string, unknown>;
  const slug = (fd.slug as string) ?? slugify((fd.name as string) ?? item.id);
  const status = computeStatus(item);
  const warnings: string[] = [];
  const targetDir = `src/content/services/${variant.category}`;
  const assetCollection = `service/${variant.category}`;

  const featured = normalizeImage(fd["featured-image"]);
  const featuredLocal = featured
    ? await downloadAsset(featured.url, {
        collection: assetCollection,
        slug,
        dryRun: opts.dryRun,
        skipAssets: opts.skipAssets,
      })
    : undefined;

  const bodyHtml = (fd.content as string) ?? "";
  for (const src of extractImageUrls(bodyHtml)) {
    try {
      await downloadAsset(src, {
        collection: assetCollection,
        slug,
        dryRun: opts.dryRun,
        skipAssets: opts.skipAssets,
      });
    } catch (e) {
      warnings.push(`Body image fetch failed (${src}): ${(e as Error).message}`);
    }
  }

  const overview = htmlToMdx(
    (fd["overview-of-content"] as string) ?? "",
    warnings
  );
  const body = htmlToMdx(bodyHtml, warnings);

  const faqs = flattenFaqs(fd);

  const data = {
    title: fd.name as string,
    status,
    cardDescription: fd["short-description-for-cards"] as string | undefined,
    featuredImage: featuredLocal,
    featuredImageAlt: featured?.alt ?? "",
    subheading: fd["sub-heading"] as string | undefined,
    navHeading: fd["nav-heading"] as string | undefined,
    order: parseNumber(fd["project-number"]),
    lead: ((fd["sub-heading"] as string) ?? "").trim(),
    topIntro: ((fd["sub-heading"] as string) ?? "").trim(),
    overview: overview || undefined,
    faqs,
    metaTitle: fd["meta-title"] as string | undefined,
    metaDescription: fd["meta-description"] as string | undefined,
    ctaCopy: fd.cta as string | undefined,
    ctaBody: undefined as string | undefined,
  };

  const path = join(opts.projectRoot, targetDir, `${slug}.mdx`);
  const content = buildMdx(data, body, {
    order: [
      "title",
      "status",
      "lead",
      "cardDescription",
      "featuredImage",
      "featuredImageAlt",
      "subheading",
      "navHeading",
      "order",
      "topIntro",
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
  registerItem(item.id, variant.tinaName, slug);
  console.log(`  ✓ ${data.title}  →  ${targetDir}/${slug}.mdx`);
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
