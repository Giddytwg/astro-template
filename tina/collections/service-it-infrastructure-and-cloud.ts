import type { Collection } from "tinacms";
import { SERVICE_FIELDS } from "./shared/service-fields";

/**
 * IT Infrastructure & Cloud services — child collection #4 of 4.
 *
 * Files live at: src/content/services/it-infrastructure-and-cloud/<slug>.mdx
 * Route:         /services/it-infrastructure-and-cloud/<slug>
 */
export const ServiceItInfrastructureCollection: Collection = {
  name: "serviceItInfrastructure",
  label: "IT Services · IT Infrastructure & Cloud",
  path: "src/content/services/it-infrastructure-and-cloud",
  format: "mdx",
  ui: {
    router({ document }) {
      return `/services/it-infrastructure-and-cloud/${document._sys.filename}`;
    },
  },
  fields: SERVICE_FIELDS,
};
