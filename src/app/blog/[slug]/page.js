import { notFound } from "next/navigation";
import BlogPost from "@/components/blog/BlogPost";
import { getBlogPostPageData } from "@/lib/blogs";

export const instant = false;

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

function BlogPostLoading() {
  return (
    <main
      aria-label="Loading article"
      aria-busy="true"
      className="min-h-[60vh] w-full flex-1 pb-16 pt-28 sm:pt-32"
    >
      <div className="mycontainer">
        <div className="mb-6 flex animate-pulse gap-2">
          <div className="h-4 w-10 rounded bg-white/10" />
          <div className="h-4 w-2 rounded bg-white/10" />
          <div className="h-4 w-12 rounded bg-white/10" />
          <div className="h-4 w-2 rounded bg-white/10" />
          <div className="h-4 w-40 rounded bg-white/10" />
        </div>
        <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          <article className="min-w-0 animate-pulse">
            <div className="h-3 w-24 rounded bg-white/10" />
            <div className="mt-3 h-3 w-48 rounded bg-white/10" />
            <div className="mt-4 h-10 w-4/5 rounded bg-white/10" />
            <div className="mt-5 h-4 w-full rounded bg-white/10" />
            <div className="mt-2 h-4 w-3/4 rounded bg-white/10" />
            <div className="mt-7 aspect-[16/9] rounded-[20px] bg-white/5" />
            <div className="mt-8 space-y-4">
              <div className="h-7 w-2/3 rounded bg-white/10" />
              <div className="h-4 w-full rounded bg-white/10" />
              <div className="h-4 w-full rounded bg-white/10" />
              <div className="h-4 w-5/6 rounded bg-white/10" />
            </div>
          </article>
          <aside className="space-y-5 lg:sticky lg:top-28">
            {[0, 1].map((item) => (
              <section
                key={item}
                className="animate-pulse rounded-[20px] border border-white/10 bg-[#111111] p-5"
              >
                <div className="h-5 w-32 rounded bg-white/10" />
                <div className="mt-4 space-y-3">
                  <div className="h-4 w-full rounded bg-white/10" />
                  <div className="h-4 w-4/5 rounded bg-white/10" />
                  <div className="h-4 w-11/12 rounded bg-white/10" />
                </div>
              </section>
            ))}
          </aside>
        </div>
      </div>
    </main>
  );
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
