import type { TinaField } from "tinacms";

/**
 * Standard FAQ list — an object list of `{ q, a }` pairs.
 *
 * Webflow stored these as 10 flat fields (faq1..faq5 + answer1..answer5).
 * During the ETL we flatten those into this proper object list, which the
 * Tina UI renders as a nice add/remove/reorder interface.
 */
export const FAQS_FIELD: TinaField = {
  type: "object",
  name: "faqs",
  label: "FAQs",
  list: true,
  ui: { itemProps: (it) => ({ label: it?.q ?? "FAQ" }) },
  fields: [
    {
      type: "string",
      name: "q",
      label: "Question",
      required: true,
    },
    {
      type: "string",
      name: "a",
      label: "Answer",
      ui: { component: "textarea" },
      required: true,
    },
  ],
};
