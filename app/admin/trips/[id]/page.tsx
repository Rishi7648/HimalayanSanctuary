import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { TripFull } from "@/types";
import TripForm from "@/components/admin/TripForm";

export const dynamic = "force-dynamic";

export default async function EditTripPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [trip, destinations, categories] = await Promise.all([
    prisma.trip.findUnique({
      where: { id },
      include: {
        images: { orderBy: { sortOrder: "asc" } },
        itinerary: { orderBy: { dayNumber: "asc" } },
        categories: { include: { category: true } },
      },
    }),
    prisma.destination.findMany({ include: { regions: true }, orderBy: { name: "asc" } }),
    prisma.category.findMany({ where: { type: "ACTIVITY" }, orderBy: { name: "asc" } }),
  ]);
  if (!trip) notFound();
  // cast: TripForm reads only the scalar fields plus images/itinerary/categories loaded here;
  // TripForm's `trip?: TripFull` prop type additionally requires destination/region/faqs.
  return <TripForm trip={trip as TripFull} destinations={destinations} categories={categories} />;
}
