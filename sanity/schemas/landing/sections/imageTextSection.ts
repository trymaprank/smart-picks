import { defineField, defineType } from "sanity";
import { portableTextOf } from "../../shared/portableText";

const imageStyleOptions = [
  { title: "Rounded", value: "rounded" },
  { title: "Shadow", value: "shadow" },
  { title: "Border", value: "border" },
  { title: "Full width", value: "fullWidth" }
];

export const imageTextSection = defineType({
  name: "imageTextSection",
  title: "Image + Text Section",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string"
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: portableTextOf
    }),
    defineField({
      name: "image",
      title: "Image",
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
      name: "imageAlignment",
      title: "Image alignment",
      type: "string",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Right", value: "right" }
        ],
        layout: "radio"
      }
    })
  ],
  preview: {
    select: { headline: "headline", media: "image" },
    prepare({ headline, media }) {
      return {
        title: headline || "Image + Text",
        subtitle: "Landing section",
        media
      };
    }
  }
});

