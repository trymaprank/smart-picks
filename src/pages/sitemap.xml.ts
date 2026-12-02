import {
  getCategoriesForSitemap,
  getPostsForSitemap,
  getLandingSlugs,
  getNewsSlugs,
  getAllNewsList,
  getAllPostsList,
} from "../lib/sanity.client";
import {
  NEWS_FEATURED_BLOCK_SIZE,
  filterArticleSlugs,
  getBlogListPageCount,
  getBlogListCanonicalUrl,
  getNewsGridPageCount,
  getNewsListCanonicalUrl,
} from "../lib/paginationPaths";

export const prerender = true;

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const SITE = "https://automationservice.shop";

export async function GET() {
  const urls: Array<{
    loc: string;
    lastmod?: string;
    changefreq?: string;
    priority?: string;
  }> = [];

  urls.push({ loc: `${SITE}/`, changefreq: "daily", priority: "1.0" });
  urls.push({ loc: `${SITE}/blog/`, changefreq: "daily", priority: "0.9" });
  urls.push({ loc: `${SITE}/news/`, changefreq: "daily", priority: "0.9" });
  urls.push({ loc: `${SITE}/category/`, changefreq: "weekly", priority: "0.8" });
  urls.push({ loc: `${SITE}/about/`, changefreq: "monthly", priority: "0.5" });
  urls.push({ loc: `${SITE}/contact/`, changefreq: "monthly", priority: "0.5" });
  urls.push({ loc: `${SITE}/privacy-policy/`, changefreq: "yearly", priority: "0.3" });
  urls.push({ loc: `${SITE}/terms-and-conditions/`, changefreq: "yearly", priority: "0.3" });
  urls.push({ loc: `${SITE}/affiliate-disclosure/`, changefreq: "yearly", priority: "0.3" });

  try {
    const [categories, posts, landings, newsSlugs, allNewsItems, allPostItems] =
      await Promise.all([
        getCategoriesForSitemap(),
        getPostsForSitemap(),
        getLandingSlugs(),
        getNewsSlugs(),
        getAllNewsList(),
        getAllPostsList(),
      ]);

    for (const c of categories) {
      urls.push({
        loc: `${SITE}/category/${c.slug}/`,
        changefreq: "weekly",
        priority: "0.7",
      });
    }

    for (const p of posts) {
      const lastmod = p.publishedAt
        ? new Date(p.publishedAt).toISOString()
        : undefined;
      urls.push({
        loc: `${SITE}/blog/${p.slug}/`,
        lastmod,
        changefreq: "monthly",
        priority: "0.8",
      });
    }

    const totalBlogPages = getBlogListPageCount(allPostItems.length);
    for (let page = 2; page <= totalBlogPages; page++) {
      urls.push({
        loc: getBlogListCanonicalUrl(SITE, page),
        changefreq: "weekly",
        priority: "0.6",
      });
    }

    for (const n of filterArticleSlugs(newsSlugs)) {
      const slug = String(n.slug ?? "").trim();
      urls.push({
        loc: `${SITE}/news/${slug}/`,
        changefreq: "never",
        priority: "0.6",
      });
    }

    const gridNewsCount = Math.max(0, allNewsItems.length - NEWS_FEATURED_BLOCK_SIZE);
    const totalNewsPages = getNewsGridPageCount(gridNewsCount);
    for (let page = 2; page <= totalNewsPages; page++) {
      urls.push({
        loc: getNewsListCanonicalUrl(SITE, page),
        changefreq: "daily",
        priority: "0.7",
      });
    }

    for (const l of landings) {
      const slug = String(l.slug ?? "").trim();
      if (!slug) continue;
      urls.push({ loc: `${SITE}/${slug}/` });
    }
  } catch (error) {
    console.error("[sitemap.xml] Falling back to static URLs:", error);
  }

  const urlset = urls
    .map((u) => {
      let entry = `<url><loc>${escapeXml(u.loc)}</loc>`;
      if (u.lastmod) entry += `<lastmod>${escapeXml(u.lastmod)}</lastmod>`;
      if (u.changefreq) entry += `<changefreq>${u.changefreq}</changefreq>`;
      if (u.priority) entry += `<priority>${u.priority}</priority>`;
      entry += `</url>`;
      return entry;
    })
    .join("");

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlset}</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
