/**
 * Job Openings converter.
 * Webflow collection ID: 69486d06a96000007b56a0ed
 * Output:                src/content/job-opening/<slug>.mdx
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { iterateItems, normalizeImage, type WebflowItem } from "../webflow.js";
import { registerItem } from "../lookup.js";
import { buildMdx } from "../frontmatter.js";
import { htmlToMdx } from "../markdown.js";
import { downloadAsset } from "../assets.js";
import type { RunOptions, CollectionReport } from "../types.js";

const COLLECTION_ID = "69486d06a96000007b56a0ed";
const TARGET_DIR = "src/content/job-opening";

export async function migrateJobOpenings(
  opts: RunOptions
): Promise<CollectionReport> {
  console.log(`\n[job-opening] fetching items…`);
  const report: CollectionReport = {
    collection: "job-opening",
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

  const icon = normalizeImage(fd["career-icon"]);
  const iconLocal = icon
    ? await downloadAsset(icon.url, {
        collection: "job-opening",
        slug,
        dryRun: opts.dryRun,
        skipAssets: opts.skipAssets,
      })
    : undefined;

  // Three separate rich-text blocks — preserve each so the page template
  // can render them as labeled sections.
  const about = htmlToMdx((fd["career-about"] as string) ?? "", warnings);
  const responsibilities = htmlToMdx((fd["career-responsibilities"] as string) ?? "", warnings);
  const requirements = htmlToMdx((fd["career-requirements"] as string) ?? "", warnings);

  const data = {
    title: (fd["career-title"] as string) ?? (fd.name as string),
    status,
    careerLink: fd["career-link"] as string | undefined,
    icon: iconLocal,
    excerpt: fd["career-excerpt"] as string | undefined,
    applicationEmail: fd["career-job-application-email"] as string | undefined,
    about: about || undefined,
    responsibilities: responsibilities || undefined,
    requirements: requirements || undefined,
  };

  const path = join(opts.projectRoot, TARGET_DIR, `${slug}.mdx`);
  // Compose all three rich-text blocks into the body, with labeled headings.
  const composedBody = [
    about && `## About\n\n${about}`,
    responsibilities && `## Responsibilities\n\n${responsibilities}`,
    requirements && `## Requirements\n\n${requirements}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  const content = buildMdx(data, composedBody);

  if (!opts.dryRun) {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content);
  }
  registerItem(item.id, "jobOpening", slug);
  console.log(`  ✓ ${data.title}  →  ${TARGET_DIR}/${slug}.mdx`);
  return warnings;
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9\-]+/g, "-").replace(/^-+|-+$/g, "").replace(/-+/g, "-");
}

function computeStatus(item: WebflowItem): "published" | "draft" | "archived" {
  if (item.isArchived) return "archived";
  if (item.isDraft) return "draft";
  return "published";
}
