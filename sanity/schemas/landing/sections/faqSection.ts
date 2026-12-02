import { defineArrayMember, defineField, defineType } from "sanity";
import { portableTextOf } from "../../shared/portableText";

export const faqSection = defineType({
  name: "faqSection",
  title: "FAQ Section",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string"
    }),
    defineField({
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "question", title: "Question", type: "string" }),
            defineField({ name: "answer", title: "Answer", type: "array", of: portableTextOf })
          ]
        })
      ]
    })
  ],
  preview: {
    select: { headline: "headline" },
    prepare({ headline }) {
      return {
        title: headline || "FAQ",
        subtitle: "Landing section"
      };
    }
  }
});

