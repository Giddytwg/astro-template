import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Publication status. Mirrors Webflow's lifecycle (Published / Draft /
 * Archived). Astro page templates filter on this — see usage in
 * src/pages/blog/[slug].astro, etc.
 *
 * Defaults to 'published' so items migrated without explicit status
 * remain visible.
 */
const statusSchema = z
  .enum(['published', 'draft', 'archived'])
  .default('published');

// Service-detail CMS items.
// Files live at: src/content/services/<category>/<slug>.mdx
// Category is the parent folder name. Slug is the filename (without ext).
//
// Schema widened during Phase 0 to mirror Webflow's service-collection fields
// (cardDescription, subheading, navHeading, order, overview, ctaCopy).
const services = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    status: statusSchema,
    /** Hero subhead. Plain text. */
    lead: z.string(),
    /** Short description used in card grids. */
    cardDescription: z.string().optional(),
    /** Hero featured image path (e.g. /images/...). */
    featuredImage: z.string(),
    /** Alt text optional in zod (many migrated items have no alt on Webflow).
        Tina admin still requires it for editors going forward — see the
        InquiryForm / Tina collection. */
    featuredImageAlt: z.string().optional(),
    /** Sub-heading below the title in the hero. */
    subheading: z.string().optional(),
    /** Used in nav menu / breadcrumb badges. */
    navHeading: z.string().optional(),
    /** Sort order for service grids. */
    order: z.number().optional(),
    /** Short intro shown under breadcrumb. HTML allowed for inline formatting. */
    topIntro: z.string(),
    /**
     * Overview block rendered above the main body. MDX subtree as string when
     * authored via Tina rich-text; markdown when authored by hand.
     */
    overview: z.string().optional(),
    /** Per-item FAQ list shown above the contact form. */
    faqs: z.array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    ),
    /** SEO overrides — optional. */
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    /** Short CTA button/callout copy. */
    ctaCopy: z.string().optional(),
    /** Final-CTA body override. Optional — defaults to the standard copy. */
    ctaBody: z.string().optional(),
  }),
});

// Industry-detail CMS items.
// Files live at: src/content/industries/<slug>.mdx
// Unlike services, industries are a single flat collection (no category folders).
//
// portraitImage / portraitImageAlt are now OPTIONAL (Webflow had no portrait
// field for industries — the Astro template degrades gracefully if absent).
const industries = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/industries' }),
  schema: z.object({
    title: z.string(),
    status: statusSchema,
    /** Subhead shown next to the title in the hero row. Plain text.
        Optional in zod (Webflow's sub-heading is empty for every migrated
        industry). Required in Tina admin for editors going forward. */
    lead: z.string().optional(),
    /** Short description used in card grids. */
    cardDescription: z.string().optional(),
    /** Sub-heading below the title in the hero. */
    subheading: z.string().optional(),
    /** Used in nav menu / breadcrumb badges. */
    navHeading: z.string().optional(),
    /** Sort order for industry grids. */
    order: z.number().optional(),
    /** Main square hero image (left side of the 3-image collage). */
    featuredImage: z.string(),
    /** Optional in zod — Tina admin requires it for editors. */
    featuredImageAlt: z.string().optional(),
    /** Portrait-orientation hero image (right side of the collage). */
    portraitImage: z.string().optional(),
    portraitImageAlt: z.string().optional(),
    /** Themed icons used in card variants. */
    iconBlue: z.string().optional(),
    iconWhite: z.string().optional(),
    /** Overview block rendered above the main body. */
    overview: z.string().optional(),
    /** Per-item FAQ list shown above the contact form. */
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    /** SEO overrides — optional. */
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    /** Short CTA button/callout copy. */
    ctaCopy: z.string().optional(),
    /** Final-CTA body override. Optional — defaults to the standard copy. */
    ctaBody: z.string().optional(),
  }),
});

// Blog-post CMS items.
// Files live at: src/content/blog/<slug>.mdx
//
// `category` and `author` are reference slugs (filenames in their respective
// collections without extension). Templates resolve via getEntry().
const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    status: statusSchema,
    /** Short excerpt — optional in zod (some legacy posts have no excerpt;
        templates fall back to a metaDescription or to a truncated body). */
    lead: z.string().optional(),
    /** Featured hero image — optional in zod (a few legacy posts have no
        featured image; templates fall back to a default OG image). */
    featuredImage: z.string().optional(),
    /** Optional in zod (many legacy posts have no alt). Required in Tina admin. */
    featuredImageAlt: z.string().optional(),
    /** Smaller card thumbnail. Falls back to featuredImage when absent. */
    thumbnailImage: z.string().optional(),
    /** Reference: slug of an entry in the `blogCategory` collection. */
    category: z.string().optional(),
    /** Reference: slug of an entry in the `author` collection. */
    author: z.string().optional(),
    /** Publish date — used in the meta badge and for related-post sorting. */
    publishDate: z.coerce.date(),
    /** Pinned/featured flag for hero rotations etc. */
    featured: z.boolean().optional().default(false),
    /** SEO overrides. */
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    /** Raw FAQPage JSON-LD; rendered as <script> in the blog template. */
    faqSchemaJson: z.string().optional(),
    /** Final-CTA body override. */
    ctaBody: z.string().optional(),
  }),
});

// Blog category — metadata-only, referenced by Blog Posts.
// Files live at: src/content/blog-category/<slug>.json
const blogCategory = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/blog-category' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

// Author profile — referenced by Blog Posts.
// Files live at: src/content/author/<slug>.md
const author = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/author' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    position: z.string().optional(),
    picture: z.string().optional(),
    order: z.number().optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

// ────────────────────────────────────────────────────────────────────────
// Phase 2 collections — social proof, recruitment, secondary services.
// All have lenient zod (most fields optional) so the migration import is
// tolerant of legacy Webflow gaps. Tina collections still enforce required
// fields for editors going forward.
// ────────────────────────────────────────────────────────────────────────

const customer = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/customer' }),
  schema: z.object({
    title: z.string(),
    status: statusSchema,
    caseStudyTitle: z.string().optional(),
    summary: z.string().optional(),
    location: z.string().optional(),
    industry: z.string().optional(),
    servicesUsed: z.string().optional(),
    mainImage: z.string().optional(),
    secondaryImage: z.string().optional(),
    customerLogo: z.string().optional(),
    customerAvatar: z.string().optional(),
    introduction: z.string().optional(),
    quote: z.string().optional(),
    quoteAuthor: z.string().optional(),
    quoteAuthorPosition: z.string().optional(),
    metrics: z
      .array(z.object({ value: z.string(), explainer: z.string().optional() }))
      .optional(),
    order: z.number().optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

const testimonial = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/testimonial' }),
  schema: z.object({
    title: z.string(),
    status: statusSchema,
    subtitle: z.string().optional(),
    photo: z.string().optional(),
    hide: z.boolean().optional().default(false),
    showDarkLogo: z.boolean().optional().default(false),
    showLightLogo: z.boolean().optional().default(false),
    order: z.number().optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

const teamMember = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/team-member' }),
  schema: z.object({
    name: z.string(),
    status: statusSchema,
    position: z.string().optional(),
    image: z.string().optional(),
    facebook: z.string().optional(),
    twitter: z.string().optional(),
    linkedin: z.string().optional(),
    order: z.number().optional(),
  }),
});

const jobOpening = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/job-opening' }),
  schema: z.object({
    title: z.string(),
    status: statusSchema,
    careerLink: z.string().optional(),
    icon: z.string().optional(),
    excerpt: z.string().optional(),
    applicationEmail: z.string().optional(),
    about: z.string().optional(),
    responsibilities: z.string().optional(),
    requirements: z.string().optional(),
  }),
});

const career = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/career' }),
  schema: z.object({
    title: z.string(),
    status: statusSchema,
    location: z.string().optional(),
    basis: z.string().optional(),
  }),
});

const professionalService = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/professional-service' }),
  schema: z.object({
    title: z.string(),
    status: statusSchema,
    mainImage: z.string().optional(),
    shortDescription: z.string().optional(),
    heroDescription: z.string().optional(),
    navHeading: z.string().optional(),
    order: z.number().optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
  }),
});

// Site navigation — single global document edited via Tina.
// Hybrid model: auto-* items are built from CMS collections at render time;
// group/link items are authored here. See tina/collections/navigation.ts.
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
  // Phase 2
  customer,
  testimonial,
  teamMember,
  jobOpening,
  career,
  professionalService,
  // Site config
  navigation,
};
