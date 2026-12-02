import { defineArrayMember, defineField, defineType } from "sanity";

export const testimonialSection = defineType({
  name: "testimonialSection",
  title: "Testimonial Section",
  type: "object",
  fields: [
    defineField({
      name: "headline",
      title: "Headline",
      type: "string"
    }),
    defineField({
      name: "testimonials",
      title: "Testimonials",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "quote", title: "Quote", type: "string" }),
            defineField({ name: "name", title: "Name", type: "string" }),
            defineField({ name: "role", title: "Role", type: "string" }),
            defineField({ name: "rating", title: "Rating (0-10)", type: "number" })
          ]
        })
      ]
    })
  ],
  preview: {
    select: { headline: "headline" },
    prepare({ headline }) {
      return {
        title: headline || "Testimonials",
        subtitle: "Landing section"
      };
    }
  }
});

