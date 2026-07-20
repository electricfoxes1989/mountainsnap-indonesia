import { defineField, defineType } from "sanity";

export const station = defineType({
  name: "station",
  title: "Station",
  type: "document",
  fields: [
    defineField({
      name: "number",
      title: "Station number",
      type: "number",
      validation: (r) => r.required().integer().positive(),
    }),
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      description: "Place name — shown identically in both languages.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      description: "Used in the URL: /station/[slug]. Usually the number.",
      options: { source: (doc) => String(doc.number ?? "") },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "Place name — shown identically in both languages.",
    }),
    defineField({ name: "altitude", title: "Altitude", type: "string" }),
    defineField({ name: "bearing", title: "Bearing", type: "localeString" }),
    defineField({
      name: "description",
      title: "Description",
      type: "localeText",
    }),
    defineField({
      name: "pedagogicalText",
      title: "Educational text (observed phenomenon)",
      type: "localeText",
    }),
    defineField({
      name: "heroImage",
      title: "Header image",
      type: "image",
      options: { hotspot: true },
    }),
  ],
  orderings: [
    {
      title: "Station number",
      name: "numberAsc",
      by: [{ field: "number", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "location", number: "number", media: "heroImage" },
    prepare({ title, subtitle, number, media }) {
      return {
        title: `${String(number ?? "?").padStart(2, "0")} · ${title ?? "Untitled"}`,
        subtitle,
        media,
      };
    },
  },
});
