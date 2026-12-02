import { defineField, defineType } from "sanity";

export const newsPost = defineType({
  name: "newsPost",
  title: "News Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Headline",
      type: "string",
      validation: (Rule) => Rule.required().max(120)
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
        slugify: (input: string) =>
          input
            .toLowerCase()
            .trim()
            .split(/\s+/)
            .slice(0, 5)
            .join("-")
            .replace(/[^a-z0-9-]/g, "")
      },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "metaTitle",
      title: "Meta Title",
      description: "Leave blank to use Headline. Max 60 characters.",
      type: "string",
      validation: (Rule) => Rule.max(60)
    }),
    defineField({
      name: "excerpt",
      title: "Summary / Meta Description",
      description: "1-2 sentences. Used on news cards AND as meta description for Google.",
      type: "text",
      rows: 2,
      validation: (Rule) => Rule.required().max(200)
    }),
    defineField({
      name: "featuredImage",
      title: "Featured Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (Rule) => Rule.required()
        })
      ],
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H2", value: "h2" },
            { title: "H3", value: "h3" },
            { title: "Quote", value: "blockquote" }
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" }
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [
                  { name: "href", type: "url", title: "URL" },
                  { name: "blank", type: "boolean", title: "Open in new tab", initialValue: true }
                ]
              }
            ]
          }
        },
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", type: "string", title: "Alt Text" }]
        },
        {
          name: "rawHtml",
          title: "Raw HTML Block",
          type: "object",
          fields: [
            {
              name: "code",
              title: "HTML Code",
              type: "text",
              rows: 6,
              description: "Paste any HTML here — embeds, iframes, custom blocks"
            }
          ],
          preview: {
            select: { code: "code" },
            prepare({ code }: { code: string }) {
              return { title: "HTML Block", subtitle: code?.slice(0, 60) }
            }
          }
        }
      ]
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      initialValue: () => new Date().toISOString()
    }),
    defineField({
      name: "relatedBlogPost",
      title: "Related Blog Post",
      description: "Link to a relevant product review — shown at the bottom of the news article to drive affiliate traffic.",
      type: "reference",
      to: [{ type: "post" }]
    })
  ],
  orderings: [
    {
      title: "Newest First",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }]
    }
  ],
  preview: {
    select: { title: "title", media: "featuredImage" }
  }
});