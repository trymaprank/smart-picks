import { defineField, defineType } from "sanity";
import { portableTextOf } from "../../shared/portableText";

const imageStyleOptions = [
  { title: "Rounded", value: "rounded" },
  { title: "Shadow", value: "shadow" },
  { title: "Border", value: "border" },
  { title: "Full width", value: "fullWidth" }
];

export const productBoxSection = defineType({
  name: "productBoxSection",
  title: "Product Box Section",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string"
    }),
    defineField({
      name: "body",
      title: "Body (optional)",
      type: "array",
      of: portableTextOf
    }),
    defineField({
      name: "price",
      title: "Price / Notes",
      type: "string"
    }),
    defineField({
      name: "rating",
      title: "Rating (0-10)",
      type: "number",
      validation: (Rule) => Rule.min(0).max(10)
    }),
    defineField({
      name: "pros",
      title: "Pros",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" }
    }),
    defineField({
      name: "cons",
      title: "Cons",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" }
    }),
    defineField({
      name: "productImage",
      title: "Product image (optional, fallback to Post featured image)",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          validation: (Rule) =>
            Rule.custom((value, context) => {
              const parentImage = context?.parent as any;
              const hasAsset = Boolean(parentImage?.asset);
              if (!hasAsset) return true;
              if (!value || typeof value !== "string" || !value.trim()) return "Alt text is required when an image is set.";
              if (value.trim().length > 160) return "Alt text must be 160 characters or less.";
              return true;
            })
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
    })
  ],
  preview: {
    select: { headline: "headline", media: "productImage" },
    prepare({ headline, media }) {
      return {
        title: headline || "Product Box",
        subtitle: "Landing section",
        media
      };
    }
  }
});

