import { defineField, defineType } from "sanity";

export const rawHtmlSection = defineType({
  name: "rawHtmlSection",
  title: "Raw HTML Section",
  type: "object",
  fields: [
    defineField({
      name: "code",
      title: "HTML Code",
      type: "text",
      rows: 10,
      description: "Paste your HTML code here. It will render as-is on the landing page."
    }),
    defineField({
      name: "buttonPosition",
      title: "Get Offer Button Position",
      description: "Where to show the Get Offer button (only if Product Link is set)",
      type: "string",
      options: {
        list: [
          { title: "Top — above HTML content", value: "top" },
          { title: "Middle — between HTML halves", value: "middle" },
          { title: "Bottom — below HTML content", value: "bottom" }
        ],
        layout: "radio"
      },
      initialValue: "bottom"
    })
  ],
  preview: {
    select: { code: "code" },
    prepare({ code }: any) {
      return {
        title: "Raw HTML Section",
        subtitle: typeof code === "string" ? code.slice(0, 80) : ""
      };
    }
  }
});