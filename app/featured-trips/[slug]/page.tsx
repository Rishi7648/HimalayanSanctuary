import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { FEATURED_TRIPS, getFeaturedTrip } from "@/lib/featured-trips";
import FeaturedTripNavbar from "@/components/trips/FeaturedTripNavbar";

export function generateStaticParams() {
  return FEATURED_TRIPS.map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = getFeaturedTrip(slug);
  if (!trip) return {};
  return {
    title: trip.title,
    description: trip.overview[0],
  };
}

export default async function FeaturedTripPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = getFeaturedTrip(slug);
  if (!trip) notFound();

  return (
    <>
      <section className="relative min-h-[55vh] overflow-hidden bg-forest-950">
        <Image src={trip.image} alt={trip.imageAlt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/35 to-transparent" />
        <div className="container-site relative flex min-h-[55vh] items-end pb-12">
          <div className="text-white">
            <Link href="/#featured-trips" className="text-sm font-semibold text-cream-100/80 hover:text-white">
              ← Featured Trips
            </Link>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-light sm:text-5xl">{trip.title}</h1>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <h2 className="heading-md">Trip overview</h2>
            <div className="article-body mt-5 space-y-5">
              {trip.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h2 className="heading-md mt-12">Highlights</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {trip.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 rounded-lg border border-forest-900/10 bg-white p-4 text-sm">
                  <Check size={18} className="mt-0.5 shrink-0 text-forest-700" />
                  {highlight}
                </li>
              ))}
            </ul>

            {trip.details && <FeaturedTripNavbar details={trip.details} />}
          </div>

          <aside className="h-fit rounded-xl border border-forest-900/10 bg-white p-6 shadow-card">
            <h2 className="font-display text-2xl text-forest-950">Trip information</h2>
            <dl className="mt-5 divide-y divide-forest-900/10">
              {trip.facts.map((fact) => (
                <div key={fact.label} className="py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-mountain-900/50">{fact.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-forest-950">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <Link href="/contact" className="btn-primary mt-6 w-full">
              Plan This Trip
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
