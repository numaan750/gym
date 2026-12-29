import sanitizeHtml from "sanitize-html";
import { cacheLife, cacheTag } from "next/cache";

export const BLOG_POSTS_CACHE_TAG = "liftplan-blog-posts";

function text(value, fallback = "") {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function formatDate(value) {
  if (!value) return { date: "", dateTime: "" };

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return { date: "", dateTime: "" };

  return {
    date: new Intl.DateTimeFormat("en", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date),
    dateTime: date.toISOString(),
  };
}

export function sanitizeBlogHtml(value) {
  return sanitizeHtml(text(value), {
    allowedTags: [
      "p",
      "br",
      "strong",
      "b",
      "em",
      "i",
      "u",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "ul",
      "ol",
      "li",
      "blockquote",
      "a",
      "img",
      "figure",
      "figcaption",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
      "pre",
      "code",
      "div",
      "span",
      "iframe",
      "details",
      "summary",
      "section",
      "article",
      "aside",
    ],
    allowedAttributes: {
      "*": ["class", "id", "data-video-id", "data-upload-date", "data-section", "data-source-label"],
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading", "decoding"],
      iframe: [
        "src",
        "title",
        "width",
        "height",
        "loading",
        "allow",
        "allowfullscreen",
        "frameborder",
      ],
      div: ["style"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowedSchemesAppliedToAttributes: ["href", "src"],
    allowProtocolRelative: false,
  });
}

function stripHtmlTags(value) {
  return text(
    value
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/\s+/g, " "),
  );
}

function normalizeFaqItems(value) {
  const items = Array.isArray(value)
    ? value
    : Array.isArray(value?.items)
      ? value.items
      : value && typeof value === "object"
        ? [value]
        : [];

  return items
    .map((item) => {
      const question = stripHtmlTags(
        text(item?.question || item?.title || item?.name),
      );
      const answer = sanitizeBlogHtml(
        text(item?.answer || item?.content || item?.text),
      ).trim();
      return question && answer ? { question, answer } : null;
    })
    .filter(Boolean);
}

export function extractBlogFaqs(html, structuredFaqs) {
  const source = text(html);
  const providedItems = normalizeFaqItems(structuredFaqs);
  if (!source) return { html: "", items: providedItems };

  const faqMatch = source.match(
    /<h2[^>]*>\s*(?:Frequently Asked Questions|FAQs?)\s*<\/h2>/i,
  );
  if (!faqMatch) return { html: source, items: providedItems };

  const faqStart = faqMatch.index;
  const faqContentStart = faqStart + faqMatch[0].length;
  const nextHeading = source.slice(faqContentStart).search(/<h2[^>]*>/i);
  const relatedSection = source
    .slice(faqContentStart)
    .search(/<div[^>]+class=["'][^"']*related-articles-section[^"']*["']/i);

  let faqEnd = source.length;
  if (nextHeading >= 0) {
    faqEnd = faqContentStart + nextHeading;
  }
  if (relatedSection >= 0) {
    const relatedEnd = faqContentStart + relatedSection;
    faqEnd = Math.min(faqEnd, relatedEnd);
  }

  let faqHtml = source.slice(faqContentStart, faqEnd);
  faqHtml = faqHtml.replace(
    /^(\s*<p[^>]*>[\s\S]*?<\/p>\s*)+/i,
    "",
  );

  const questionPattern =
    /<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3[^>]*>|$)/gi;
  const items = [];
  let match;

  while ((match = questionPattern.exec(faqHtml)) !== null) {
    const question = stripHtmlTags(match[1]);
    const answer = sanitizeBlogHtml(match[2]).trim();
    if (question && answer) items.push({ question, answer });
  }

  if (!items.length) return { html: source, items: providedItems };

  const cleanHtml =
    source.slice(0, faqStart) +
    source.slice(faqEnd).replace(
      /^\s*(?:<p[^>]*>[\s\S]*?<\/p>\s*)+/i,
      "",
    );

  return { html: cleanHtml, items: providedItems.length ? providedItems : items };
}

function normalizePost(post) {
  if (!post || typeof post !== "object") return null;

  const slug = text(post.slug);
  const title = text(post.title);
  if (!slug || !title) return null;

  const published = formatDate(post.publishedAt || post.createdAt);
  const readingTime =
    Number(post.readingTime) > 0
      ? `${Math.ceil(Number(post.readingTime))} min read`
      : post.wordCount
        ? `${Math.max(1, Math.ceil(Number(post.wordCount) / 220))} min read`
        : "5 min read";

  return {
    id: text(post.id, slug),
    slug,
    title,
    excerpt: text(post.metaDescription),
    category: Array.isArray(post.keywords)
      ? text(post.keywords[0], "Fitness")
      : text(post.category, "Fitness"),
    image: text(post.featuredImage),
    imageAlt: title,
    imageWidth: 1200,
    imageHeight: 675,
    date: published.date,
    dateTime: published.dateTime,
    readTime: readingTime,
    body: sanitizeBlogHtml(post.body),
    faqs:
      post.faqs ??
      post.faq ??
      post.frequentlyAskedQuestions ??
      post.frequently_asked_questions,
  };
}

export function getBlogPostSummary(post) {
  if (!post) return null;
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    image: post.image,
    imageAlt: post.imageAlt,
    imageWidth: post.imageWidth,
    imageHeight: post.imageHeight,
    date: post.date,
    dateTime: post.dateTime,
    readTime: post.readTime,
  };
}

export async function getBlogPosts() {
  "use cache";
  cacheTag(BLOG_POSTS_CACHE_TAG);
  cacheLife("hours");

  const apiUrl = text(process.env.RANKONPILOT_API_URL);
  const endpoint = text(process.env.RANKONPILOT_BLOG_ENDPOINT);
  const apiKey = text(process.env.RANKONPILOT_API_KEY);
  const websiteUrl = text(process.env.RANKONPILOT_WEBSITE_URL);

  if (!apiUrl || !endpoint || !apiKey || !websiteUrl) {
    throw new Error("RankOnPilot blog configuration is incomplete.");
  }

  let baseUrl;
  try {
    baseUrl = new URL(apiUrl);
  } catch {
    throw new Error("RANKONPILOT_API_URL is invalid.");
  }

  const endpointUrl = new URL(endpoint.replace(/^\/+/, ""), baseUrl);
  const pageSize = 100;
  const seenPosts = new Map();

  for (let page = 1; page <= 10; page += 1) {
    const pageUrl = new URL(endpointUrl);
    pageUrl.searchParams.set("websiteUrl", websiteUrl);
    pageUrl.searchParams.set("limit", String(pageSize));
    pageUrl.searchParams.set("page", String(page));

    const response = await fetch(pageUrl, {
      headers: {
        "x-api-key": apiKey,
        Accept: "application/json",
      },
      next: {
        revalidate: 3600,
        tags: [BLOG_POSTS_CACHE_TAG],
      },
    });

    if (!response.ok) {
      throw new Error(`RankOnPilot API returned ${response.status}.`);
    }

    const payload = await response.json();
    const rawPagePosts = Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(payload?.posts)
        ? payload.posts
        : Array.isArray(payload)
          ? payload
          : [];

    let addedCount = 0;
    for (const post of rawPagePosts) {
      const slug = text(post?.slug);
      if (!slug || seenPosts.has(slug)) continue;
      seenPosts.set(slug, post);
      addedCount += 1;
    }

    if (addedCount === 0 || rawPagePosts.length < pageSize) break;
  }

  const rawPosts = Array.from(seenPosts.values());

  const configuredOrigin = new URL(websiteUrl).origin;
  return rawPosts
    .filter((post) => {
      const postOrigin = post?.website?.url
        ? new URL(post.website.url).origin
        : configuredOrigin;
      return postOrigin === configuredOrigin;
    })
    .map(normalizePost)
    .filter(Boolean)
    .sort((first, second) => {
      const firstTime = new Date(first.dateTime || 0).getTime();
      const secondTime = new Date(second.dateTime || 0).getTime();
      return secondTime - firstTime;
    });
}

export async function getBlogPostPageData(slug) {
  "use cache";
  cacheTag(BLOG_POSTS_CACHE_TAG, `liftplan-blog-post-${slug}`);
  cacheLife("hours");

  const apiUrl = text(process.env.RANKONPILOT_API_URL);
  const endpoint = text(process.env.RANKONPILOT_BLOG_ENDPOINT);
  const apiKey = text(process.env.RANKONPILOT_API_KEY);
  const websiteUrl = text(process.env.RANKONPILOT_WEBSITE_URL);

  if (!apiUrl || !endpoint || !apiKey || !websiteUrl) {
    throw new Error("RankOnPilot blog configuration is incomplete.");
  }

  const endpointUrl = new URL(endpoint.replace(/^\/+/, ""), new URL(apiUrl));
  endpointUrl.searchParams.set("websiteUrl", websiteUrl);
  endpointUrl.searchParams.set("slug", slug);
  endpointUrl.searchParams.set("limit", "1");

  const response = await fetch(endpointUrl, {
    headers: {
      "x-api-key": apiKey,
      Accept: "application/json",
    },
    next: {
      revalidate: 3600,
      tags: [BLOG_POSTS_CACHE_TAG, `liftplan-blog-post-${slug}`],
    },
  });

  if (!response.ok) {
    throw new Error(`RankOnPilot API returned ${response.status}.`);
  }

  const payload = await response.json();
  const rawPosts = Array.isArray(payload?.data)
    ? payload.data
    : Array.isArray(payload?.posts)
      ? payload.posts
      : [];
  const post = rawPosts
    .map(normalizePost)
    .find((item) => item?.slug === slug);

  if (!post) return null;

  let relatedPosts = [];
  try {
    const relatedUrl = new URL(endpoint.replace(/^\/+/, ""), new URL(apiUrl));
    relatedUrl.searchParams.set("websiteUrl", websiteUrl);
    relatedUrl.searchParams.set("limit", "6");
    relatedUrl.searchParams.set("page", "1");

    const relatedResponse = await fetch(relatedUrl, {
      headers: {
        "x-api-key": apiKey,
        Accept: "application/json",
      },
    });

    if (!relatedResponse.ok) {
      throw new Error(`RankOnPilot related posts returned ${relatedResponse.status}.`);
    }

    const relatedPayload = await relatedResponse.json();
    const relatedRawPosts = Array.isArray(relatedPayload?.data)
      ? relatedPayload.data
      : [];
    relatedPosts = relatedRawPosts
      .map(normalizePost)
      .filter(Boolean)
      .filter((item) => item.slug !== post.slug)
      .sort((first, second) => {
        const firstMatch =
          first.category.toLowerCase() === post.category.toLowerCase() ? 1 : 0;
        const secondMatch =
          second.category.toLowerCase() === post.category.toLowerCase() ? 1 : 0;
        return secondMatch - firstMatch;
      })
      .slice(0, 6)
      .map(getBlogPostSummary);
  } catch (error) {
    console.error("Could not load related blog posts:", error);
  }

  return { post, relatedPosts };
}
