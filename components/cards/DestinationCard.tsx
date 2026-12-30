import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Destination } from "@prisma/client";

type DestinationCardProps = {
  destination: Destination;
  large?: boolean;
};

export default function DestinationCard({ destination, large = false }: DestinationCardProps) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className={`group relative overflow-hidden rounded-xl ${large ? "min-h-[420px]" : "min-h-[300px]"} block`}
    >
      <Image
        src={destination.heroImage}
        alt={destination.name}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest2 text-ember-400">
          {destination.country}
        </p>
        <h3 className={`mt-1 font-display text-cream-50 ${large ? "text-3xl" : "text-2xl"}`}>{destination.name}</h3>
        <p className="mt-1 line-clamp-2 max-w-md text-sm text-cream-100/75">{destination.tagline}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-cream-50">
          Explore <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
