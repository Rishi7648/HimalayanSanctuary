import Link from "next/link";
import type { ComponentType } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { listTrips, getTripOptions, getTripCardData } from "@/lib/queries";
import TripCard from "@/components/cards/TripCard";
import TripFiltersBase from "@/components/trips/TripFilters";
import type { TripFilters } from "@/types";
import type { TripCardTrip } from "@/components/cards/TripCard";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/States";
import Reveal from "@/components/ui/Reveal";

// TripFilters' props are untyped after the JS→TS migration (defaults `[]` infer as `never[]`);
// alias it with an explicit props type. JSX and runtime unchanged.
const TripFilters = TripFiltersBase as unknown as ComponentType<{
  destinations: Array<{ slug: string; name: string }>;
  activities: Array<{ slug: string; name: string }>;
  initial: { q?: string | string[] | undefined };
}>;

/** searchParams values are string[] at the type level; this filter only ever handles strings. */
type SearchParams = Record<string, string | string[] | undefined>;

export const metadata = {
  title: "All Trips — Trekking, Climbing & Cultural Journeys",
  description:
    "Browse all Himalayan Sanctuary trips: trekking, climbing and cultural journeys in Nepal, Tibet and Bhutan, with filters for destination, activity, duration, difficulty and price.",
  alternates: { canonical: "/trips" },
};
export const dynamic = "force-dynamic";

function parseDuration(duration: string | undefined): { minDuration?: number; maxDuration?: number } {
  if (!duration) return {};
  if (duration === "19") return { minDuration: 19 };
  const [min, max] = duration.split("-").map(Number);
  return { minDuration: min, maxDuration: max };
}

export default async function TripsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  // Cast: a repeated query key arrives as string[]; original JS behavior (split on a string) kept.
  const duration = parseDuration(params.duration as string | undefined);
  // Cast: searchParams values may be string[] and duration bounds are numbers; listTrips
  // re-coerces with Number(), so this cast preserves the original JS behavior.
  const result = await listTrips({
    destination: params.destination,
    region: params.region,
    activity: params.activity,
    difficulty: params.difficulty,
    maxPrice: params.maxPrice,
    q: params.q,
    sort: params.sort,
    page: params.page,
    ...duration,
  } as unknown as TripFilters);
  const options = await getTripOptions();
  // Cast: getTripCardData returns a subset of TripCardTrip; TripCard only reads the shared fields.
  const cards = (await Promise.all(result.trips.map(getTripCardData))) as unknown as TripCardTrip[];

  const buildHref = (page: number) => {
    // Cast: searchParams values may be string[] but were always stringified by URLSearchParams.
    const qs = new URLSearchParams({ ...params, page: String(page) } as Record<string, string>);
    return `/trips?${qs.toString()}`;
  };

  return (
    <>
      <section className="border-b border-forest-900/10 bg-forest-950 py-14 text-cream-50">
        <div className="container-site">
          <Breadcrumbs light items={[{ label: "Home", href: "/" }, { label: "Trips" }]} />
          <h1 className="mt-5 font-display text-4xl font-light sm:text-5xl">Find your Himalayan journey</h1>
          <p className="mt-3 max-w-2xl text-cream-100/75">
            Browse all treks, climbs and cultural journeys. Filter by destination, activity, duration, difficulty and
            budget — or ask us to design a tailor-made itinerary.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site">
          <TripFilters
            destinations={options.destinations}
            activities={options.activities}
            initial={{ q: params.q }}
          />

          <div className="mb-6 mt-8 flex items-center justify-between">
            <p className="text-sm text-mountain-900/70">
              <span className="font-semibold text-forest-950">{result.total}</span>{" "}
              {result.total === 1 ? "trip" : "trips"} found
            </p>
            {result.total > 0 && (
              <p className="hidden text-sm text-mountain-900/60 sm:block">
                Page {result.page} of {result.totalPages}
              </p>
            )}
          </div>

          {cards.length ? (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map((t, i) => (
                  <Reveal key={t.slug} delay={(i % 3) * 70}>
                    <TripCard trip={t} />
                  </Reveal>
                ))}
              </div>

              {result.totalPages > 1 && (
                <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
                  {result.page > 1 && (
                    <Link href={buildHref(result.page - 1)} className="btn-outline px-4 py-2 text-xs" aria-label="Previous page">
                      <ChevronLeft size={15} /> Previous
                    </Link>
                  )}
                  {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((p) => (
                    <Link
                      key={p}
                      href={buildHref(p)}
                      aria-current={p === result.page ? "page" : undefined}
                      className={`grid h-9 w-9 place-items-center rounded-md text-sm transition ${
                        p === result.page
                          ? "bg-forest-800 text-cream-50"
                          : "border border-forest-900/15 text-forest-900 hover:bg-forest-50"
                      }`}
                    >
                      {p}
                    </Link>
                  ))}
                  {result.page < result.totalPages && (
                    <Link href={buildHref(result.page + 1)} className="btn-outline px-4 py-2 text-xs" aria-label="Next page">
                      Next <ChevronRight size={15} />
                    </Link>
                  )}
                </nav>
              )}
            </>
          ) : (
            <EmptyState
              title="No trips match those filters"
              message="Try widening your search, or tell us what you are looking for and we will design a tailor-made itinerary."
              actionLabel="Clear filters"
              actionHref="/trips"
            />
          )}
        </div>
      </section>
    </>
  );
}
