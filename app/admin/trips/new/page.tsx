import { prisma } from "@/lib/prisma";
import TripForm from "@/components/admin/TripForm";

export const dynamic = "force-dynamic";

export default async function NewTripPage() {
  const [destinations, categories] = await Promise.all([
    prisma.destination.findMany({ include: { regions: true }, orderBy: { name: "asc" } }),
    prisma.category.findMany({ where: { type: "ACTIVITY" }, orderBy: { name: "asc" } }),
  ]);
  return <TripForm destinations={destinations} categories={categories} />;
}
