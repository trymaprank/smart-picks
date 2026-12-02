import { defineField, defineType } from "sanity";
import { LinkIcon } from "@sanity/icons";

export const link = defineType({
  name: "link",
  title: "Link",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "href",
      title: "URL",
      type: "url",
      validation: (Rule) => Rule.required()
    })
  ]
});
