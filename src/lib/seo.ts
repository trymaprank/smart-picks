/** Site origin without trailing slash. */
export function getSiteUrl(site?: URL | string): string {
  const raw = site ? String(site) : "https://automationservice.shop";
  return raw.replace(/\/+$/, "");
}

/** Build a canonical URL with exactly one trailing slash on non-root paths. */
export function buildCanonicalUrl(site: URL | string | undefined, pathname: string): string {
  const base = getSiteUrl(site);
  let path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  path = path.replace(/\/{2,}/g, "/");
  if (path !== "/" && !path.endsWith("/")) {
    path = `${path}/`;
  }
  return `${base}${path}`;
}

/** Normalize any canonical URL (fix double slashes, enforce trailing slash). */
export function normalizeCanonicalUrl(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const u = new URL(url);
    u.pathname = u.pathname.replace(/\/{2,}/g, "/");
    if (u.pathname !== "/" && !u.pathname.endsWith("/")) {
      u.pathname = `${u.pathname}/`;
    }
    return u.href;
  } catch {
    return url;
  }
}
