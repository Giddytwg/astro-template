import type { Collection } from "tinacms";
import { STATUS_FIELD } from "./shared/status";

/**
 * Team Members.
 *
 * Files: src/content/team-member/<slug>.json
 *
 * Schema mirrors live Webflow Team Members collection 1:1 (MCP-confirmed).
 * Note: facebook / twitter / linkedin are Webflow's `Link` type (URL-
 * validated); we store as plain strings.
 *
 * Webflow slug         → Tina field
 * ──────────────────────────────────────
 *  name                → name
 *  image               → image
 *  position            → position
 *  facebook (Link)     → facebook
 *  twitter  (Link)     → twitter
 *  linkedin (Link)     → linkedin
 *  order-list          → orderList
 *  isDraft / Archived  → status (derived)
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
    { type: "string", name: "name", label: "Name", isTitle: true, required: true },
    STATUS_FIELD,
    { type: "image", name: "image", label: "Image" },
    { type: "string", name: "position", label: "Position" },
    { type: "string", name: "linkedin", label: "LinkedIn" },
    { type: "string", name: "twitter", label: "Twitter" },
    { type: "string", name: "facebook", label: "Facebook" },
    { type: "number", name: "orderList", label: "Order list" },
  ],
};
