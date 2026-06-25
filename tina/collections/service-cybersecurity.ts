import type { Collection } from "tinacms";
import { SERVICE_FIELDS } from "./shared/service-fields";

/**
 * Cybersecurity services — child collection #2 of 4.
 *
 * Files live at: src/content/services/cybersecurity/<slug>.mdx
 * Route:         /services/cybersecurity/<slug>
 */
export const ServiceCybersecurityCollection: Collection = {
  name: "serviceCybersecurity",
  label: "IT Services · Cybersecurity",
  path: "src/content/services/cybersecurity",
  format: "mdx",
  ui: {
    router({ document }) {
      return `/services/cybersecurity/${document._sys.filename}`;
    },
  },
  fields: SERVICE_FIELDS,
};
