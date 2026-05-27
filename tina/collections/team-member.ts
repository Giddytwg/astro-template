import type { Collection } from "tinacms";
import { STATUS_FIELD } from "./shared/status";

/**
 * Team Members.
 *
 * Files live at: src/content/team-member/<slug>.json
 * Stored as JSON because the body is metadata only.
 */
export const TeamMemberCollection: Collection = {
  name: "teamMember",
  label: "Team Members",
  path: "src/content/team-member",
  format: "json",
  ui: {
    router: ({ document }) => `/team-members/${document._sys.filename}`,
  },
  fields: [
    { type: "string", name: "name", label: "Full Name", isTitle: true, required: true },
    STATUS_FIELD,
    { type: "string", name: "position", label: "Position / Title" },
    { type: "image", name: "image", label: "Photo" },
    { type: "string", name: "facebook", label: "Facebook URL" },
    { type: "string", name: "twitter", label: "Twitter URL" },
    { type: "string", name: "linkedin", label: "LinkedIn URL" },
    { type: "number", name: "order", label: "Sort Order" },
  ],
};
