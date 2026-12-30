import Link from "next/link";
import Image from "next/image";
import { Calendar } from "lucide-react";
import type { BlogWithCategory } from "@/types";

/**
 * Posts come either from listBlogs() (BlogWithCategory) or getRelatedPosts()
 * (plain Blog, category not included), so the relation is optional.
 */
export type BlogCardPost = Omit<BlogWithCategory, "category"> & {
  category?: BlogWithCategory["category"];
};

type BlogCardProps = {
  post: BlogCardPost;
  large?: boolean;
};

export default function BlogCard({ post, large = false }: BlogCardProps) {
  return (
    <article className={`group flex flex-col overflow-hidden rounded-xl border border-forest-900/10 bg-white shadow-card ${large ? "md:flex-row" : ""}`}>
      <Link href={`/blog/${post.slug}`} className={`relative block overflow-hidden ${large ? "md:w-1/2" : "aspect-[16/10]"}`}>
        <Image
          src={post.coverImage}
          alt={post.coverAlt || post.title}
          fill
          sizes={large ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <div className={`flex flex-1 flex-col justify-center p-5 ${large ? "md:p-8" : ""}`}>
        <div className="mb-2 flex items-center gap-3 text-xs text-mountain-900/60">
          <span className="font-semibold uppercase tracking-wider text-ember-600">{post.category?.name || "Journal"}</span>
          <span className="inline-flex items-center gap-1">
            <Calendar size={12} />
            {new Date(post.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
          </span>
        </div>
        <h3 className={`font-display leading-snug text-forest-950 ${large ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-forest-700">
            {post.title}
          </Link>
        </h3>
        <p className={`mt-2 text-sm leading-relaxed text-mountain-900/70 ${large ? "line-clamp-3" : "line-clamp-2"}`}>
          {post.excerpt}
        </p>
        <p className="mt-3 text-xs font-medium text-mountain-900/60">By {post.authorName}</p>
      </div>
    </article>
  );
}
