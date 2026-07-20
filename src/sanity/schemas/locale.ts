import { defineField, defineType } from "sanity";

// Bilingual field types — every localized field stores { en, id }.
// The frontend falls back to English when an Indonesian value is missing.

export const localeString = defineType({
  name: "localeString",
  title: "Localized string",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "string" }),
    defineField({ name: "id", title: "Indonesian", type: "string" }),
  ],
});

export const localeText = defineType({
  name: "localeText",
  title: "Localized text",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "text", rows: 6 }),
    defineField({ name: "id", title: "Indonesian", type: "text", rows: 6 }),
  ],
});
