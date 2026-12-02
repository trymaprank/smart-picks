import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  __experimental_actions: ["update", "publish"],
  fields: [
    defineField({
      name: "title",
      title: "Site Title",
      type: "string",
      initialValue: "Smart Picks"
    }),
    // ── Homepage Ad Sections ─────────────────────────────────────────────
    defineField({
      name: "homepageNativeBannerHtml",
      title: "Homepage — Native Banner Ad (HTML)",
      type: "text",
      rows: 6,
      description: "Paste Native Banner ad HTML here. Leave empty to hide."
    }),
    defineField({
      name: "homepageSmartLinkHtml",
      title: "Homepage — Smart Link Ad (HTML)",
      type: "text",
      rows: 6,
      description: "Paste Smart Link ad HTML here. Leave empty to hide."
    }),
    defineField({
      name: "homepagePopunderHtml",
      title: "Homepage — Pop-under Ad (HTML)",
      type: "text",
      rows: 6,
      description: "Paste Pop-under ad HTML here. Leave empty to hide."
    })
    // ────────────────────────────────────────────────────────────────────
  ],
  preview: {
    prepare() {
      return { title: "Site Settings" };
    }
  }
});