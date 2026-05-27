import type { TinaField } from "tinacms";

/**
 * Publication status — mirrors Webflow's draft / archived / published state.
 *
 * Astro templates filter out `archived` (and optionally `draft`) at build
 * time so they don't appear in production while remaining visible/editable
 * in the Tina admin.
 */
export const STATUS_FIELD: TinaField = {
  type: "string",
  name: "status",
  label: "Publication Status",
  options: [
    { value: "published", label: "Published" },
    { value: "draft", label: "Draft" },
    { value: "archived", label: "Archived" },
  ],
  ui: {
    defaultValue: "published",
    description:
      "Drafts and archived items are excluded from production builds but remain editable here.",
  },
};
