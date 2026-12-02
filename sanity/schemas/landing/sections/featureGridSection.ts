import { defineArrayMember, defineField, defineType } from "sanity";
import { portableTextOf } from "../../shared/portableText";

export const featureGridSection = defineType({
  name: "featureGridSection",
  title: "Feature Grid Section",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string"
    }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "description", title: "Description", type: "array", of: portableTextOf })
          ]
        })
      ]
    })
  ],
  preview: {
    select: { headline: "headline" },
    prepare({ headline }) {
      return {
        title: headline || "Feature Grid",
        subtitle: "Landing section"
      };
    }
  }
});

