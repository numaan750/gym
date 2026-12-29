import { getRequestSiteUrl } from "@/lib/request-site-url";

export default async function robots() {
  const siteUrl = await getRequestSiteUrl();

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", siteUrl).href,
  };
}
