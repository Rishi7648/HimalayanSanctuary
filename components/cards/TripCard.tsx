import Link from "next/link";
import Image from "next/image";
import { Clock, Mountain, Star } from "lucide-react";
import type { TripImage } from "@prisma/client";
import { DIFFICULTY_LABELS, formatAltitude, formatPrice } from "@/lib/queries";
import type { getTripCardData } from "@/lib/queries";
import type { TripWithImages } from "@/types";

/** The pre-computed card shape produced by getTripCardData() in lib/queries.ts. */
type TripCardData = Awaited<ReturnType<typeof getTripCardData>>;

/**
 * Card data is normally produced by getTripCardData(), but a raw Prisma trip
 * payload (images + destination + categories included, as returned by
 * getFeaturedTrips/listTrips) is also accepted. The fields that differ between
 * the two shapes are optional so both type-check without narrowing.
 */
export type TripCardTrip = Omit<TripCardData, "cover" | "coverAlt" | "activity"> & {
  images?: TripWithImages["images"];
  categories?: TripWithImages["categories"];
  cover?: string;
  coverAlt?: string;
  activity?: TripCardData["activity"];
};

type TripCardProps = {
  trip: TripCardTrip;
};

export default function TripCard({ trip }: TripCardProps) {
  // `cover` is either a pre-computed URL string or a TripImage row.
  const cover: string | TripImage | undefined = trip.cover || trip.images?.find((i) => i.isCover) || trip.images?.[0];
  const activity = trip.activity || trip.categories?.[0]?.category;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-forest-900/10 bg-white shadow-card transition-shadow duration-300 hover:shadow-lift">
      <Link href={`/trips/${trip.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        {cover && (
          <Image
            // Type cast only: `.url`/`.alt` are undefined on a plain string, so the
            // `|| cover` / `|| trip.title` fallbacks behave exactly as in the original JS.
            src={((cover as TripImage).url || cover) as string}
            alt={((cover as TripImage).alt || trip.title) as string}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        {trip.featured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-ember-600 px-2.5 py-1 text-[11px] font-semibold text-white">
            <Star size={11} fill="currentColor" /> Featured
          </span>
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-forest-950/65 px-2.5 py-1 text-[11px] font-medium text-cream-50 backdrop-blur-sm">
          {trip.destination?.name}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-ember-600">
          {activity?.name || "Trip"}
        </p>
        <h3 className="font-display text-xl leading-snug text-forest-950">
          <Link href={`/trips/${trip.slug}`} className="transition-colors hover:text-forest-700">
            {trip.title}
          </Link>
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-mountain-900/70">
          <span className="inline-flex items-center gap-1">
            <Clock size={13} /> {trip.durationDays} days
          </span>
          <span className="inline-flex items-center gap-1">
            <Mountain size={13} /> {formatAltitude(trip.maxAltitude)}
          </span>
          <span>{DIFFICULTY_LABELS[trip.difficulty]}</span>
        </div>
        <div className="mt-4 flex items-end justify-between border-t border-forest-900/10 pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-mountain-900/50">From</p>
            <p className="font-display text-xl text-forest-900">{formatPrice(trip.priceUsd)}</p>
          </div>
          <Link href={`/trips/${trip.slug}`} className="btn-outline px-4 py-2 text-xs">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
