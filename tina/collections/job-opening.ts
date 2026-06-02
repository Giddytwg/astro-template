import type { Collection } from "tinacms";
import { STATUS_FIELD } from "./shared/status";

/**
 * Job Openings.
 *
 * Files: src/content/job-opening/<slug>.mdx
 *
 * Schema mirrors live Webflow Job Openings collection 1:1 (MCP-confirmed).
 * Webflow's `career-job-application-email` is typed as Email (URL-validated
 * mailto string); we store as a plain string.
 *
 * NO isBody field. Webflow exposes three separate RichText fields (about,
 * responsibilities, requirements) — each is stored as its own frontmatter
 * RichText field. The page template composes them at render time.
 *
 * Webflow slug                    → Tina field
 * ─────────────────────────────────────────────────────
 *  name                           → name (Webflow required)
 *  career-title                   → careerTitle
 *  career-link                    → careerLink
 *  career-icon                    → careerIcon
 *  career-excerpt                 → careerExcerpt
 *  career-about                   → careerAbout (RichText)
 *  career-responsibilities        → careerResponsibilities (RichText)
 *  career-requirements            → careerRequirements (RichText)
 *  career-job-application-email   → careerJobApplicationEmail (Email)
 *  isDraft / Archived             → status (derived)
 */
export const JobOpeningCollection: Collection = {
  name: "jobOpening",
  label: "Job Openings",
  path: "src/content/job-opening",
  format: "mdx",
  ui: {
    router: ({ document }) => `/job-openings/${document._sys.filename}`,
  },
  fields: [
    { type: "string", name: "name", label: "Name", isTitle: true, required: true },
    STATUS_FIELD,

    { type: "string", name: "careerTitle", label: "Career title" },
    { type: "image", name: "careerIcon", label: "Career icon" },
    {
      type: "string",
      name: "careerExcerpt",
      label: "Career excerpt",
      ui: { component: "textarea" },
    },

    { type: "string", name: "careerLink", label: "Career link" },
    {
      type: "string",
      name: "careerJobApplicationEmail",
      label: "Career job application email",
      ui: { description: "Webflow Email-typed field." },
    },

    { type: "rich-text", name: "careerAbout", label: "Career about" },
    {
      type: "rich-text",
      name: "careerResponsibilities",
      label: "Career responsibilities",
    },
    {
      type: "rich-text",
      name: "careerRequirements",
      label: "Career requirements",
    },
  ],
};
