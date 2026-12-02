import { defineArrayMember, defineField } from "sanity";

export const portableTextOf = [
  defineArrayMember({
    type: "block",
    styles: [
      { title: "Normal", value: "normal" },
      { title: "Heading 1", value: "h1" },
      { title: "Heading 2", value: "h2" },
      { title: "Heading 3", value: "h3" },
      { title: "Heading 4", value: "h4" },
      { title: "Quote", value: "blockquote" }
    ],
    lists: [
      { title: "Bullet List", value: "bullet" },
      { title: "Number List", value: "number" }
    ],
    marks: {
      decorators: [
        { title: "Strong", value: "strong" },
        { title: "Emphasis", value: "em" }
      ],
      annotations: [{ type: "link" }]
    }
  }),
  defineArrayMember({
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
  // ── Custom Table Block ───────────────────────────────────────────────────
  defineArrayMember({
    type: "object",
    name: "table",
    title: "Table",
    fields: [
      defineField({
        name: "caption",
        title: "Caption (optional)",
        type: "string"
      }),
      defineField({
        name: "headerRow",
        title: "Header Row",
        type: "array",
        of: [{ type: "string" }],
        description: "Column headers — add one per column"
      }),
      defineField({
        name: "rows",
        title: "Rows",
        type: "array",
        of: [
          {
            type: "object",
            name: "tableRow",
            title: "Row",
            fields: [
              defineField({
                name: "cells",
                title: "Cells",
                type: "array",
                of: [{ type: "string" }]
              })
            ],
            preview: {
              select: { cells: "cells" },
              prepare({ cells }: any) {
                return { title: Array.isArray(cells) ? cells.join(" | ") : "Row" };
              }
            }
          }
        ]
      })
    ],
    preview: {
      select: { caption: "caption", headerRow: "headerRow" },
      prepare({ caption, headerRow }: any) {
        return {
          title: caption || "Table",
          subtitle: Array.isArray(headerRow) ? headerRow.join(" | ") : ""
        };
      }
    }
  }),
  // ── Raw HTML Block ───────────────────────────────────────────────────────
  defineArrayMember({
    type: "object",
    name: "rawHtml",
    title: "Raw HTML",
    fields: [
      defineField({
        name: "code",
        title: "HTML Code",
        type: "text",
        rows: 8,
        description: "Paste your HTML code here. It will render as-is on the page."
      })
    ],
    preview: {
      select: { code: "code" },
      prepare({ code }: any) {
        return {
          title: "Raw HTML",
          subtitle: typeof code === "string" ? code.slice(0, 60) : ""
        };
      }
    }
  })
  // ────────────────────────────────────────────────────────────────────────
];