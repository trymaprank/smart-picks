type SanityRuntimeConfig = {
  projectId: string;
  dataset: string;
  apiVersion: string;
};

export function getSanityConfig(): SanityRuntimeConfig {
  const nodeEnv = typeof process !== "undefined" ? process.env : undefined;

  // Use static env access so Vite can transform safely.
  const projectId = (import.meta.env.SANITY_PROJECT_ID ?? nodeEnv?.SANITY_PROJECT_ID ?? "").trim();
  const dataset = (import.meta.env.SANITY_DATASET ?? nodeEnv?.SANITY_DATASET ?? "").trim();
  const apiVersion = (
    import.meta.env.SANITY_API_VERSION ??
    nodeEnv?.SANITY_API_VERSION ??
    "2024-01-01"
  ).trim();

  return { projectId, dataset, apiVersion };
}

