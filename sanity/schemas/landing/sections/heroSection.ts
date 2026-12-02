import { defineField, defineType } from "sanity";
import { portableTextOf } from "../../shared/portableText";

const imageStyleOptions = [
  { title: "Rounded", value: "rounded" },
  { title: "Shadow", value: "shadow" },
  { title: "Border", value: "border" },
  { title: "Full width", value: "fullWidth" }
];

export const heroSection = defineType({
  name: "heroSection",
  title: "Hero Section",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string"
    }),
    defineField({
      name: "subheadline",
      title: "Subheadline",
      type: "string"
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: portableTextOf
    }),
    defineField({
      name: "heroImage",
      title: "Hero image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          validation: (Rule) => Rule.required().max(160)
        })
      ]
    }),
    defineField({
      name: "imageStyles",
      title: "Image styles",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: imageStyleOptions
      }
    }),
    defineField({
      name: "showProductCta",
      title: 'Show CTA ("Check Best Price")',
      type: "boolean",
      initialValue: true
    })
  ],
  preview: {
    select: { headline: "headline", media: "heroImage", subtitle: "subheadline" },
    prepare({ headline, media, subtitle }) {
      return {
        title: headline || "Hero Section",
        subtitle: subtitle || "Landing hero",
        media
      };
    }
  }
});

