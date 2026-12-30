import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { listBlogs } from "@/lib/queries";
import BlogCard from "@/components/cards/BlogCard";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/States";
import Reveal from "@/components/ui/Reveal";

export const metadata = {
  title: "Blog — Notes from the Himalaya",
  description: "Route guides, seasonal advice and stories from our guides across Nepal, Tibet and Bhutan.",
  alternates: { canonical: "/blog" },
};

/** searchParams values are string[] at the type level; this page only ever handles strings. */
type SearchParams = Record<string, string | string[] | undefined>;

export default async function BlogPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  // Cast: a repeated query key arrives as string[]; original JS behavior kept.
  const category = (params.category as string | undefined) || "";
  const q = (params.q as string | undefined) || "";
  const { posts, total, totalPages } = await listBlogs({ page, category, q });
  const categories = await prisma.category.findMany({ where: { type: "BLOG" }, orderBy: { name: "asc" } });

  const buildHref = (p: number) => {
    // Cast: searchParams values may be string[] but were always stringified by URLSearchParams.
    const qs = new URLSearchParams({ ...params, page: String(p) } as Record<string, string>);
    return `/blog?${qs.toString()}`;
  };

  return (
    <>
      <section className="bg-forest-950 py-14 text-cream-50">
        <div className="container-site">
          <Breadcrumbs light items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
          <h1 className="mt-5 font-display text-4xl font-light sm:text-5xl">Notes from the Himalaya</h1>
          <p className="mt-3 max-w-2xl text-cream-100/75">
            Route guides, seasonal advice, cultural stories and practical planning tips from our team.
          </p>
          <form action="/blog" method="get" className="mt-6 flex max-w-md gap-2">
            {category && <input type="hidden" name="category" value={category} />}
            <input type="search" name="q" defaultValue={q} placeholder="Search articles…" className="field-input" aria-label="Search articles" />
            <button type="submit" className="btn-accent px-5 py-2.5 text-xs">
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <Link href="/blog" className={`badge ${!category ? "bg-forest-800 text-cream-50" : "bg-white text-forest-900 border border-forest-900/15"}`}>
              All articles
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/blog?category=${c.slug}`}
                className={`badge ${category === c.slug ? "bg-forest-800 text-cream-50" : "bg-white text-forest-900 border border-forest-900/15"}`}
              >
                {c.name}
              </Link>
            ))}
          </div>

          {posts.length ? (
            <>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((p, i) => (
                  <Reveal key={p.id} delay={(i % 3) * 80}>
                    <BlogCard post={p} />
                  </Reveal>
                ))}
              </div>
              {totalPages > 1 && (
                <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
                  {page > 1 && (
                    <Link href={buildHref(page - 1)} className="btn-outline px-4 py-2 text-xs">
                      Previous
                    </Link>
                  )}
                  <span className="text-sm text-mountain-900/60">
                    Page {page} of {totalPages}
                  </span>
                  {page < totalPages && (
                    <Link href={buildHref(page + 1)} className="btn-outline px-4 py-2 text-xs">
                      Next
                    </Link>
                  )}
                </nav>
              )}
            </>
          ) : (
            <EmptyState
              title="No articles found"
              message="Try a different search or category."
              actionLabel="View all articles"
              actionHref="/blog"
            />
          )}
        </div>
      </section>
    </>
  );
}
