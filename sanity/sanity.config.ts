import { defineConfig } from "sanity";
import { deskTool } from "sanity/desk";

import schemas from "./schemas";

export default defineConfig({
  name: "default",
  title: "Smart Picks Sanity Studio",
  projectId: process.env.SANITY_PROJECT_ID || "",
  dataset: process.env.SANITY_DATASET || "production",
  apiVersion: process.env.SANITY_API_VERSION || "2024-01-01",
  basePath: "/studio",
  plugins: [deskTool()],
  schema: {
    types: schemas
  }
});

