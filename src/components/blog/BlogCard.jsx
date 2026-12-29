import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function BlogCard({ post }) {
  return (
    <article className="h-full overflow-hidden rounded-[20px] border border-white/10 bg-[#111111] shadow-[0_12px_35px_rgba(0,0,0,0.12)] transition duration-300 hover:-translate-y-1 hover:border-[#AB0404]/70 hover:shadow-[0_18px_40px_rgba(171,4,4,0.12)]">
      <Link
        href={`/blog/${encodeURIComponent(post.slug)}`}
        scroll={false}
        className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF6868]"
      >
        <div className="p-4">
          {post.image ? (
            <Image
              src={post.image}
              alt={post.imageAlt || post.title}
              width={post.imageWidth || 1200}
              height={post.imageHeight || 675}
              unoptimized
              sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 30vw"
              className="aspect-[16/9] w-full rounded-[14px] object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label={post.imageAlt || post.title}
              className="flex aspect-[16/9] items-center justify-center rounded-[14px] bg-gradient-to-br from-[#150406] to-[#222222]"
            >
              <span className="line-clamp-2 px-6 text-center text-lg font-bold text-[#FF6868] sm:text-xl">
                {post.title}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col px-5 pb-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/60">
            {post.date && (
              <>
                <time dateTime={post.dateTime || undefined}>{post.date}</time>
                <span aria-hidden="true">&middot;</span>
              </>
            )}
            <span>{post.readTime}</span>
          </div>

          <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[#FF6868]">
            {post.category}
          </p>
          <h2 className="mt-2 break-words text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#FF6868]">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/75">
              {post.excerpt}
            </p>
          )}
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#FF6868]">
            Read article
            <FaArrowRight aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
