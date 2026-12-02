import rss from "@astrojs/rss";
import { getLatestPosts } from "../lib/sanity.client";

export const prerender = true;

export async function GET({ site }: { site?: string }) {
  const siteUrl = site ?? process.env.SITE ?? "https://example.com";
  let posts: any[] = [];

  try {
    posts = await getLatestPosts(20);
  } catch (error) {
    console.error("[rss.xml] Falling back to empty feed:", error);
  }

  return rss({
    title: "Automation Service - Reviews & Comparisons",
    description: "Latest product reviews and comparison guides.",
    site: siteUrl,
    items: posts.map((p: any) => ({
      title: p.title,
      pubDate: p.publishedAt ? new Date(p.publishedAt) : undefined,
      description: p.excerpt,
      link: `${String(site).replace(/\/+$/, "")}/blog/${p.slug}/`
    }))
  });
}

