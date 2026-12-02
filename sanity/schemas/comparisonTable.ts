import { defineField, defineType } from "sanity";

export const comparisonTable = defineType({
  name: "comparisonTable",
  title: "Comparison Table",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().max(120)
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "post",
      title: "Related Post",
      type: "reference",
      to: [{ type: "post" }]
    }),
    defineField({
      name: "products",
      title: "Products",
      type: "array",
      of: [{ type: "reference", to: [{ type: "product" }] }],
      validation: (Rule) => Rule.required().min(2)
    }),
    defineField({
      name: "rows",
      title: "Rows",
      type: "array",
      of: [
        {
          type: "object",
          name: "comparisonRow",
          fields: [
            defineField({
              name: "label",
              title: "Row label",
              type: "string",
              validation: (Rule) => Rule.required()
            }),
            defineField({
              name: "values",
              title: "Values (one per product)",
              type: "array",
              of: [{ type: "string" }],
              options: { layout: "tags" }
            })
          ]
        }
      ]
    })
  ]
});

