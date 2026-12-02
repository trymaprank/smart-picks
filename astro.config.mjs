import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  output: "static",
  site: "https://automationservice.shop",
  trailingSlash: "always",
  // Single sitemap: src/pages/sitemap.xml.ts (referenced in robots.txt)
  integrations: [tailwind()],
  build: {
    compressHTML: true
  }
});