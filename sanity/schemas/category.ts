import { defineField, defineType } from "sanity";

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().max(80)
    }),
    defineField({
      name: "slug",
      title: "Slug (URL — DO NOT CHANGE)",
      type: "slug",
      readOnly: true,
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "metaTitle",
      title: "Meta Title (Google)",
      description: "Shown in Google search results. Max 60 characters.",
      type: "string",
      validation: (Rule) => Rule.max(60)
    }),
    defineField({
      name: "metaDescription",
      title: "Meta Description (Google)",
      description: "Shown in Google search snippet. Max 160 characters.",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.max(160)
    }),
    defineField({
      name: "description",
      title: "Page Description (Users see this on the page)",
      description: "Supports H2, H3, bold, italic. Shown visibly on the category page.",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H2", value: "h2" },
            { title: "H3", value: "h3" }
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" }
            ]
          }
        }
      ]
    })
  ]
});