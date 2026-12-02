import { defineArrayMember, defineField, defineType } from "sanity";
import { portableTextOf } from "./shared/portableText";

export const post = defineType({
  name: "post",
  title: "Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().max(120)
    }),
    defineField({
      name: "pageType",
      title: "Page Type",
      type: "string",
      options: {
        list: [
          { title: "Post", value: "post" },
          { title: "Landing Page", value: "landing" }
        ],
        layout: "radio"
      },
      initialValue: "post"
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description:
        "Blog posts publish at /blog/{slug}. Landing pages publish at /{slug} (root URL uses the slug value).",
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
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      hidden: ({ document }) => document?.pageType === "landing",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const pageType = context?.document?.pageType ?? "post";
          if (pageType === "landing") return true;
          if (!value || typeof value !== "string" || !value.trim()) return "Excerpt is required for blog posts.";
          return true;
        })
    }),
    defineField({
      name: "metaTitle",
      title: "Meta Title",
      type: "string",
      validation: (Rule) => Rule.required().max(60)
    }),
    defineField({
      name: "metaDescription",
      title: "Meta Description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(160)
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
          validation: (Rule) => Rule.max(160)
        })
      ],
      hidden: ({ document }) => document?.pageType === "landing",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const pageType = context?.document?.pageType ?? "post";
          if (pageType === "landing") return true;
          if (!value) return "Featured image is required for blog posts.";
          return true;
        })
    }),
    defineField({
      name: "content",
      title: "Content",
      type: "array",
      of: portableTextOf,
      hidden: ({ document }) => document?.pageType === "landing",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const pageType = context?.document?.pageType ?? "post";
          if (pageType === "landing") return true;
          if (!Array.isArray(value) || value.length === 0) return "Content is required for blog posts.";
          return true;
        })
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      hidden: ({ document }) => document?.pageType === "landing",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const pageType = context?.document?.pageType ?? "post";
          if (pageType === "landing") return true;
          if (!value) return "Category is required for blog posts.";
          return true;
        })
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "reference", to: [{ type: "tag" }] }],
      hidden: ({ document }) => document?.pageType === "landing"
    }),
    defineField({
      name: "rating",
      title: "Rating (0-10)",
      type: "number",
      validation: (Rule) => Rule.min(0).max(10),
      hidden: ({ document }) => document?.pageType === "landing"
    }),
    defineField({
      name: "pros",
      title: "Pros",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      hidden: ({ document }) => document?.pageType === "landing"
    }),
    defineField({
      name: "cons",
      title: "Cons",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      hidden: ({ document }) => document?.pageType === "landing"
    }),
    defineField({
      name: "productLink",
      title: "Product Link",
      type: "url",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const pageType = context?.document?.pageType ?? "post";
          if (pageType === "landing") {
            // productLink is optional
            return true;
          }
          return true;
        })
    }),
    defineField({
      name: "isFeatured",
      title: "Is Featured",
      type: "boolean",
      initialValue: false,
      hidden: ({ document }) => document?.pageType === "landing"
    }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
      hidden: ({ document }) => document?.pageType === "landing"
    }),
    // ── Show Table of Contents (optional) ────────────────────────────────
    defineField({
      name: "showToc",
      title: "Show Table of Contents",
      type: "boolean",
      initialValue: false,
      hidden: ({ document }) => document?.pageType === "landing",
      description: "Tick to auto-generate a Table of Contents from post headings."
    }),
    // ────────────────────────────────────────────────────────────────────
    // ── Sidebar Ad (optional Raw HTML) ───────────────────────────────────
    defineField({
      name: "sidebarAdHtml",
      title: "Sidebar Ad (HTML)",
      type: "text",
      rows: 6,
      hidden: ({ document }) => document?.pageType === "landing",
      description: "Paste banner ad HTML here. Leave empty to hide the sidebar ad."
    }),
    // ────────────────────────────────────────────────────────────────────
    // ── FAQ (optional) ───────────────────────────────────────────────────
    defineField({
      name: "faqs",
      title: "FAQ",
      type: "array",
      hidden: ({ document }) => document?.pageType === "landing",
      of: [
        {
          type: "object",
          name: "faqItem",
          title: "FAQ Item",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (Rule) => Rule.required()
            }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              rows: 3,
              validation: (Rule) => Rule.required()
            })
          ],
          preview: {
            select: { title: "question" }
          }
        }
      ]
    }),
    // ────────────────────────────────────────────────────────────────────
    defineField({
      name: "sections",
      title: "Landing page sections",
      type: "array",
      hidden: ({ document }) => document?.pageType !== "landing",
      of: [
        defineArrayMember({ type: "heroSection" }),
        defineArrayMember({ type: "featureGridSection" }),
        defineArrayMember({ type: "imageTextSection" }),
        defineArrayMember({ type: "productBoxSection" }),
        defineArrayMember({ type: "faqSection" }),
        defineArrayMember({ type: "testimonialSection" }),
        defineArrayMember({ type: "ctaBannerSection" }),
        defineArrayMember({ type: "finalCtaSection" }),
        defineArrayMember({ type: "rawHtmlSection" })
      ]
    }),
    defineField({
      name: "themePreset",
      title: "Theme preset",
      type: "string",
      hidden: ({ document }) => document?.pageType !== "landing",
      options: {
        list: [
          { title: "Default", value: "default" },
          { title: "Light", value: "light" },
          { title: "Dark", value: "dark" },
          { title: "Promo", value: "promo" },
          { title: "Sale", value: "sale" },
          { title: "Launch", value: "launch" }
        ],
        layout: "radio"
      },
      initialValue: "default"
    }),
    defineField({
      name: "backgroundColor",
      title: "Background color preset",
      type: "string",
      hidden: ({ document }) => document?.pageType !== "landing",
      options: {
        list: [
          { title: "White", value: "white" },
          { title: "Light gray", value: "lightGray" },
          { title: "Dark", value: "dark" },
          { title: "Blue", value: "blue" },
          { title: "Gradient", value: "gradient" }
        ]
      },
      initialValue: "gradient"
    }),
    defineField({
      name: "textColor",
      title: "Text color preset",
      type: "string",
      hidden: ({ document }) => document?.pageType !== "landing",
      options: {
        list: [
          { title: "Light", value: "light" },
          { title: "Dark", value: "dark" },
          { title: "Blue", value: "blue" }
        ]
      },
      initialValue: "light"
    }),
    defineField({
      name: "buttonColor",
      title: "Button color preset",
      type: "string",
      hidden: ({ document }) => document?.pageType !== "landing",
      options: {
        list: [
          { title: "Blue", value: "blue" },
          { title: "Dark", value: "dark" },
          { title: "Gradient", value: "gradient" }
        ]
      },
      initialValue: "blue"
    }),
    defineField({
      name: "sectionSpacing",
      title: "Section spacing",
      type: "string",
      hidden: ({ document }) => document?.pageType !== "landing",
      options: {
        list: [
          { title: "Compact", value: "compact" },
          { title: "Normal", value: "normal" },
          { title: "Spacious", value: "spacious" }
        ]
      },
      initialValue: "normal"
    }),
    defineField({
      name: "textAlignment",
      title: "Text alignment",
      type: "string",
      hidden: ({ document }) => document?.pageType !== "landing",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Center", value: "center" },
          { title: "Right", value: "right" }
        ],
        layout: "radio"
      },
      initialValue: "left"
    })
  ],
  preview: {
    select: {
      title: "title",
      slug: "slug.current",
      pageType: "pageType",
      media: "featuredImage"
    },
    prepare({ title, slug, pageType, media }) {
      const resolvedSlug = slug ? String(slug) : "";
      const path = pageType === "landing" ? `/${resolvedSlug}` : `/blog/${resolvedSlug}`;
      const kind = pageType === "landing" ? "Landing page" : "Blog post";
      const subtitle = resolvedSlug ? `${kind} • ${path}` : kind;
      return { title: title || "Untitled", subtitle, media };
    }
  }
});