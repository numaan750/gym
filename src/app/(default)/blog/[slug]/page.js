import { notFound } from "next/navigation";
import BlogPost from "@/components/blog/BlogPost";
import { getBlogPostPageData } from "@/lib/blogs";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  try {
    const data = await getBlogPostPageData(slug);
    if (!data) return { title: "Article not found | LiftPlan Blog" };

    return {
      title: `${data.post.title} | LiftPlan Blog`,
      description: data.post.excerpt,
    };
  } catch (error) {
    console.error("Could not load LiftPlan blog metadata:", error);
    return {
      title: "LiftPlan Blog | Fitness Guides and Training Tips",
      description:
        "Explore workout, strength, recovery, and healthy training guides.",
    };
  }
}

function BlogUnavailable() {
  return (
    <main className="min-h-[60vh] w-full flex-1 pb-16 pt-28 sm:pt-32">
      <div className="mycontainer">
        <p
          role="alert"
          className="rounded-[20px] border border-[#AB0404]/50 bg-[#111111] p-6 text-center text-white/75"
        >
          This article is temporarily unavailable. Please try again later.
        </p>
      </div>
    </main>
  );
}

async function BlogPostContent({ params }) {
  const { slug } = await params;

  let data;
  try {
    data = await getBlogPostPageData(slug);
  } catch (error) {
    console.error("Could not load a LiftPlan blog article:", error);
    return <BlogUnavailable />;
  }

  if (!data) notFound();

  return (
    <BlogPost
      key={data.post.slug}
      post={data.post}
      relatedPosts={data.relatedPosts}
    />
  );
}

export default function BlogPostPage({ params }) {
  return <BlogPostContent params={params} />;
}
