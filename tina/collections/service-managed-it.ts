import type { Collection } from "tinacms";
import { SERVICE_FIELDS } from "./shared/service-fields";

/**
 * Managed IT services — child collection #1 of 4.
 *
 * Files live at: src/content/services/managed-it/<slug>.mdx
 * Route:         /services/managed-it/<slug>
 */
export const ServiceManagedItCollection: Collection = {
  name: "serviceManagedIt",
  label: "IT Services · Managed IT",
  path: "src/content/services/managed-it",
  format: "mdx",
  ui: {
    router({ document }) {
      return `/services/managed-it/${document._sys.filename}`;
    },
  },
  fields: SERVICE_FIELDS,
};
