import { getBlogPosts } from "@/lib/blogs";
import { getHomePath } from "@/lib/home-seo";
import { localeCodes } from "@/lib/home-translations";
import { getRequestSiteUrl } from "@/lib/request-site-url";

export default async function sitemap() {
  const siteUrl = await getRequestSiteUrl();
  const paths = [
    ...localeCodes.map(getHomePath),
    "/blog",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cookie-policy",
    "/health-disclaimer",
  ];

  try {
    const posts = await getBlogPosts();
    for (const { slug } of posts) {
      paths.push(`/blog/${encodeURIComponent(slug)}`);
    }
  } catch (error) {
    console.error("Could not load blog URLs for the sitemap:", error);
  }

  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
