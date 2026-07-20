import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "general", title: "General", default: true },
    { name: "navigation", title: "Navigation" },
    { name: "footer", title: "Footer" },
    { name: "contact", title: "Contact" },
  ],
  fields: [
    // — General
    defineField({
      name: "siteName",
      title: "Site name",
      type: "string",
      description: "Shown in the header and footer.",
      group: "general",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "siteDescription",
      title: "Description (footer)",
      type: "localeText",
      description: "Short paragraph shown under the logo in the footer.",
      group: "general",
    }),

    // — Navigation
    defineField({
      name: "navLinks",
      title: "Navigation links",
      type: "array",
      group: "navigation",
      description:
        "Links shown in the header. Use “/#anchor” to point to a section of the home page.",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "label",
              title: "Text",
              type: "localeString",
            },
            {
              name: "href",
              title: "Link",
              type: "string",
              description: "E.g. /#mercantour, /#agung, /#resources",
              validation: (r) => r.required(),
            },
          ],
          preview: {
            select: { title: "label.en", subtitle: "href" },
          },
        },
      ],
    }),

    // — Footer
    defineField({
      name: "footerScienceTitle",
      title: "Block 1 — Title",
      type: "localeString",
      group: "footer",
    }),
    defineField({
      name: "footerScienceLines",
      title: "Block 1 — Lines",
      type: "array",
      of: [{ type: "string" }],
      group: "footer",
      description: "One line per institution / laboratory (not translated).",
    }),
    defineField({
      name: "footerOpenDataTitle",
      title: "Block 2 — Title",
      type: "localeString",
      group: "footer",
    }),
    defineField({
      name: "footerOpenDataText",
      title: "Block 2 — Text",
      type: "localeText",
      group: "footer",
    }),
    defineField({
      name: "footerTagline",
      title: "Bottom line (below copyright)",
      type: "localeString",
      group: "footer",
      description: "E.g. “Mercantour, Alpes-Maritimes · Mount Agung, Bali”",
    }),

    // — Contact
    defineField({ name: "contactName", title: "Name", type: "string", group: "contact" }),
    defineField({ name: "contactRole", title: "Role", type: "localeString", group: "contact" }),
    defineField({ name: "contactEmail", title: "E-mail", type: "string", group: "contact" }),
    defineField({
      name: "contactAffiliation",
      title: "Affiliation",
      type: "text",
      rows: 2,
      group: "contact",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site settings" }),
  },
});
