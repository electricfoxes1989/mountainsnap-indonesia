import { defineField, defineType } from "sanity";

export const partner = defineType({
  name: "partner",
  title: "Partner",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Full name",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "shortName",
      title: "Short name (displayed)",
      type: "string",
      description: "Shown in the partners strip on the home page.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "logo",
      title: "Logo (optional)",
      type: "image",
      options: { hotspot: false },
    }),
    defineField({
      name: "url",
      title: "Website (optional)",
      type: "url",
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      description: "Lower = further left.",
      initialValue: 100,
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "shortName", subtitle: "name", media: "logo" },
  },
});
