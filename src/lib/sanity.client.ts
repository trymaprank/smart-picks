import { createClient } from "@sanity/client";
import { getSanityConfig } from "./env";

function requireSanityConfig() {
  const { projectId, dataset, apiVersion } = getSanityConfig();
  return { projectId, dataset, apiVersion };
}

const { projectId, dataset, apiVersion } = requireSanityConfig();
const hasRealSanityConfig = Boolean(projectId && dataset);

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true
});

const postProjection = `
  {
    _id,
    _updatedAt,
    title,
    "slug": slug.current,
    metaTitle,
    metaDescription,
    excerpt,
    featuredImage,
    content,
    category->{ _id, title, "slug": slug.current },
    tags[]->{ _id, title, "slug": slug.current },
    rating,
    pros,
    cons,
    productLink,
    isFeatured,
    publishedAt,
    pageType,
    faqs[]{ question, answer },
    sidebarAdHtml,
    showToc
  }
`;

export async function getLatestPosts(limit = 10) {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(
    `*[_type == "post" && coalesce(pageType, "post") != "landing"] | order(coalesce(publishedAt, _createdAt) desc) [0...$limit] ${postProjection}`,
    { limit }
  );
}

export async function getFeaturedPost() {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(
    `*[_type == "post" && coalesce(pageType, "post") != "landing" && isFeatured == true] | order(coalesce(publishedAt, _createdAt) desc) [0..0] ${postProjection}`
  );
}

export async function getPostBySlug(slug: string) {
  if (!hasRealSanityConfig) return null;
  return sanityClient.fetch(
    `*[_type == "post" && coalesce(pageType, "post") != "landing" && slug.current == $slug][0] ${postProjection}`,
    { slug }
  );
}

export async function getPostsByCategory(categorySlug: string) {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(
    `*[_type == "post" && coalesce(pageType, "post") != "landing" && category->slug.current == $categorySlug] | order(coalesce(publishedAt, _createdAt) desc) ${postProjection}`,
    { categorySlug }
  );
}

export async function getRelatedPosts(args: {
  categorySlug: string;
  tagSlugs: string[];
  excludeSlug: string;
  limit?: number;
}) {
  if (!hasRealSanityConfig) return [];
  const { categorySlug, tagSlugs, excludeSlug, limit = 6 } = args;
  return sanityClient.fetch(
    `*[_type == "post" && coalesce(pageType, "post") != "landing" && slug.current != $excludeSlug && (category->slug.current == $categorySlug || tags[]->slug.current in $tagSlugs)]
      | order(
        (category->slug.current == $categorySlug) desc,
        count(tags[]->slug.current in $tagSlugs) desc,
        publishedAt desc
      )
      [0...$limit]
      ${postProjection}`,
    { categorySlug, tagSlugs, excludeSlug, limit }
  );
}

export async function getAllCategories() {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(
    `*[_type == "category"] | order(title asc){
      _id,
      title,
      "slug": slug.current,
      metaTitle,
      metaDescription,
      description
    }`
  );
}

export async function getCategoryBySlug(slug: string) {
  if (!hasRealSanityConfig) return null;
  return sanityClient.fetch(
    `*[_type == "category" && slug.current == $slug][0]{
      _id,
      title,
      "slug": slug.current,
      metaTitle,
      metaDescription,
      description
    }`,
    { slug }
  );
}

export async function getCategorySlugs() {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(`*[_type == "category"]{ "slug": slug.current }`);
}

export async function getCategoriesForSitemap() {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(`*[_type == "category"]{ "slug": slug.current }`);
}

export async function getPostSlugs() {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(`*[_type == "post" && coalesce(pageType, "post") != "landing"]{ "slug": slug.current }`);
}

export async function getPostsForSitemap() {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(
    `*[_type == "post" && coalesce(pageType, "post") != "landing"]{ "slug": slug.current, publishedAt }`
  );
}

// ── Site Settings (homepage ads) ─────────────────────────────────────────────
export async function getSiteSettings() {
  if (!hasRealSanityConfig) return null;
  return sanityClient.fetch(
    `*[_type == "siteSettings"][0]{
      homepageNativeBannerHtml,
      homepageSmartLinkHtml,
      homepagePopunderHtml
    }`
  );
}
// ─────────────────────────────────────────────────────────────────────────────

const landingProjection = `
  {
    _id,
    title,
    "slug": slug.current,
    metaTitle,
    metaDescription,
    productLink,
    featuredImage,
    themePreset,
    backgroundColor,
    textColor,
    buttonColor,
    sectionSpacing,
    textAlignment,
    sections[]{
      _key,
      _type,
      headline,
      subheadline,
      body,
      heroImage,
      image,
      productImage,
      backgroundImage,
      imageStyles,
      imageAlignment,
      showProductCta,
      features[]{ title, description },
      price,
      rating,
      pros,
      cons,
      code,
      faqs[]{ question, answer },
      testimonials[]{ quote, name, role, rating }
    }
  }
`;


// ── News Posts ────────────────────────────────────────────────────────────────
const newsListProjection = `
  {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    featuredImage,
    publishedAt,
    _createdAt
  }
`;

const newsDetailProjection = `
  {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    featuredImage,
    content,
    publishedAt,
    _createdAt,
    metaTitle,
    relatedBlogPost->{ title, "slug": slug.current, excerpt }
  }
`;

export async function getLatestNews(limit = 20) {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(
    `*[_type == "newsPost"] | order(coalesce(publishedAt, _createdAt) desc) [0...$limit] ${newsListProjection}`,
    { limit }
  );
}

/** Listing + pagination — no full article body (keeps builds fast at scale). */
export async function getAllNewsList() {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(
    `*[_type == "newsPost"] | order(coalesce(publishedAt, _createdAt) desc) ${newsListProjection}`
  );
}

/** @deprecated Use getAllNewsList() for indexes; kept for sitemap counts. */
export async function getAllNews() {
  return getAllNewsList();
}
// ─────────────────────────────────────────────────────────────────────────────

export async function getNewsBySlug(slug: string) {
  if (!hasRealSanityConfig) return null;
  return sanityClient.fetch(
    `*[_type == "newsPost" && slug.current == $slug][0] ${newsDetailProjection}`,
    { slug }
  );
}

export async function getNewsSlugs() {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(`*[_type == "newsPost"]{ "slug": slug.current }`);
}

// ── Blog list (no full body) ──────────────────────────────────────────────────
const postListProjection = `
  {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    featuredImage,
    productLink,
    publishedAt,
    category->{ title, "slug": slug.current },
    tags[]->{ slug }
  }
`;

/** Listing + pagination — no full post body. */
export async function getAllPostsList() {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(
    `*[_type == "post" && coalesce(pageType, "post") != "landing"] | order(coalesce(publishedAt, _createdAt) desc) ${postListProjection}`
  );
}

/** @deprecated Use getAllPostsList() for indexes. */
export async function getAllPosts() {
  return getAllPostsList();
}
// ─────────────────────────────────────────────────────────────────────────────

export async function getLandingPageBySlug(slug: string) {
  if (!hasRealSanityConfig) return null;
  return sanityClient.fetch(
    `*[_type == "post" && coalesce(pageType, "post") == "landing" && slug.current == $slug][0] ${landingProjection}`,
    { slug }
  );
}

export async function getLandingSlugs() {
  if (!hasRealSanityConfig) return [];
  return sanityClient.fetch(`*[_type == "post" && coalesce(pageType, "post") == "landing"]{ "slug": slug.current }`);
}

export async function getComparisonTableByPostId(postId: string) {
  if (!hasRealSanityConfig) return null;
  return sanityClient.fetch(
    `*[_type == "comparisonTable" && post._ref == $postId][0]{
      title,
      "slug": slug.current,
      products[]->{ title, "externalUrl": externalUrl },
      rows[]{ label, values }
    }`,
    { postId }
  );
}