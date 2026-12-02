import { defineField, defineType } from "sanity";
import { portableTextOf } from "../../shared/portableText";

export const finalCtaSection = defineType({
  name: "finalCtaSection",
  title: "Final CTA Section",
  type: "object",
  fields: [
    defineField({ name: "headline", title: "Headline", type: "string" }),
    defineField({ name: "body", title: "Body", type: "array", of: portableTextOf }),
    defineField({
      name: "showProductCta",
      title: 'Show CTA ("Check Best Price")',
      type: "boolean",
      initialValue: true
    })
  ],
  preview: {
    select: { headline: "headline" },
    prepare({ headline }) {
      return { title: headline || "Final CTA", subtitle: "Landing section" };
    }
  }
});

