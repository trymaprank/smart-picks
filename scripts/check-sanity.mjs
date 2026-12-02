import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "iidt9efa",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false
});

const posts = await client.fetch(
  '*[_type == "post"]{title, "slug": slug.current, publishedAt}[0...10]'
);

console.log("posts_count:", posts.length);
for (const p of posts) {
  console.log(`- ${p.slug} | ${p.title} | ${p.publishedAt ?? "no-date"}`);
}

