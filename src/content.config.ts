import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * ─────────────────────────────────────────────────────────────────────
 * Astro content collection schemas — strict Webflow-slug naming
 * ─────────────────────────────────────────────────────────────────────
 *
 * Every field name in this file is the camelCase form of its Webflow
 * collection-field slug (confirmed live via MCP `get_collection_details`).
 *
 * No invented fields. No suffixes. Three documented derivations:
 *   • `status`       — derived from Webflow's system `isDraft` /
 *                      `isArchived` flags. Same on every collection.
 *   • `*ImageAlt`    — extracted from Webflow Image.alt sub-property at
 *                      migration time (Webflow's Image type embeds alt).
 *   • `faqs`         — Webflow exposes 10 flat fields (faq1..faq5 +
 *                      answer1..answer5). The ETL collapses them into a
 *                      structured array `[{q, a}, ...]` for editor sanity.
 *   • `metrics`      — Same pattern as faqs: Webflow's metric-1-number /
 *                      metric-1-explainer-text / metric-2-… collapse to
 *                      `metrics: [{value, explainer}, ...]`.
 *
 * Service collections (4) all share the managed-it superset by design:
 * managed-it is the most complete Webflow collection (14 fields), and we
 * keep editorial parity across categories. cybersecurity / it-consulting /
 * it-infrastructure-and-cloud items will have empty `cta` and/or
 * `linkDescriptionText` values where Webflow doesn't carry them.
 */

const statusSchema = z
  .enum(['published', 'draft', 'archived'])
  .default('published');

const faqsSchema = z
  .array(z.object({ q: z.string(), a: z.string() }))
  .optional();

/**
 * Tina rich-text content. The field type accepts either:
 *   - a string (legacy, pre-rich-text migration) — rendered as markdown
 *   - an object (TinaMarkdown JSON tree) — rendered via richTextToHtml()
 * src/lib/rich-text.ts handles both shapes transparently.
 */
const richTextField = z.union([z.string(), z.record(z.string(), z.any())]);

/**
 * Page Settings — shared schema mirroring Webflow's per-page settings panel.
 * Spread `pageSettings: pageSettingsSchema.optional()` into any collection
 * whose entries map to a public URL. See tina/collections/shared/page-settings.ts
 * for the matching Tina field group, and src/lib/page-settings.ts for the
 * runtime resolver that applies fallbacks.
 */
export const pageSettingsSchema = z.object({
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  canonical: z.string().optional(),
  noIndex: z.boolean().optional(),
  sitemapInclude: z.boolean().optional(),
  sitemapPriority: z.number().min(0).max(1).optional(),
  ogTitle: z.string().optional(),
  ogDescription: z.string().optional(),
  ogImage: z.string().optional(),
  schemaJson: z.string().optional(),
  headScript: z.string().optional(),
  footerScript: z.string().optional(),
});

export type PageSettings = z.infer<typeof pageSettingsSchema>;

// ────────────────────────────────────────────────────────────────────────
// Services (× 4 — managed-it superset)
// ────────────────────────────────────────────────────────────────────────
const services = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/services' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    shortDescriptionForCards: z.string().optional(),
    featuredImage: z.string(),
    featuredImageAlt: z.string().optional(),
    subHeading: richTextField.optional(),
    /** RichText — pre-rendered HTML string (Tina MDX serialization). */
    overviewOfContent: richTextField.optional(),
    faqs: faqsSchema,
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    navHeading: z.string().optional(),
    projectNumber: z.number().optional(),
    cta: z.string().optional(),
    linkDescriptionText: z.string().optional(),
    pageSettings: pageSettingsSchema.optional(),
  }),
});

// ────────────────────────────────────────────────────────────────────────
// Industries
// ────────────────────────────────────────────────────────────────────────
const industries = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/industries' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    shortDescriptionForCards: z.string().optional(),
    featuredImage: z.string(),
    featuredImageAlt: z.string().optional(),
    subHeading: richTextField.optional(),
    overviewOfContent: richTextField.optional(),
    faqs: faqsSchema,
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    navHeading: z.string().optional(),
    projectNumber: z.number().optional(),
    cta: z.string().optional(),
    blueIcon2: z.string().optional(),
    whiteIcon2: z.string().optional(),
    homepageShortDesc: z.string().optional(),
    orangeCounty: z.string().optional(),
    pasadena: z.string().optional(),
    buttonLabelText: z.string().optional(),
    pageSettings: pageSettingsSchema.optional(),
  }),
});

// ────────────────────────────────────────────────────────────────────────
// Blog Posts
// ────────────────────────────────────────────────────────────────────────
const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    mainImage: z.string().optional(),
    mainImageAlt: z.string().optional(),
    thumbnailImage: z.string().optional(),
    introductionParagraph: richTextField.optional(),
    /** Reference: slug of an entry in `blogCategory`. */
    category: z.string().optional(),
    /** Reference: slug of an entry in `author`. */
    author: z.string().optional(),
    firstPublishedDate: z.coerce.date(),
    postFeatured: z.boolean().optional().default(false),
    metaTitleForBlogs: z.string().optional(),
    metaDescriptionForBlogs: z.string().optional(),
    faqSchemaJson: z.string().optional(),
    pageSettings: pageSettingsSchema.optional(),
  }),
});

// ────────────────────────────────────────────────────────────────────────
// Blog Categories
// ────────────────────────────────────────────────────────────────────────
const blogCategory = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/blog-category' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    pageSettings: pageSettingsSchema.optional(),
  }),
});

// ────────────────────────────────────────────────────────────────────────
// Authors
// ────────────────────────────────────────────────────────────────────────
const author = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/author' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    position: z.string().optional(),
    picture: z.string().optional(),
    numberOrder: z.number().optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    pageSettings: pageSettingsSchema.optional(),
  }),
});

// ────────────────────────────────────────────────────────────────────────
// Customers / Case Studies
// ────────────────────────────────────────────────────────────────────────
const customer = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/customer' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    mainImage: z.string().optional(),
    secondaryImage: z.string().optional(),
    customerLogo: z.string().optional(),
    customerAvatar: z.string().optional(),
    caseStudyTitle: z.string().optional(),
    summaryText: z.string().optional(),
    location: z.string().optional(),
    industry: z.string().optional(),
    servicesUsed: z.string().optional(),
    introductionParagraph: z.string().optional(),
    quoteFromCustomer: z.string().optional(),
    quoteAuthor: z.string().optional(),
    quoteAuthorPosition: z.string().optional(),
    metrics: z
      .array(z.object({ value: z.string(), explainer: z.string().optional() }))
      .optional(),
    orderNumber: z.number().optional(),
  }),
});

// ────────────────────────────────────────────────────────────────────────
// Testimonials
// ────────────────────────────────────────────────────────────────────────
const testimonial = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/testimonial' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    subtitle: z.string().optional(),
    photo: z.string().optional(),
    /** Webflow `tetsimonial-new` — typo preserved verbatim. */
    tetsimonialNew: richTextField.optional(),
    /** Webflow `testimonial-long` — long-form variant. */
    testimonialLong: richTextField.optional(),
    hide: z.boolean().optional().default(false),
    showDarkLogo: z.boolean().optional().default(false),
    showLightLogo: z.boolean().optional().default(false),
    longText: z.boolean().optional().default(false),
    numberOrder: z.number().optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

// ────────────────────────────────────────────────────────────────────────
// Team Members
// ────────────────────────────────────────────────────────────────────────
const teamMember = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/team-member' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    image: z.string().optional(),
    position: z.string().optional(),
    facebook: z.string().optional(),
    twitter: z.string().optional(),
    linkedin: z.string().optional(),
    orderList: z.number().optional(),
  }),
});

// ────────────────────────────────────────────────────────────────────────
// Job Openings
// ────────────────────────────────────────────────────────────────────────
const jobOpening = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/job-opening' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    careerTitle: z.string().optional(),
    careerLink: z.string().optional(),
    careerIcon: z.string().optional(),
    careerExcerpt: z.string().optional(),
    careerJobApplicationEmail: z.string().optional(),
    careerAbout: z.string().optional(),
    careerResponsibilities: z.string().optional(),
    careerRequirements: z.string().optional(),
  }),
});

// ────────────────────────────────────────────────────────────────────────
// Careers
// ────────────────────────────────────────────────────────────────────────
const career = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/career' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    location: z.string().optional(),
    basis: z.string().optional(),
  }),
});

// ────────────────────────────────────────────────────────────────────────
// Professional IT Services
// ────────────────────────────────────────────────────────────────────────
const professionalService = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/professional-service' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    mainImage: z.string().optional(),
    shortDescription: z.string().optional(),
    heroSectionDescription: z.string().optional(),
    navHeading: z.string().optional(),
    projectNumber: z.number().optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

// ────────────────────────────────────────────────────────────────────────
// Pages — block-based singletons (Home, About, …).
// Each block uses a `_template` discriminator; see tina/collections/page.ts.
// ────────────────────────────────────────────────────────────────────────
const blockSchema = z.discriminatedUnion('_template', [
  // Content blocks
  z.object({
    _template: z.literal('heroSplit'),
    heading: richTextField.optional(),
    headingAccent: richTextField.optional(),
    subheading: richTextField.optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    ctaLabel: z.string().optional(),
    ctaHref: z.string().optional(),
    avatars: z
      .array(z.object({ src: z.string(), name: z.string() }))
      .optional(),
  }),
  z.object({
    _template: z.literal('sectionIntro'),
    heading: richTextField.optional(),
    body: richTextField.optional(),
  }),
  z.object({
    _template: z.literal('strategicSupport'),
    heading: richTextField.optional(),
    eyebrow: richTextField.optional(),
    body: richTextField.optional(),
    // Legacy fields — present in existing home.json entries until migrated.
    // The component prefers `body` when present; otherwise falls back to
    // reconstructing the layout from these.
    lead: richTextField.optional(),
    bulletsIntro: z.string().optional(),
    bullets: z
      .array(z.object({ title: z.string(), body: richTextField }))
      .optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
  z.object({
    _template: z.literal('ebookCta'),
    heading: richTextField.optional(),
    body: richTextField.optional(),
    redirectTo: z.string().optional(),
    coverImage: z.string().optional(),
    coverImageAlt: z.string().optional(),
    submitText: z.string().optional(),
  }),
  z.object({
    _template: z.literal('faqSection'),
    heading: richTextField.optional(),
    lead: richTextField.optional(),
    faqs: z.array(z.object({ q: z.string(), a: richTextField })).optional(),
  }),
  // ── Service-landing blocks ─────────────────────────────────
  z.object({
    _template: z.literal('heroService'),
    heading: richTextField.optional(),
    lead: richTextField.optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    mirrorImage: z.boolean().optional(),
    video: z
      .object({
        poster: z.string().optional(),
        mp4: z.string().optional(),
        webm: z.string().optional(),
      })
      .optional(),
  }),
  z.object({
    _template: z.literal('introSplit'),
    heading: richTextField.optional(),
    body: richTextField.optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
  z.object({
    _template: z.literal('splitContent'),
    heading: richTextField.optional(),
    body: richTextField.optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageRight: z.boolean().optional(),
    sticky: z.boolean().optional(),
    bg: z.enum(['plain', 'gradient']).optional(),
  }),
  z.object({
    _template: z.literal('serviceCardList'),
    heading: richTextField.optional(),
    lead: richTextField.optional(),
    items: z
      .array(
        z.object({
          title: richTextField.optional(),
          description: richTextField.optional(),
          // Legacy dead field on some existing JSONs — kept optional so
          // Zod doesn't strip a value editors might rely on later; the
          // component does not render it. Use `serviceCardLink` block for
          // cards that need a per-item link.
          href: z.string().optional(),
        }),
      )
      .optional(),
  }),
  z.object({
    _template: z.literal('serviceCardLink'),
    heading: richTextField.optional(),
    lead: richTextField.optional(),
    items: z
      .array(
        z.object({
          title: richTextField.optional(),
          description: richTextField.optional(),
          href: z.string().optional(),
        }),
      )
      .optional(),
  }),
  z.object({
    _template: z.literal('linkList'),
    heading: richTextField.optional(),
    items: z
      .array(
        z.object({
          label: z.string().optional(),
          href: z.string().optional(),
        }),
      )
      .optional(),
  }),
  z.object({
    _template: z.literal('valueMetrics'),
    heading: richTextField.optional(),
    metrics: z
      .array(z.object({
        label: z.string(),
        body: richTextField.optional(),
        icon: z.string().optional(),
        iconClass: z.string().optional(),
      }))
      .optional(),
  }),
  z.object({
    _template: z.literal('problemsGrid'),
    heading: richTextField.optional(),
    intro: richTextField.optional(),
    problems: z
      .array(z.object({
        title: z.string(),
        body: richTextField,
        icon: z.string().optional(),
      }))
      .optional(),
  }),
  z.object({
    _template: z.literal('numberedListSplit'),
    heading: richTextField.optional(),
    intro: richTextField.optional(),
    items: z
      .array(z.object({ term: z.string(), body: richTextField }))
      .optional(),
    outro: richTextField.optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    bg: z.enum(['gradient', 'plain']).optional(),
  }),
  z.object({
    _template: z.literal('whyChooseAccordion'),
    heading: richTextField.optional(),
    intro: richTextField.optional(),
    items: z
      .array(z.object({
        label: z.string(),
        body: richTextField,
        icon: z.string().optional(),
        iconClass: z.string().optional(),
      }))
      .optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageLeft: z.boolean().optional(),
    bg: z.enum(['gradient', 'plain']).optional(),
  }),
  z.object({
    _template: z.literal('serviceAreas'),
    heading: richTextField.optional(),
    mapEmbedUrl: z.string().optional(),
    addressLine: z.string().optional(),
    pinLabel: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    body: richTextField.optional(),
    bg: z.enum(['gradient', 'plain']).optional(),
  }),
  z.object({
    _template: z.literal('heroCentered'),
    badge: z.string().optional(),
    heading: richTextField.optional(),
  }),
  z.object({
    _template: z.literal('breadcrumb'),
    crumbs: z
      .array(
        z.object({
          label: z.string(),
          href: z.string().optional(),
        }),
      )
      .optional(),
  }),
  z.object({
    _template: z.literal('onboardingProcess'),
    heading: richTextField.optional(),
    stepLabel: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    phases: z
      .array(
        z.object({
          number: z.number().optional(),
          title: z.string(),
          body: z.string(),
        }),
      )
      .optional(),
  }),
  z.object({
    _template: z.literal('coverageTabs'),
    heading: richTextField.optional(),
    lead: richTextField.optional(),
    panels: z
      .array(
        z.object({
          heading: z.string(),
          // Rich-text — accepts plain strings (legacy), markdown strings
          // with `[label](url)` inline links, or full Tina rich-text JSON
          // trees. Component renders via richTextToHtmlInline.
          intro: richTextField.optional(),
          table: z
            .array(z.object({ label: z.string(), body: z.string() }))
            .optional(),
          // Same treatment per paragraph — each item accepts rich-text.
          paragraphs: z.array(richTextField).optional(),
        }),
      )
      .optional(),
  }),
  z.object({
    _template: z.literal('accreditations'),
    heading: richTextField.optional(),
    body: richTextField.optional(),
  }),
  // ── Industries page blocks ──
  z.object({
    _template: z.literal('heroGrid'),
    heading: richTextField.optional(),
    lead: richTextField.optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    portrait: z.string().optional(),
    portraitAlt: z.string().optional(),
    metricBadge: z.string().optional(),
    metricNumber: z.string().optional(),
    metricLabel: z.string().optional(),
    ctaText: z.string().optional(),
    ctaHref: z.string().optional(),
  }),
  z.object({
    _template: z.literal('partnerMarquee'),
    label: richTextField.optional(),
  }),
  z.object({
    _template: z.literal('ctaBanner'),
    heading: richTextField.optional(),
    lead: richTextField.optional(),
    ctaLabel: z.string().optional(),
    ctaHref: z.string().optional(),
  }),
  z.object({
    _template: z.literal('awardsBanner'),
    heading: richTextField.optional(),
    body: richTextField.optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    bg: z.enum(['plain', 'gradient']).optional(),
    showLogos: z.boolean().optional(),
  }),
  // ── Now-editable section blocks (formerly widget blocks) ────────────
  z.object({
    _template: z.literal('awardMarquee'),
    label: richTextField.optional(),
  }),
  z.object({
    _template: z.literal('serviceCardGrid'),
    heading: richTextField.optional(),
    lead: richTextField.optional(),
    cards: z
      .array(z.object({
        heading: richTextField.optional(),
        tagline: richTextField.optional(),
        body: richTextField.optional(),
        icon: z.string().optional(),
        href: z.string().optional(),
        linkLabel: z.string().optional(),
      }))
      .optional(),
  }),
  z.object({
    _template: z.literal('tiredOfWaiting'),
    heading: richTextField.optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    items: z
      .array(z.object({
        heading: richTextField.optional(),
        body: richTextField.optional(),
        icon: z.string().optional(),
      }))
      .optional(),
  }),
  z.object({
    _template: z.literal('itServices'),
    heading: richTextField.optional(),
    body: richTextField.optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    metrics: z
      .array(z.object({
        value: z.string().optional(),
        explainer: richTextField.optional(),
      }))
      .optional(),
  }),
  z.object({
    _template: z.literal('incAward'),
    heading: richTextField.optional(),
    body: richTextField.optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    badgeImage: z.string().optional(),
    badgeAlt: z.string().optional(),
    ctaLabel: z.string().optional(),
    ctaHref: z.string().optional(),
  }),
  z.object({
    _template: z.literal('locationCards'),
    heading: richTextField.optional(),
  }),
  z.object({
    _template: z.literal('trustChecklist'),
    heading: richTextField.optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    items: z
      .array(z.object({
        label: z.string().optional(),
        body: richTextField.optional(),
      }))
      .optional(),
  }),
  z.object({
    _template: z.literal('contactSection'),
    heading: richTextField.optional(),
    body: richTextField.optional(),
  }),
  z.object({
    _template: z.literal('legalContent'),
    title: z.string().optional(),
    lastUpdated: z.string().optional(),
    body: richTextField.optional(),
  }),
  // ── CMS-driven sections — heading/lead editable, items from collections ────
  z.object({
    _template: z.literal('testimonials'),
    heading: richTextField.optional(),
    lead: richTextField.optional(),
  }),
  z.object({
    _template: z.literal('industriesGrid'),
    heading: richTextField.optional(),
    lead: richTextField.optional(),
    // Optional per-page cards override — when present, replaces the shared
    // INDUSTRIES list from src/data/industries.ts (e.g. home vs /industries
    // page use different copy per Webflow).
    cards: z
      .array(
        z.object({
          heading: richTextField.optional(),
          description: richTextField.optional(),
          href: z.string().optional(),
          linkLabel: z.string().optional(),
          iconWhite: z.string().optional(),
          iconBlue: z.string().optional(),
        }),
      )
      .optional(),
  }),
  z.object({
    _template: z.literal('blogGrid'),
    eyebrow: richTextField.optional(),
    heading: richTextField.optional(),
    lead: richTextField.optional(),
  }),
  z.object({
    _template: z.literal('sectionCenteredCards'),
    heading: richTextField.optional(),
    intro: richTextField.optional(),
    cards: z
      .array(
        z.object({
          title: z.string().optional(),
          description: richTextField.optional(),
        }),
      )
      .optional(),
  }),
  z.object({
    _template: z.literal('sectionCertifications'),
    heading: richTextField.optional(),
    lead: richTextField.optional(),
    marqueeLogos: z
      .array(
        z.object({
          image: z.string().optional(),
          alt: z.string().optional(),
        }),
      )
      .optional(),
    certLabel: z.string().optional(),
    certifications: z
      .array(
        z.object({
          title: z.string().optional(),
          body: richTextField.optional(),
        }),
      )
      .optional(),
    recLabel: z.string().optional(),
    recognitions: z
      .array(
        z.object({
          title: z.string().optional(),
          body: richTextField.optional(),
        }),
      )
      .optional(),
  }),
  z.object({
    _template: z.literal('sectionIndustriesInline'),
    heading: richTextField.optional(),
    intro: richTextField.optional(),
    industries: z
      .array(
        z.object({
          icon: z.string().optional(),
          iconAlt: z.string().optional(),
          title: z.string().optional(),
          body: richTextField.optional(),
        }),
      )
      .optional(),
  }),
  z.object({
    _template: z.literal('sectionBody2Col'),
    heading: richTextField.optional(),
    intro: richTextField.optional(),
    items: z
      .array(
        z.object({
          number: z.string().optional(),
          question: z.string().optional(),
          answer: richTextField.optional(),
        }),
      )
      .optional(),
  }),
  z.object({
    _template: z.literal('sectionOfficeCard'),
    heading: richTextField.optional(),
    officeName: z.string().optional(),
    body: richTextField.optional(),
    mapEmbed: z.string().optional(),
  }),
  z.object({
    _template: z.literal('sectionAreasEmbed'),
    heading: richTextField.optional(),
    intro: richTextField.optional(),
    tableEmbed: z.string().optional(),
    footer: richTextField.optional(),
  }),
]);

/**
 * The `page` collection holds two shapes:
 *   • `_template: "blocks"`  — block-based pages (Home, Privacy, Terms,
 *                              all 3 main-location pages, all 23
 *                              service-area pages)
 *   • `_template: "aboutUs"` — single named-section page (Path B)
 *
 * Tina records the discriminator into each JSON. The block schema
 * (`blockSchema` above) is unchanged — it just lives inside the
 * `blocks` page variant now.
 */
const blocksPageSchema = z.object({
  _template: z.literal('blocks'),
  name: z.string(),
  title: z.string(),
  description: z.string().optional(),
  canonical: z.string().optional(),
  blocks: z.array(blockSchema),
  pageSettings: pageSettingsSchema.optional(),
});

const aboutUsPageSchema = z.object({
  _template: z.literal('aboutUs'),
  name: z.string(),
  title: z.string(),
  description: z.string().optional(),
  canonical: z.string().optional(),
  hero: z
    .object({
      badge: z.string().optional(),
      title: z.string().optional(),
    })
    .optional(),
  teamImage: z
    .object({
      src: z.string().optional(),
      alt: z.string().optional(),
    })
    .optional(),
  weEmpower: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
    })
    .optional(),
  twoDecades: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
    })
    .optional(),
  metrics: z
    .array(
      z.object({
        number: z.string().optional(),
        heading: z.string().optional(),
        body: z.string().optional(),
      }),
    )
    .optional(),
  transform: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
      leftBadge: z.string().optional(),
      rightBadge: z.string().optional(),
    })
    .optional(),
  standardsHeading: z.string().optional(),
  standards: z
    .array(
      z.object({
        heading: z.string().optional(),
        body: z.string().optional(),
        icon: z.string().optional(),
      }),
    )
    .optional(),
  recognized: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
    })
    .optional(),
  faqsHeading: z.string().optional(),
  faqs: z
    .array(
      z.object({
        q: z.string().optional(),
        a: z.string().optional(),
      }),
    )
    .optional(),
  pageSettings: pageSettingsSchema.optional(),
});

// ── Contact Us (Path B) ──
const contactUsPageSchema = z.object({
  _template: z.literal('contactUs'),
  name: z.string(),
  title: z.string(),
  description: z.string().optional(),
  canonical: z.string().optional(),
  hero: z
    .object({
      badge: z.string().optional(),
      heading: z.string().optional(),
    })
    .optional(),
  conversationHeading: z.string().optional(),
  contactBox: z
    .object({
      heading: z.string().optional(),
      salesLabel: z.string().optional(),
      salesPhone: z.string().optional(),
      supportLabel: z.string().optional(),
      supportPhone: z.string().optional(),
    })
    .optional(),
  locationCards: z
    .array(
      z.object({
        city: z.string().optional(),
        address: z.string().optional(),
        cityLine: z.string().optional(),
      }),
    )
    .optional(),
  pageSettings: pageSettingsSchema.optional(),
});

// ── Careers (Path B) ──
const careersPageSchema = z.object({
  _template: z.literal('careers'),
  name: z.string(),
  title: z.string(),
  description: z.string().optional(),
  canonical: z.string().optional(),
  hero: z
    .object({
      heading: z.string().optional(),
      lead: z.string().optional(),
      ctaLabel: z.string().optional(),
      ctaHref: z.string().optional(),
      imageSrc: z.string().optional(),
      imageAlt: z.string().optional(),
    })
    .optional(),
  mission: z
    .object({
      badge: z.string().optional(),
      heading: z.string().optional(),
      body: z.string().optional(),
      image1Src: z.string().optional(),
      image1Alt: z.string().optional(),
      image2Src: z.string().optional(),
      image2Alt: z.string().optional(),
      image3Src: z.string().optional(),
      image3Alt: z.string().optional(),
    })
    .optional(),
  openings: z
    .object({
      badge: z.string().optional(),
      heading: z.string().optional(),
      lead: z.string().optional(),
      ctaLabel: z.string().optional(),
      ctaHref: z.string().optional(),
    })
    .optional(),
  pageSettings: pageSettingsSchema.optional(),
});

// ── Support (Path B) ──
const supportPageSchema = z.object({
  _template: z.literal('support'),
  name: z.string(),
  title: z.string(),
  description: z.string().optional(),
  canonical: z.string().optional(),
  hero: z
    .object({
      badge: z.string().optional(),
      heading: z.string().optional(),
    })
    .optional(),
  portalCards: z
    .array(
      z.object({
        heading: z.string().optional(),
        body: z.string().optional(),
        ctaText: z.string().optional(),
        href: z.string().optional(),
      }),
    )
    .optional(),
  helpfulLinks: z
    .object({
      sectionHeading: z.string().optional(),
      links: z
        .array(
          z.object({
            title: z.string().optional(),
            description: z.string().optional(),
            href: z.string().optional(),
            label: z.string().optional(),
          }),
        )
        .optional(),
    })
    .optional(),
  contact: z
    .object({
      heading: z.string().optional(),
    })
    .optional(),
  pageSettings: pageSettingsSchema.optional(),
});

// ── Areas We Serve (Path B) ──
const areasWeServePageSchema = z.object({
  _template: z.literal('areasWeServe'),
  name: z.string(),
  title: z.string(),
  description: z.string().optional(),
  canonical: z.string().optional(),
  hero: z
    .object({
      heading: z.string().optional(),
      lead: z.string().optional(),
    })
    .optional(),
  california: z
    .object({
      heading: z.string().optional(),
      locations: z
        .array(
          z.object({
            name: z.string().optional(),
            href: z.string().optional(),
          }),
        )
        .optional(),
    })
    .optional(),
  arizona: z
    .object({
      heading: z.string().optional(),
      locations: z
        .array(
          z.object({
            name: z.string().optional(),
          }),
        )
        .optional(),
    })
    .optional(),
  offices: z
    .object({
      heading: z.string().optional(),
      lead: z.string().optional(),
      maps: z
        .array(
          z.object({
            label: z.string().optional(),
            src: z.string().optional(),
            address: z.string().optional(),
          }),
        )
        .optional(),
    })
    .optional(),
  pageSettings: pageSettingsSchema.optional(),
});

// ── Testimonials Page (Path B) ──
const testimonialsPageSchema = z.object({
  _template: z.literal('testimonialsPage'),
  name: z.string(),
  title: z.string(),
  description: z.string().optional(),
  canonical: z.string().optional(),
  hero: z
    .object({
      badge: z.string().optional(),
      heading: z.string().optional(),
      ratingPrefix: z.string().optional(),
      ratingSuffix: z.string().optional(),
    })
    .optional(),
  reviews: z
    .object({
      heading: z.string().optional(),
    })
    .optional(),
  pageSettings: pageSettingsSchema.optional(),
});

// ── Why Choose Us (Path B) ──
const whyChooseUsPageSchema = z.object({
  _template: z.literal('whyChooseUs'),
  name: z.string(),
  title: z.string(),
  description: z.string().optional(),
  canonical: z.string().optional(),
  hero: z
    .object({
      badge: z.string().optional(),
      heading: z.string().optional(),
    })
    .optional(),
  preventsDowntime: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
      flowItem1Image: z.string().optional(),
      flowItem1Label: z.string().optional(),
      flowItem2Label: z.string().optional(),
    })
    .optional(),
  transform: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
    })
    .optional(),
  built: z
    .object({
      heading: z.string().optional(),
      cards: z
        .array(
          z.object({
            heading: z.string().optional(),
            image: z.string().optional(),
            alt: z.string().optional(),
            items: z.array(z.string()).optional(),
          }),
        )
        .optional(),
    })
    .optional(),
  problems: z
    .object({
      heading: z.string().optional(),
      lead: z.string().optional(),
      tabs: z
        .array(
          z.object({
            label: z.string().optional(),
            content: z.string().optional(),
          }),
        )
        .optional(),
    })
    .optional(),
  ai: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
      cards: z
        .array(
          z.object({
            heading: z.string().optional(),
            body: z.string().optional(),
            icon: z.string().optional(),
          }),
        )
        .optional(),
    })
    .optional(),
  sectors: z
    .object({
      heading: z.string().optional(),
    })
    .optional(),
  smallBusiness: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
    })
    .optional(),
  locationsSection: z
    .object({
      heading: z.string().optional(),
      maps: z
        .array(
          z.object({
            label: z.string().optional(),
            src: z.string().optional(),
          }),
        )
        .optional(),
    })
    .optional(),
  awards: z
    .object({
      heading: z.string().optional(),
      body: z.string().optional(),
      badges: z
        .array(
          z.object({
            src: z.string().optional(),
            alt: z.string().optional(),
          }),
        )
        .optional(),
    })
    .optional(),
  pageSettings: pageSettingsSchema.optional(),
});

const page = defineCollection({
  // Recursive glob: pages live under nested folders for organization.
  // Subfolders don't affect URLs — see tina/collections/page.ts `ui.router`
  // and src/pages/[slug].astro for the routing rules.
  loader: glob({ pattern: '**/*.json', base: './src/content/pages' }),
  schema: z.discriminatedUnion('_template', [
    blocksPageSchema,
    aboutUsPageSchema,
    contactUsPageSchema,
    careersPageSchema,
    supportPageSchema,
    areasWeServePageSchema,
    testimonialsPageSchema,
    whyChooseUsPageSchema,
  ]),
});

export type PageBlock = z.infer<typeof blockSchema>;

// ────────────────────────────────────────────────────────────────────────
// Navigation — site-internal config, not from Webflow.
// ────────────────────────────────────────────────────────────────────────
const navigation = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/navigation' }),
  schema: z.object({
    items: z.array(
      z.object({
        type: z.enum(['auto-services', 'auto-industries', 'group', 'link']),
        label: z.string(),
        href: z.string().optional(),
        links: z
          .array(
            z.object({
              label: z.string(),
              href: z.string(),
              emphasis: z.boolean().optional(),
            }),
          )
          .optional(),
      }),
    ),
    cta: z.object({ label: z.string(), href: z.string() }),
  }),
});

export const collections = {
  services,
  industries,
  blog,
  blogCategory,
  author,
  customer,
  testimonial,
  teamMember,
  jobOpening,
  career,
  professionalService,
  navigation,
  page,
};
