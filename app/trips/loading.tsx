import { TripCardSkeleton } from "@/components/ui/States";

export default function LoadingTrips() {
  return (
    <section className="section">
      <div className="container-site">
        <div className="mb-8 h-24 animate-pulse rounded-xl bg-forest-900/10" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <TripCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
