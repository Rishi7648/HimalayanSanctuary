import Link from "next/link";
import Image from "next/image";
import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import {
  Clock,
  Mountain,
  CalendarDays,
  Users,
  BedDouble,
  Utensils,
  Check,
  X,
  AlertTriangle,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import type { TripFull } from "@/types";
import { getTrip, getRelatedTrips, getTripOptions, getTripCardData, DIFFICULTY_LABELS, formatAltitude, formatPrice } from "@/lib/queries";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ImageGalleryBase from "@/components/trips/ImageGallery";
import ItineraryAccordionBase from "@/components/trips/ItineraryAccordion";
import InquiryFormBase from "@/components/forms/InquiryForm";
import TripCard from "@/components/cards/TripCard";
import type { TripCardTrip } from "@/components/cards/TripCard";
import Reveal from "@/components/ui/Reveal";

// These components' props are untyped after the JS→TS migration (defaults `[]` infer as
// `never[]`); alias them with explicit props types. JSX and runtime behavior unchanged.
const ImageGallery = ImageGalleryBase as unknown as ComponentType<{
  images: TripFull["images"];
  alt?: string;
}>;
const ItineraryAccordion = ItineraryAccordionBase as unknown as ComponentType<{
  days: TripFull["itinerary"];
}>;
const InquiryForm = InquiryFormBase as unknown as ComponentType<{
  trips: Array<{ slug: string; title: string; priceUsd: number }>;
  defaultTripSlug?: string;
  compact?: boolean;
}>;

export async function generateStaticParams() {
  const trips = await prisma.trip.findMany({ where: { status: "PUBLISHED" }, select: { slug: true } });
  return trips.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = await getTrip(slug);
  if (!trip) return {};
  return {
    title: trip.seoTitle || `${trip.title} — ${trip.durationDays} Days`,
    description: trip.seoDescription || trip.subtitle,
    alternates: { canonical: `/trips/${trip.slug}` },
    openGraph: {
      title: trip.title,
      description: trip.subtitle,
      images: [{ url: trip.images[0]?.url || "" }],
      type: "article",
    },
  };
}

export default async function TripDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = await getTrip(slug);
  if (!trip) notFound();

  const related = await getRelatedTrips(trip, 3);
  // Cast: getTripCardData returns a subset of TripCardTrip; TripCard only reads the shared fields.
  const relatedCards = (await Promise.all(related.map(getTripCardData))) as unknown as TripCardTrip[];
  const options = await getTripOptions();
  const primaryCategory = trip.categories.find((c) => c.isPrimary)?.category || trip.categories[0]?.category;

  const facts = [
    { icon: Clock, label: "Duration", value: `${trip.durationDays} days` },
    { icon: Mountain, label: "Max altitude", value: formatAltitude(trip.maxAltitude) },
    { icon: CalendarDays, label: "Best season", value: trip.bestSeason },
    { icon: Users, label: "Group size", value: trip.groupSize },
    { icon: BedDouble, label: "Accommodation", value: trip.accommodation },
    { icon: Utensils, label: "Meals", value: trip.meals },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: trip.title,
    description: trip.subtitle,
    touristType: primaryCategory?.name || "Adventure travel",
    itinerary: {
      "@type": "ItemList",
      numberOfItems: trip.itinerary.length,
      itemListElement: trip.itinerary.map((d) => ({
        "@type": "ListItem",
        position: d.dayNumber,
        name: d.title,
      })),
    },
    offers: {
      "@type": "Offer",
      price: trip.priceUsd,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative bg-forest-950 py-8 text-cream-50">
        <div className="container-site">
          <Breadcrumbs
            light
            items={[
              { label: "Home", href: "/" },
              { label: "Trips", href: "/trips" },
              { label: trip.destination.name, href: `/destinations/${trip.destination.slug}` },
              { label: trip.title },
            ]}
          />
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-white/10 px-3 py-1 font-medium uppercase tracking-wider text-ember-300">
              {primaryCategory?.name || "Trip"}
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1">{trip.region?.name || trip.destination.name}</span>
            {trip.featured && <span className="rounded-full bg-ember-600 px-3 py-1 font-semibold">Featured</span>}
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-3xl font-light leading-tight sm:text-4xl lg:text-5xl">
            {trip.title}
          </h1>
          <p className="mt-3 max-w-2xl text-cream-100/80">{trip.subtitle}</p>
        </div>
      </section>

      <section className="section pt-10">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-14">
          <div className="min-w-0">
            <ImageGallery images={trip.images} alt={trip.title} />

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label} className="rounded-lg border border-forest-900/10 bg-white p-4">
                  <f.icon size={17} className="mb-2 text-forest-700" />
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-mountain-900/50">{f.label}</p>
                  <p className="mt-1 text-sm font-medium leading-snug text-forest-950">{f.value}</p>
                </div>
              ))}
            </div>

            {/* Overview */}
            <div className="mt-12">
              <h2 className="heading-md">Trip overview</h2>
              <p className="article-body mt-4">{trip.overview}</p>
            </div>

            {/* Highlights */}
            <div className="mt-10">
              <h2 className="heading-md">Trip highlights</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {trip.highlights.map((h) => (
                  <li key={h} className="flex gap-3 rounded-lg border border-forest-900/10 bg-white p-4 text-sm leading-relaxed text-mountain-900/85">
                    <Check size={16} className="mt-0.5 shrink-0 text-forest-600" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Itinerary */}
            <div className="mt-12">
              <h2 className="heading-md">Day-by-day itinerary</h2>
              <p className="mt-2 text-sm text-mountain-900/65">
                {trip.itinerary.length} days · click each day for details. Your guide may adjust the plan for weather
                and acclimatisation.
              </p>
              <div className="mt-5">
                <ItineraryAccordion days={trip.itinerary} />
              </div>
            </div>

            {/* Inclusions */}
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-forest-900/10 bg-white p-6">
                <h3 className="mb-4 font-display text-xl text-forest-950">Cost inclusions</h3>
                <ul className="space-y-2.5 text-sm text-mountain-900/80">
                  {trip.inclusions.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check size={15} className="mt-0.5 shrink-0 text-forest-600" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-forest-900/10 bg-white p-6">
                <h3 className="mb-4 font-display text-xl text-forest-950">Cost exclusions</h3>
                <ul className="space-y-2.5 text-sm text-mountain-900/80">
                  {trip.exclusions.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <X size={15} className="mt-0.5 shrink-0 text-ember-600" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Essential info */}
            <div className="mt-8 rounded-xl border-l-4 border-ember-500 bg-ember-50 p-6">
              <h3 className="flex items-center gap-2 font-display text-xl text-forest-950">
                <AlertTriangle size={18} className="text-ember-600" /> Essential information
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mountain-900/85">{trip.essentialInfo}</p>
            </div>

            {/* FAQs */}
            {trip.faqs.length > 0 && (
              <div className="mt-12">
                <h2 className="heading-md">Frequently asked questions</h2>
                <div className="mt-4 divide-y divide-forest-900/10 rounded-xl border border-forest-900/10 bg-white">
                  {trip.faqs.map((f) => (
                    <details key={f.id} className="group px-5 py-4">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-forest-950">
                        {f.question}
                        <ChevronDown size={16} className="shrink-0 text-forest-900/40 transition-transform group-open:rotate-180" />
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-mountain-900/75">{f.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky booking card */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-xl border border-forest-900/10 bg-white p-6 shadow-lift">
              <p className="text-xs font-semibold uppercase tracking-wider text-mountain-900/50">Starting from</p>
              <p className="font-display text-3xl text-forest-950">{formatPrice(trip.priceUsd)}</p>
              <p className="mt-1 text-xs text-mountain-900/55">per person, based on two sharing</p>

              <dl className="mt-5 space-y-2.5 border-t border-forest-900/10 pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-mountain-900/60">Duration</dt>
                  <dd className="font-medium text-forest-950">{trip.durationDays} days</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-mountain-900/60">Difficulty</dt>
                  <dd className="font-medium text-forest-950">{DIFFICULTY_LABELS[trip.difficulty]}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-mountain-900/60">Max altitude</dt>
                  <dd className="font-medium text-forest-950">{formatAltitude(trip.maxAltitude)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-mountain-900/60">Group size</dt>
                  <dd className="font-medium text-forest-950">{trip.groupSize}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-mountain-900/60">Best season</dt>
                  <dd className="font-medium text-forest-950">{trip.bestSeason}</dd>
                </div>
              </dl>

              <a href="#inquiry" className="btn-primary mt-6 w-full">
                Check Availability
              </a>
              <a
                href={`https://wa.me/9779801123456?text=${encodeURIComponent(`Hello, I am interested in ${trip.title}.`)}`}
                target="_blank"
                rel="noreferrer"
                className="btn-outline mt-2 w-full"
              >
                <MessageCircle size={15} /> WhatsApp Us
              </a>
              <p className="mt-4 text-center text-[11px] leading-relaxed text-mountain-900/50">
                No payment is taken online. We confirm availability and send a detailed itinerary first.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Inquiry form */}
      <section id="inquiry" className="section bg-cream-100">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <p className="eyebrow">Enquire about this trip</p>
            <h2 className="heading-lg">Plan your {trip.title}</h2>
            <p className="mt-4 leading-relaxed text-mountain-900/75">
              Tell us your preferred dates and group size. Our specialists will check availability, answer your
              questions and send a tailored itinerary — usually within one working day.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-mountain-900/75">
              <li className="flex gap-2.5">
                <Check size={15} className="mt-0.5 shrink-0 text-forest-600" /> Free, no-obligation itinerary proposal
              </li>
              <li className="flex gap-2.5">
                <Check size={15} className="mt-0.5 shrink-0 text-forest-600" /> Small groups and private departures
              </li>
              <li className="flex gap-2.5">
                <Check size={15} className="mt-0.5 shrink-0 text-forest-600" /> Safety-focused acclimatisation itineraries
              </li>
            </ul>
          </div>
          <div className="rounded-xl border border-forest-900/10 bg-white p-5 shadow-card sm:p-8">
            <InquiryForm trips={options.trips} defaultTripSlug={trip.slug} compact />
          </div>
        </div>
      </section>

      {/* Related trips */}
      {relatedCards.length > 0 && (
        <section className="section">
          <div className="container-site">
            <h2 className="heading-lg mb-8">You may also like</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCards.map((t, i) => (
                <Reveal key={t.slug} delay={i * 80}>
                  <TripCard trip={t} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-900/10 bg-cream-50/95 p-3 backdrop-blur lg:hidden">
        <div className="flex items-center gap-3">
          <div className="shrink-0">
            <p className="text-[10px] uppercase tracking-wider text-mountain-900/50">From</p>
            <p className="font-display text-lg leading-none text-forest-950">{formatPrice(trip.priceUsd)}</p>
          </div>
          <a href="#inquiry" className="btn-primary flex-1 py-3 text-sm">
            Enquire Now
          </a>
        </div>
      </div>
      <div className="h-16 lg:hidden" />
    </>
  );
}
