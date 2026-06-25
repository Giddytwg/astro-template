import type { Collection } from "tinacms";
import { SERVICE_FIELDS } from "./shared/service-fields";

/**
 * IT Consulting services — child collection #3 of 4.
 *
 * Files live at: src/content/services/it-consulting/<slug>.mdx
 * Route:         /services/it-consulting/<slug>
 */
export const ServiceItConsultingCollection: Collection = {
  name: "serviceItConsulting",
  label: "IT Services · IT Consulting",
  path: "src/content/services/it-consulting",
  format: "mdx",
  ui: {
    router({ document }) {
      return `/services/it-consulting/${document._sys.filename}`;
    },
  },
  fields: SERVICE_FIELDS,
};
