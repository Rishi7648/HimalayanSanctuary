import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import sanitizeHtml from "sanitize-html";
import type { BlogWithCategory } from "@/types";
import { prisma } from "@/lib/prisma";
import { getBlog, getRelatedPosts } from "@/lib/queries";
import BlogCard from "@/components/cards/BlogCard";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

export async function generateStaticParams() {
  const posts = await prisma.blog.findMany({ where: { status: "PUBLISHED" }, select: { slug: true } });
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlog(slug);
  if (!post) return {};
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt.toISOString(),
      authors: [post.authorName],
      images: [{ url: post.coverImage }],
    },
  };
}

const sanitize = (html: string) =>
  sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "h2", "figure", "figcaption"]),
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      img: ["src", "alt", "width", "height"],
      a: ["href", "target", "rel"],
    },
    allowedSchemes: ["http", "https", "mailto"],
  });

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlog(slug);
  if (!post) notFound();
  // Cast: getRelatedPosts omits the category include; BlogCard only reads post.category?.name.
  const related = (await getRelatedPosts(post, 3)) as unknown as BlogWithCategory[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage,
    datePublished: post.publishedAt.toISOString(),
    author: { "@type": "Person", name: post.authorName },
    publisher: { "@type": "Organization", name: "Himalayan Sanctuary Adventure" },
    mainEntityOfPage: `/blog/${post.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article>
        <header className="relative bg-forest-950 py-12 text-cream-50">
          <div className="container-site">
            <Breadcrumbs light items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full bg-white/10 px-3 py-1 font-medium uppercase tracking-wider text-ember-300">
                {post.category?.name || "Journal"}
              </span>
              <span>
                {new Date(post.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
              </span>
            </div>
            <h1 className="mt-4 max-w-4xl font-display text-3xl font-light leading-tight sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-sm text-cream-100/70">By {post.authorName}</p>
          </div>
        </header>

        <div className="container-site">
          <div className="relative mx-auto -mt-6 aspect-[16/7] max-w-5xl overflow-hidden rounded-xl shadow-lift sm:-mt-10">
            <Image src={post.coverImage} alt={post.coverAlt || post.title} fill priority sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
          </div>

          <div className="mx-auto max-w-3xl py-12 sm:py-16">
            <p className="font-display text-xl leading-relaxed text-forest-800 sm:text-2xl">{post.excerpt}</p>
            <div className="article-body mt-8" dangerouslySetInnerHTML={{ __html: sanitize(post.content) }} />
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section bg-cream-100">
          <div className="container-site">
            <h2 className="heading-lg mb-8">Continue reading</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
