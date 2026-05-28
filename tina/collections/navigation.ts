import type { Collection } from "tinacms";

/**
 * Navigation — the site's primary navbar, editable in Tina.
 *
 * Single global document at src/content/navigation/main.json.
 *
 * HYBRID model:
 *   - `auto-services`  → the navbar auto-builds this dropdown from the 4
 *                        service collections (published items only). No
 *                        manual link management needed.
 *   - `auto-industries`→ auto-built from the industry collection.
 *   - `group`          → a manually-curated dropdown (single column).
 *   - `link`           → a direct top-level link.
 *
 * Editors control: top-level order, which items are auto vs manual,
 * manual dropdown contents, direct links, and the Contact CTA.
 *
 * The 4 service categories' column headers + order are structural and
 * live in Navbar.astro (they map 1:1 to the 4 service Tina collections).
 */
export const NavigationCollection: Collection = {
  name: "navigation",
  label: "Navigation (Navbar)",
  path: "src/content/navigation",
  format: "json",
  ui: {
    global: true,
    // Single document — editors edit it, they don't create/delete navs.
    allowedActions: { create: false, delete: false },
  },
  fields: [
    {
      type: "object",
      name: "items",
      label: "Top-Level Menu Items",
      list: true,
      ui: {
        itemProps: (item) => ({
          label: item?.label
            ? `${item.label} (${item?.type ?? "?"})`
            : (item?.type ?? "Item"),
        }),
      },
      fields: [
        {
          type: "string",
          name: "type",
          label: "Type",
          required: true,
          options: [
            { value: "auto-services", label: "IT Services — auto from CMS" },
            { value: "auto-industries", label: "Industries — auto from CMS" },
            { value: "group", label: "Manual Dropdown" },
            { value: "link", label: "Direct Link" },
          ],
        },
        {
          type: "string",
          name: "label",
          label: "Label (shown on the bar)",
          required: true,
        },
        {
          type: "string",
          name: "href",
          label: "Link — only for 'Direct Link' type",
          ui: { description: "e.g. /blog" },
        },
        {
          type: "object",
          name: "links",
          label: "Dropdown Links — only for 'Manual Dropdown' type",
          list: true,
          ui: { itemProps: (i) => ({ label: i?.label ?? "Link" }) },
          fields: [
            { type: "string", name: "label", label: "Label", required: true },
            { type: "string", name: "href", label: "Link", required: true },
            {
              type: "boolean",
              name: "emphasis",
              label: "Emphasized (accent color)",
            },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "cta",
      label: "Contact CTA Button",
      fields: [
        { type: "string", name: "label", label: "Label", required: true },
        { type: "string", name: "href", label: "Link", required: true },
      ],
    },
  ],
};
