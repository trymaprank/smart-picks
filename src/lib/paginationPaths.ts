/** Grid cards per listing page. */
export const BLOG_POSTS_PER_PAGE = 12;

const PURE_NUMERIC_SLUG = /^\d+$/;

/** Slugs that must not be used for articles (they collide with routes). */
export function isReservedArticleSlug(slug: string): boolean {
  const s = slug.trim();
  if (!s) return true;
  if (PURE_NUMERIC_SLUG.test(s)) return true;
  if (s === "page" || s === "index") return true;
  return false;
}

export function filterArticleSlugs<T extends { slug?: string | null }>(rows: T[]): T[] {
  return rows.filter((row) => {
    const slug = String(row.slug ?? "").trim();
    return slug && !isReservedArticleSlug(slug);
  });
}

export function getBlogListPagePath(page: number): string {
  if (page <= 1) return "/blog/";
  return `/blog/page/${page}/`;
}

export function getBlogListCanonicalUrl(siteUrl: string, page: number): string {
  return `${siteUrl.replace(/\/$/, "")}${getBlogListPagePath(page)}`;
}

export function getBlogListPageCount(postCount: number): number {
  return Math.max(1, Math.ceil(postCount / BLOG_POSTS_PER_PAGE));
}

export function sliceBlogPosts<T>(posts: T[], page: number): T[] {
  const start = (page - 1) * BLOG_POSTS_PER_PAGE;
  return posts.slice(start, start + BLOG_POSTS_PER_PAGE);
}

export function getBlogListMetaDescription(page: number, lastPage: number): string {
  if (page <= 1) {
    return "Browse expert product reviews, in-depth comparisons, and buying guides at Automation Service. Find the best products across every category with honest, data-driven analysis.";
  }
  return `Product reviews and buying guides — page ${page} of ${lastPage}. More comparisons and expert picks from the Automation Service blog.`;
}

export function getPageNumbers(current: number, total: number): (number | "...")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "...")[] = [];
  pages.push(1);
  if (current > 3) pages.push("...");
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    pages.push(i);
  }
  if (current < total - 2) pages.push("...");
  pages.push(total);
  return pages;
}
