import { defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Home page",
  type: "document",
  groups: [
    { name: "hero", title: "Hero" },
    { name: "project", title: "The project" },
    { name: "howItWorks", title: "Observe / Snap / Share" },
    { name: "agung", title: "Mount Agung" },
  ],
  fields: [
    // — Hero
    defineField({
      name: "heroTitle",
      title: "Main title",
      type: "string",
      group: "hero",
      description: "Brand name — shown identically in both languages.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "heroTagline",
      title: "Tagline (italic text)",
      type: "localeText",
      group: "hero",
    }),
    defineField({
      name: "heroImage",
      title: "Background image (hero)",
      type: "image",
      options: { hotspot: true },
      group: "hero",
      description: "Full-page landscape photo. Landscape format recommended.",
    }),
    defineField({
      name: "heroCtaPrimary",
      title: "Primary button — text",
      type: "localeString",
      group: "hero",
    }),
    defineField({
      name: "heroCtaSecondary",
      title: "Secondary button — text",
      type: "localeString",
      group: "hero",
    }),

    // — Project
    defineField({
      name: "projectTitle",
      title: "Section title",
      type: "localeText",
      group: "project",
    }),
    defineField({
      name: "projectBody",
      title: "Project text",
      type: "localeText",
      description: "Separate paragraphs with an empty line (press Enter twice).",
      group: "project",
    }),
    defineField({
      name: "projectImage",
      title: "Project image",
      type: "image",
      options: { hotspot: true },
      group: "project",
      description:
        "Click the area below (or drag a file onto it) to upload an image illustrating the project — fieldwork, landscape, observation station. It appears below the text. Landscape format recommended, ideal width ≥ 1600 px. Tip: after uploading, move the crop point to the most important part of the image. Don't forget to click “Publish” in the top right.",
    }),

    // — How it works
    defineField({
      name: "howItWorksImage",
      title: "Image (left side)",
      type: "image",
      options: { hotspot: true },
      group: "howItWorks",
    }),
    defineField({
      name: "howItWorksSteps",
      title: "Steps",
      type: "array",
      group: "howItWorks",
      validation: (r) => r.length(3).error("Exactly 3 steps are required."),
      of: [
        {
          type: "object",
          fields: [
            { name: "number", title: "Number", type: "string", validation: (r) => r.required() },
            { name: "title", title: "Title", type: "localeString" },
            { name: "body", title: "Description", type: "localeText" },
          ],
          preview: {
            select: { title: "title.en", subtitle: "number" },
            prepare: ({ title, subtitle }) => ({ title, subtitle: `Step ${subtitle}` }),
          },
        },
      ],
    }),

    // — Mount Agung
    defineField({
      name: "agungTitle",
      title: "Title",
      type: "localeString",
      group: "agung",
    }),
    defineField({
      name: "agungBody",
      title: "Text",
      type: "localeText",
      group: "agung",
    }),
    defineField({
      name: "agungStatus",
      title: "Label (badge)",
      type: "localeString",
      description: "E.g. “Stations coming soon”",
      group: "agung",
    }),
  ],
  preview: {
    select: { title: "heroTitle" },
    prepare: ({ title }) => ({ title: title || "Home page" }),
  },
});
