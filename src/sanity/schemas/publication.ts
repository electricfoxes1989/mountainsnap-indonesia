import { defineField, defineType } from "sanity";

export const publication = defineType({
  name: "publication",
  title: "Publication",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Reference (authors, year, title)",
      type: "text",
      rows: 3,
      validation: (r) => r.required(),
      description:
        "Recommended format: “Name A. et al. (Year) — Publication title.”",
    }),
    defineField({
      name: "url",
      title: "Link (optional)",
      type: "url",
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      description: "Lower = higher in the list.",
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
    select: { title: "title", order: "order" },
    prepare: ({ title, order }) => ({
      title: title?.slice(0, 80) ?? "Publication",
      subtitle: order != null ? `#${order}` : undefined,
    }),
  },
});
