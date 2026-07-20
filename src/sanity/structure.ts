import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      // ⚙️ Site settings — global chrome (nav, footer, contact) + partners
      S.listItem()
        .title("Site settings")
        .icon(() => "⚙️")
        .child(
          S.list()
            .title("Site settings")
            .items([
              S.listItem()
                .title("General settings")
                .id("siteSettings")
                .child(
                  S.editor()
                    .id("siteSettings")
                    .schemaType("siteSettings")
                    .documentId("siteSettings")
                ),
              S.listItem()
                .title("Partners")
                .schemaType("partner")
                .child(
                  S.documentTypeList("partner")
                    .title("Partners")
                    .defaultOrdering([{ field: "order", direction: "asc" }])
                ),
            ])
        ),

      S.divider(),

      // 📄 Pages — editable site pages
      S.listItem()
        .title("Pages")
        .icon(() => "📄")
        .child(
          S.list()
            .title("Pages")
            .items([
              S.listItem()
                .title("Home page")
                .id("homePage")
                .child(
                  S.editor()
                    .id("homePage")
                    .schemaType("homePage")
                    .documentId("homePage")
                ),
              S.listItem()
                .title("Stations")
                .schemaType("station")
                .child(
                  S.documentTypeList("station")
                    .title("Stations")
                    .defaultOrdering([{ field: "number", direction: "asc" }])
                ),
            ])
        ),

      S.divider(),

      // 🖼️ Photographs — moderation queue + archive
      S.listItem()
        .title("Photographs")
        .icon(() => "🖼️")
        .child(
          S.list()
            .title("Photographs")
            .items([
              S.listItem()
                .title("⏳ Awaiting approval")
                .icon(() => "⏳")
                .schemaType("photo")
                .child(
                  S.documentTypeList("photo")
                    .title("Awaiting approval")
                    .filter('_type == "photo" && status == "pending"')
                    .defaultOrdering([{ field: "uploadedAt", direction: "desc" }])
                ),
              S.listItem()
                .title("All photographs")
                .schemaType("photo")
                .child(
                  S.documentTypeList("photo")
                    .title("Photographs")
                    .defaultOrdering([{ field: "uploadedAt", direction: "desc" }])
                ),
            ])
        ),

      S.divider(),

      // 📚 Resources
      S.listItem()
        .title("Publications")
        .icon(() => "📚")
        .schemaType("publication")
        .child(
          S.documentTypeList("publication")
            .title("Publications")
            .defaultOrdering([{ field: "order", direction: "asc" }])
        ),
    ]);
