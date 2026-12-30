import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Mountain } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getDestination, getRelatedDestinations, getTripCardData } from "@/lib/queries";
import TripCard from "@/components/cards/TripCard";
import type { TripCardTrip } from "@/components/cards/TripCard";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Reveal from "@/components/ui/Reveal";

export async function generateStaticParams() {
  const destinations = await prisma.destination.findMany({ select: { slug: true } });
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = await getDestination(slug);
  if (!destination) return {};
  return {
    title: `${destination.name} Treks & Tours`,
    description: `${destination.name}: ${destination.tagline}. Explore trekking, climbing and cultural journeys with local guides.`,
    alternates: { canonical: `/destinations/${destination.slug}` },
    openGraph: { images: [{ url: destination.heroImage }] },
  };
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = await getDestination(slug);
  if (!destination) notFound();

  const trips = await prisma.trip.findMany({
    where: { status: "PUBLISHED", destinationId: destination.id },
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      destination: { select: { name: true, slug: true } },
      categories: { include: { category: true }, take: 1 },
    },
  });
  // Cast: getTripCardData returns a subset of TripCardTrip; TripCard only reads the shared fields.
  const cards = (await Promise.all(trips.map(getTripCardData))) as unknown as TripCardTrip[];
  const related = await getRelatedDestinations(destination.slug);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[62vh] items-end overflow-hidden">
        <Image src={destination.heroImage} alt={`${destination.name} landscape`} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/35 to-transparent" />
        <div className="container-site relative pb-12 pt-28">
          <Breadcrumbs
            light
            items={[{ label: "Home", href: "/" }, { label: "Destinations", href: "/trips" }, { label: destination.name }]}
          />
          <p className="eyebrow mt-6 !text-ember-400">{destination.country}</p>
          <h1 className="max-w-3xl font-display text-4xl font-light leading-tight text-cream-50 sm:text-5xl lg:text-6xl">
            {destination.name}
          </h1>
          <p className="mt-3 max-w-xl text-lg text-cream-100/85">{destination.tagline}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow">Introduction</p>
            <h2 className="heading-lg">Discover {destination.name}</h2>
            <p className="article-body mt-6">{destination.description}</p>
          </div>
          <aside className="rounded-xl border border-forest-900/10 bg-white p-6 shadow-card">
            <h3 className="mb-4 font-display text-xl text-forest-950">Popular regions</h3>
            <ul className="divide-y divide-forest-900/10">
              {destination.regions.map((r) => (
                <li key={r.slug} className="py-3">
                  <Link href={`/trips?region=${r.slug}`} className="group flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-forest-950 group-hover:text-forest-700">{r.name}</span>
                    <ArrowRight size={14} className="text-forest-900/40 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn-primary mt-5 w-full text-sm">
              Plan Your Trip
            </Link>
          </aside>
        </div>
      </section>

      {/* Regions */}
      <section className="section bg-cream-100">
        <div className="container-site">
          <div className="mb-10">
            <p className="eyebrow">Regional guide</p>
            <h2 className="heading-lg">Where to go in {destination.name}</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {destination.regions.map((r, i) => (
              <Reveal key={r.slug} delay={(i % 3) * 80}>
                <Link href={`/trips?region=${r.slug}`} className="group block overflow-hidden rounded-xl border border-forest-900/10 bg-white shadow-card">
                  {r.heroImage && (
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={r.heroImage}
                        alt={r.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="font-display text-xl text-forest-950">{r.name}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-mountain-900/70">{r.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-forest-700">
                      View trips <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trips */}
      <section className="section">
        <div className="container-site">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Trips & tours</p>
              <h2 className="heading-lg">Trips in {destination.name}</h2>
            </div>
            <form action="/trips" method="get" className="flex gap-2">
              <input type="hidden" name="destination" value={destination.slug} />
              <select name="activity" className="field-input !w-auto py-2" aria-label="Filter by activity">
                <option value="">All activities</option>
                <option value="trekking-hiking">Trekking</option>
                <option value="climbing-expeditions">Climbing</option>
                <option value="cultural-tours">Cultural tours</option>
              </select>
              <button type="submit" className="btn-outline px-4 py-2 text-xs">
                Filter
              </button>
            </form>
          </div>
          {cards.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((t, i) => (
                <Reveal key={t.slug} delay={(i % 3) * 80}>
                  <TripCard trip={t} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-forest-900/20 p-10 text-center text-sm text-mountain-900/60">
              New trips for this destination are being prepared. Please <Link href="/contact" className="font-medium text-forest-700 underline">contact us</Link> for a
              tailor-made itinerary.
            </p>
          )}
        </div>
      </section>

      {/* Related destinations */}
      <section className="section bg-cream-100">
        <div className="container-site">
          <h2 className="heading-lg mb-8">Continue exploring</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {related.map((d) => (
              <Link
                key={d.slug}
                href={`/destinations/${d.slug}`}
                className="group relative block min-h-[240px] overflow-hidden rounded-xl"
              >
                <Image src={d.heroImage} alt={d.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest2 text-ember-400">{d.country}</p>
                  <h3 className="font-display text-2xl text-cream-50">{d.name}</h3>
                  <p className="mt-1 line-clamp-2 max-w-md text-sm text-cream-100/75">{d.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-site rounded-2xl bg-forest-900 p-8 text-center text-cream-50 sm:p-14">
          <Mountain size={28} className="mx-auto mb-4 text-ember-400" />
          <h2 className="font-display text-3xl font-light">Not sure which region suits you?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-cream-100/75">
            Tell us your experience, dates and interests. Our specialists will recommend the right region and
            itinerary for your trip to {destination.name}.
          </p>
          <Link href="/contact" className="btn-accent mt-7">
            Plan Your Trip <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
