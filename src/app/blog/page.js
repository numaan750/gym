import BlogListingCards from "@/components/blog/BlogListingCards";
import { getBlogPostSummary, getBlogPosts } from "@/lib/blogs";

export const metadata = {
  title: "LiftPlan Blog | Fitness Guides and Training Tips",
  description:
    "Explore workout, strength, fitness, and healthy training guides from LiftPlan.",
};

function BlogLoading() {
  return (
    <main
      aria-label="Loading blog articles"
      aria-busy="true"
      className="min-h-[60vh] w-full flex-1 pb-16 pt-28 text-white sm:pt-32"
    >
      <div className="mycontainer">
        <header className="max-w-3xl animate-pulse">
          <div className="h-4 w-32 rounded bg-white/10" />
          <div className="mt-4 h-10 w-3/4 rounded bg-white/10 sm:h-14" />
          <div className="mt-5 h-4 max-w-2xl rounded bg-white/10" />
        </header>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <article
              key={index}
              className="animate-pulse rounded-[20px] border border-white/10 bg-[#111111] p-4"
            >
              <div className="aspect-[16/9] rounded-[14px] bg-white/5" />
              <div className="px-1 pb-2 pt-5">
                <div className="h-3 w-28 rounded bg-white/10" />
                <div className="mt-3 h-6 w-full rounded bg-white/10" />
                <div className="mt-2 h-6 w-4/5 rounded bg-white/10" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

function BlogMessage({ children, isError = false }) {
  return (
    <div
      className={`rounded-[20px] border bg-[#111111] px-6 py-12 text-center shadow-sm sm:px-10 ${
        isError ? "border-[#AB0404]/50" : "border-white/10"
      }`}
      role={isError ? "alert" : undefined}
    >
      <p className="text-xl font-bold text-white">
        {isError ? "Articles are temporarily unavailable" : "More to explore"}
      </p>
      <p className="mx-auto mt-3 max-w-xl leading-7 text-white/70">{children}</p>
    </div>
  );
}

async function BlogListing() {
  let posts;
  try {
    posts = (await getBlogPosts()).map(getBlogPostSummary).filter(Boolean);
  } catch (error) {
    console.error("Could not load LiftPlan blog posts:", error);
    return (
      <main className="min-h-[60vh] w-full flex-1 pb-16 pt-28 sm:pt-32">
        <div className="mycontainer">
          <BlogMessage isError>
            Please try again later. Articles are temporarily unavailable.
          </BlogMessage>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[60vh] w-full flex-1 pb-16 pt-28 text-white sm:pt-32">
      <div className="mycontainer min-w-0">
        <header className="max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#FF6868]">
            LiftPlan Blog
          </p>
          <h1 className="mt-4 text-[38px] font-black leading-[1.1] sm:text-[52px] lg:text-[64px]">
            Fitness guides for every journey<span className="text-[#FF6868]">.</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
            Practical workout tips, training ideas, recovery guidance, and
            fitness inspiration for reaching your goals.
          </p>
        </header>

        <section aria-label="Latest articles" className="mt-10 sm:mt-14">
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="text-lg font-bold text-white">Latest articles</h2>
            <span className="text-sm text-white/60">
              {posts.length} {posts.length === 1 ? "article" : "articles"}
            </span>
          </div>
          {posts.length ? (
            <BlogListingCards posts={posts} />
          ) : (
            <BlogMessage>
              New articles are coming soon. Check back for workout and fitness guides.
            </BlogMessage>
          )}
        </section>
      </div>
    </main>
  );
}

export default async function BlogPage() {
  return <BlogListing />;
}
