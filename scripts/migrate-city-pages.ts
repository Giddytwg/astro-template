#!/usr/bin/env tsx
/**
 * One-shot migration: convert hardcoded `SECONDARY_LOCATIONS` data into
 * CMS-editable JSON files under `src/content/pages/`.
 *
 * After this runs, the matching `src/pages/it-services-glendale.astro`
 * (and the other 21 wrappers) become obsolete — `src/pages/[slug].astro`
 * picks up the JSON files automatically.
 *
 * Manual cleanup after running this script:
 *   1. Delete the 22 wrapper `.astro` files (the script lists them).
 *   2. `src/data/secondary-locations.ts` can stay until the next cleanup
 *      pass — nothing references it once the wrappers are gone, but
 *      removing it is a separate concern.
 *
 * Run with:
 *   npx tsx scripts/migrate-city-pages.ts
 */
import { writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { SECONDARY_LOCATIONS } from '../src/data/secondary-locations';

const OUT_DIR = 'src/content/pages';

interface Block {
  _template: string;
  [k: string]: unknown;
}

/** Render `string | string[]` lead/paragraphs as a single double-newline
 *  string — the rich-text renderer treats blank lines as paragraph breaks. */
function joinParas(value: string | string[] | undefined): string | undefined {
  if (!value) return undefined;
  if (typeof value === 'string') return value;
  return value.filter(Boolean).join('\n\n');
}

const created: string[] = [];

for (const loc of SECONDARY_LOCATIONS) {
  const blocks: Block[] = [];

  // 1. heroService
  blocks.push({
    _template: 'heroService',
    heading: loc.heroHeading,
    lead: joinParas(loc.heroLead),
    image: loc.heroImage,
    imageAlt: loc.heroImageAlt,
  });

  // 2. introSplit — problem statement
  blocks.push({
    _template: 'introSplit',
    heading: loc.problemStatementHeading,
    body: loc.problemStatementBody,
    image: loc.problemStatementImage,
    imageAlt: loc.problemStatementImageAlt,
  });

  // 3. valueMetrics
  if (loc.hasValueMetrics && loc.valueMetrics?.length) {
    blocks.push({
      _template: 'valueMetrics',
      heading: loc.valueMetricsHeading,
      metrics: loc.valueMetrics.map((m) => ({
        label: m.label,
        body: m.body,
        // City data exposes neither icon nor iconClass per metric — the
        // ValueMetrics component falls back gracefully when icon is absent.
      })),
    });
  }

  // 4. problemsGrid
  if (loc.hasProblems && loc.problemsGridProblems?.length) {
    blocks.push({
      _template: 'problemsGrid',
      heading: loc.problemsGridHeading || `Problems We Solve for Businesses in ${loc.cityName}`,
      intro: loc.problemsGridIntro,
      problems: loc.problemsGridProblems.map((p) => ({
        title: p.title,
        body: p.body,
        // No per-problem icon in source data.
      })),
    });
  }

  // 5. serviceCardGrid — heading override only (cards stay default)
  blocks.push(
    loc.servicesOverviewHeading
      ? { _template: 'serviceCardGrid', heading: loc.servicesOverviewHeading }
      : { _template: 'serviceCardGrid' },
  );

  // 6. numberedListSplit — "Industries we serve"
  if (loc.hasIndustries && loc.industries?.length) {
    blocks.push({
      _template: 'numberedListSplit',
      heading: loc.industriesHeading,
      intro: loc.industriesIntro,
      items: loc.industries.map((it) => ({ term: it.term, body: it.body })),
      image: loc.industriesImage,
      imageAlt: loc.industriesImageAlt,
    });
  }

  // 7. whyChooseAccordion — image on the LEFT for these city pages
  if (loc.hasWhyChoose && loc.whyChooseItems?.length) {
    blocks.push({
      _template: 'whyChooseAccordion',
      heading: loc.whyChooseHeading,
      intro: loc.whyChooseIntro,
      items: loc.whyChooseItems.map((it) => ({ label: it.label, body: it.body })),
      image: loc.whyChooseImage,
      imageAlt: loc.whyChooseImageAlt,
      imageLeft: true,
    });
  }

  // 8. serviceAreas — uses sidebar image variant for these pages
  if (loc.hasServiceAreas) {
    blocks.push({
      _template: 'serviceAreas',
      heading: loc.serviceAreasHeading,
      // serviceAreas component reads `addressLine` as the body when there's
      // no map URL — pass the body there. Keep the image too.
      addressLine: loc.serviceAreasBody,
      image: loc.serviceAreasImage,
      imageAlt: loc.serviceAreasImageAlt,
      bg: 'plain',
    });
  }

  // 9. accreditations
  blocks.push({
    _template: 'accreditations',
    heading: loc.accreditationsHeading,
    body: loc.accreditationsBody,
  });

  // 10. awardsBanner
  blocks.push({
    _template: 'awardsBanner',
    heading: loc.awardsHeading,
    body: loc.awardsBody,
    image: loc.awardsImage,
    imageAlt: loc.awardsImageAlt,
  });

  // 11. testimonials
  blocks.push({
    _template: 'testimonials',
    heading: 'Reviews from our customers',
  });

  // 12. faqSection
  if (loc.faqs?.length) {
    blocks.push({
      _template: 'faqSection',
      heading: loc.faqHeading,
      faqs: loc.faqs.map((f) => ({ q: f.q, a: f.a })),
    });
  }

  // 13. contactSection
  blocks.push({ _template: 'contactSection' });

  const page = {
    name: loc.cityName,
    title: loc.title,
    description: loc.description,
    canonical: loc.canonical,
    blocks,
    pageSettings: {
      canonical: loc.canonical,
      schemaJson: JSON.stringify(loc.schema),
    },
  };

  const outPath = `${OUT_DIR}/${loc.slug}.json`;
  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, JSON.stringify(page, null, 2) + '\n', 'utf8');
  created.push(outPath);
}

console.log(`✓ Wrote ${created.length} CMS page files to ${OUT_DIR}/`);
for (const p of created) console.log(`  ${p}`);

console.log('\nNow delete the matching wrapper .astro files:');
for (const loc of SECONDARY_LOCATIONS) {
  console.log(`  rm src/pages/${loc.slug}.astro`);
}
