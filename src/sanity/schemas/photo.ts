import { defineField, defineType } from "sanity";

export const photo = defineType({
  name: "photo",
  title: "Photograph",
  type: "document",
  fields: [
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      initialValue: "pending",
      options: {
        list: [
          { value: "pending", title: "Awaiting approval" },
          { value: "approved", title: "Approved — published" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "station",
      title: "Station",
      type: "reference",
      to: [{ type: "station" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: false },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "takenAt",
      title: "Date taken",
      type: "datetime",
      description: "From EXIF metadata when available, otherwise the upload date.",
    }),
    defineField({
      name: "uploadedAt",
      title: "Upload date",
      type: "datetime",
      readOnly: true,
    }),
    defineField({
      name: "exif",
      title: "EXIF metadata (scientific analysis)",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        { name: "dateTimeOriginal", title: "Original date", type: "string" },
        { name: "latitude", title: "Latitude", type: "number" },
        { name: "longitude", title: "Longitude", type: "number" },
        { name: "make", title: "Camera make", type: "string" },
        { name: "model", title: "Camera model", type: "string" },
      ],
    }),
  ],
  orderings: [
    {
      title: "Most recent",
      name: "takenAtDesc",
      by: [{ field: "takenAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      stationName: "station.name",
      takenAt: "takenAt",
      media: "image",
      status: "status",
    },
    prepare({ stationName, takenAt, media, status }) {
      const date = takenAt
        ? new Date(takenAt).toLocaleDateString("en-GB")
        : "Unknown date";
      const badge = status === "approved" ? "✓" : "⏳";
      return {
        title: `${badge} ${stationName ?? "Photograph"}`,
        subtitle: date,
        media,
      };
    },
  },
});
