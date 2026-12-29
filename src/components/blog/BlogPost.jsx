import Image from "next/image";
import Link from "next/link";
import { FaApple } from "react-icons/fa";
import BlogCard from "./BlogCard";
import BlogFaqAccordion from "./BlogFaqAccordion";
import { extractBlogFaqs } from "@/lib/blogs";

function wrapTables(html) {
  return html
    .replace(/<table/g, '<div class="blog-table-scroll"><table')
    .replace(/<\/table>/g, "</table></div>");
}

export default function BlogPost({ post, relatedPosts }) {
  const extracted = extractBlogFaqs(post.body, post.faqs);
  const tableWrappedBody = wrapTables(extracted.html);

  return (
    <main className="min-h-[60vh] w-full flex-1 pb-16 pt-28 text-white sm:pt-32">
      <div className="mycontainer">
        <nav aria-label="Breadcrumb" className="text-sm text-white/60">
          <Link href="/" className="transition-colors hover:text-[#FF6868]">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <Link href="/blog" className="transition-colors hover:text-[#FF6868]">
            Blog
          </Link>
          <span aria-hidden="true" className="mx-2">
            /
          </span>
          <span className="text-white/85">{post.title}</span>
        </nav>

        <div className="mt-8 grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          <article className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF6868]">
              {post.category}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-white/60">
              {post.date && (
                <time dateTime={post.dateTime || undefined}>{post.date}</time>
              )}
              {post.date && <span aria-hidden="true">&middot;</span>}
              <span>{post.readTime}</span>
            </div>
            <h1 className="mt-4 break-words text-[32px] font-black leading-[1.12] sm:text-[42px] lg:text-[52px]">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="mt-5 max-w-[800px] text-[16px] leading-7 text-white/70 sm:text-lg sm:leading-8">
                {post.excerpt}
              </p>
            )}

            {post.image && (
              <Image
                src={post.image}
                alt={post.imageAlt || post.title}
                width={post.imageWidth || 1200}
                height={post.imageHeight || 675}
                unoptimized
                sizes="(max-width: 1024px) 90vw, 900px"
                className="mt-7 aspect-[16/9] w-full rounded-[20px] border border-white/10 object-cover"
                priority
              />
            )}

            <section className="mt-8 rounded-[20px] border border-white/10 bg-[#111111] p-5 shadow-[0_12px_35px_rgba(171,4,4,0.08)] sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6868]">
                Recommended next
              </p>
              <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-white/75 sm:text-base">
                Keep exploring practical fitness guides, or get started with a
                personalized workout plan in the LiftPlan app.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/blog"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/20 px-5 text-sm font-bold text-white transition-colors hover:border-[#FF6868] hover:text-[#FF6868] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6868] sm:w-auto"
                >
                  Browse all blogs
                </Link>
                <Link
                  href="https://apps.apple.com/pk/app/gym-tracker-liftplan/id6783656833"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Download the LiftPlan app from the Apple App Store"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#AB0404] px-5 text-sm font-bold text-white transition-colors hover:bg-[#D20A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6868] sm:w-auto"
                >
                  <FaApple aria-hidden="true" className="h-4 w-4" />
                  Download on the App Store
                </Link>
              </div>
            </section>

            {tableWrappedBody ? (
              <div
                className="blog-content mt-8"
                dangerouslySetInnerHTML={{ __html: tableWrappedBody }}
              />
            ) : (
              <p className="mt-8 text-white/70">Article content is unavailable.</p>
            )}
            {extracted.items.length > 0 && (
              <BlogFaqAccordion items={extracted.items} />
            )}
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28">
            <section className="rounded-[20px] border border-white/10 bg-[#111111] p-5 sm:p-6">
              <h2 className="text-lg font-bold text-white">About this article</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-white/55">Category</dt>
                  <dd className="text-right font-semibold text-[#FF6868]">
                    {post.category}
                  </dd>
                </div>
                {post.date && (
                  <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                    <dt className="text-white/55">Published</dt>
                    <dd className="text-right text-white/85">{post.date}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="text-white/55">Reading time</dt>
                  <dd className="text-right text-white/85">{post.readTime}</dd>
                </div>
              </dl>
            </section>

            {relatedPosts.length > 0 && (
              <section className="rounded-[20px] border border-white/10 bg-[#111111] p-5 sm:p-6">
                <h2 className="text-lg font-bold text-white">Related articles</h2>
                <ul className="mt-4 divide-y divide-white/10">
                  {relatedPosts.slice(0, 5).map((item) => (
                    <li key={item.id || item.slug}>
                      <Link
                        href={`/blog/${encodeURIComponent(item.slug)}`}
                        className="group flex items-start gap-3 py-3 text-sm font-semibold leading-6 text-white/85 transition-colors first:pt-0 hover:text-[#FF6868]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#AB0404]" />
                        <span>{item.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </aside>
        </div>

        {relatedPosts.length > 0 && (
          <section className="mt-12 border-t border-white/10 pt-8">
            <h2 className="text-2xl font-black sm:text-3xl">
              Related articles<span className="text-[#FF6868]">.</span>
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {relatedPosts.slice(0, 3).map((item) => (
                <BlogCard key={item.id || item.slug} post={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
