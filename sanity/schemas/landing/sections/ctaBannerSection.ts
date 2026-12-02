import { defineField, defineType } from "sanity";
import { portableTextOf } from "../../shared/portableText";

const imageStyleOptions = [
  { title: "Rounded", value: "rounded" },
  { title: "Shadow", value: "shadow" },
  { title: "Border", value: "border" },
  { title: "Full width", value: "fullWidth" }
];

export const ctaBannerSection = defineType({
  name: "ctaBannerSection",
  title: "CTA Banner Section",
  type: "object",
  fields: [
    defineField({ name: "headline", title: "Headline", type: "string" }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: portableTextOf
    }),
    defineField({
      name: "backgroundImage",
      title: "Background image (optional)",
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
      options: { list: imageStyleOptions }
    }),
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
      return { title: headline || "CTA Banner", subtitle: "Landing section" };
    }
  }
});

