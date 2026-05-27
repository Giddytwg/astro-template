import type { Collection } from "tinacms";
import { STATUS_FIELD } from "./shared/status";

/**
 * Job Openings — listings on the careers section.
 *
 * Webflow has three separate rich-text fields (about / responsibilities /
 * requirements). We preserve all three so the page template can render
 * each in its own labeled section.
 *
 * Files live at: src/content/job-opening/<slug>.mdx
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
    { type: "string", name: "title", label: "Job Title", isTitle: true, required: true },
    STATUS_FIELD,
    { type: "string", name: "careerLink", label: "External Career Link" },
    { type: "image", name: "icon", label: "Icon" },
    { type: "string", name: "excerpt", label: "Excerpt", ui: { component: "textarea" } },
    { type: "string", name: "applicationEmail", label: "Application Email" },
    { type: "rich-text", name: "about", label: "About the Role" },
    { type: "rich-text", name: "responsibilities", label: "Responsibilities" },
    { type: "rich-text", name: "requirements", label: "Requirements" },
  ],
};
