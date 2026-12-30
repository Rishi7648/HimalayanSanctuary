"use client";

import Image from "next/image";
import Link from "next/link";
import { Open_Sans } from "next/font/google";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, DollarSign, Star } from "lucide-react";
import { useRef } from "react";
import { FEATURED_TRIP_CARDS } from "@/lib/featured-trips";

const tripsFont = Open_Sans({ subsets: ["latin"], display: "swap" });

const ARROW_CLASS =
  "grid h-11 w-11 place-items-center rounded-full border border-gray-300 bg-white text-gray-900 transition-colors hover:border-sky-700 hover:bg-sky-700 hover:text-white";

// Add these to each trip in lib/featured-trips.ts
type TripExtras = { rating?: number; reviewCount?: number; priceUsd?: number };

// Layout preview only: these show in `npm run dev`, never on the live site
const SAMPLES =
  process.env.NODE_ENV === "development"
    ? [
        { rating: 4.9, priceUsd: 520 },
        { rating: 4.7, priceUsd: 690 },
        { rating: 4.8, priceUsd: 980 },
        { rating: 4.6, priceUsd: 750 },
        { rating: 4.9, priceUsd: 1250 },
        { rating: 4.8, priceUsd: 860 },
      ]
    : [];

export default function FeaturedTrips() {
  const containerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: -1 | 1) => {
    const container = containerRef.current;
    if (!container) return;
    const card = container.querySelector<HTMLElement>("[data-featured-card]");
    const distance = (card?.offsetWidth || container.clientWidth) + 24;
    container.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <section className={`${tripsFont.className} bg-cream-100 pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24`}>
      <div className="container-site">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-2xl font-bold uppercase sm:text-3xl tracking-widest text-sky-700">Featured Trips</p>
            <h2 className="text-2xl font-bold leading-tight text-gray-900 sm:text-[28px]">Journeys our travellers love</h2>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => scroll(-1)} className={ARROW_CLASS} aria-label="Previous featured trip">
              <ChevronLeft size={20} />
            </button>
            <button type="button" onClick={() => scroll(1)} className={ARROW_CLASS} aria-label="Next featured trip">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-6 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {FEATURED_TRIP_CARDS.map((trip, index) => {
            const real = trip as typeof trip & TripExtras;
            const sample = SAMPLES.length ? SAMPLES[index % SAMPLES.length] : undefined;
            const rating = real.rating ?? sample?.rating;
            const priceUsd = real.priceUsd ?? sample?.priceUsd;
            return (
            <Link
              key={trip.slug}
              href={trip.href}
              data-featured-card
              className="group flex min-w-[85%] snap-start flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-2 hover:border-sky-600 hover:shadow-xl motion-reduce:transform-none sm:min-w-[calc((100%-1.5rem)/2)] lg:min-w-[calc((100%-3rem)/3)]"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={trip.image}
                  alt={trip.imageAlt}
                  fill
                  sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
                />
                {priceUsd && (
                  <span className="absolute right-2 top-2 flex items-center rounded bg-white px-1.5 py-0.5 text-xs font-bold text-gray-900 shadow-md">
                    <DollarSign size={12} aria-hidden="true" className="text-emerald-600" />
                    {priceUsd.toLocaleString("en-US")} USD
                  </span>
                )}
              </div>
              <span
                aria-hidden="true"
                className="h-1 origin-left scale-x-0 bg-gradient-to-r from-sky-600 to-teal-600 transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-xl font-bold leading-snug text-gray-900 group-hover:text-sky-700">{trip.title}</h3>
                {rating && (
                  <div className="mt-2 flex gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={18}
                        aria-hidden="true"
                        className={star <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"}
                      />
                    ))}
                  </div>
                )}
                <div className="mt-auto pt-3">
                <div className="flex items-center justify-between gap-3 border-t border-gray-200 pt-3">
                  <span className="inline-flex items-center gap-2 text-base font-semibold text-gray-800">
                    <CalendarDays size={16} aria-hidden="true" className="text-sky-700" />
                    {trip.facts.find((fact) => fact.label.toLowerCase() === "duration")?.value}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-md bg-sky-700 px-5 py-2 text-base font-semibold text-white transition-colors hover:bg-teal-700">
                    View <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
                </div>
              </div>
            </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}