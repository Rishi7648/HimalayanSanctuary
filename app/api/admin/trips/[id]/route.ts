import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin, canEdit } from "@/lib/admin";
import { readJson, ok, fail, toStringArray } from "@/lib/api-helpers";

export const runtime = "nodejs";

/** Shape of nested image / itinerary / category entries accepted by PATCH. */
type TripImageInput = { url: string; alt?: string; isCover?: boolean };
type ItineraryDayInput = {
  title: string;
  description?: string;
  trekkingHours?: string | null;
  maxAltitude?: number | string | null;
  meals?: string | null;
  accommodation?: string | null;
};

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.response;
  const { id } = await params;

  const trip = await prisma.trip.findUnique({
    where: { id },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      itinerary: { orderBy: { dayNumber: "asc" } },
      categories: { include: { category: { select: { id: true, name: true, slug: true } } } },
    },
  });
  if (!trip) return fail("Trip not found.", 404);
  return ok({ trip });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.response;
  if (!canEdit(auth.session)) return fail("You do not have permission to edit trips.", 403);

  const { id } = await params;
  const existing = await prisma.trip.findUnique({ where: { id } });
  if (!existing) return fail("Trip not found.", 404);

  const body = await readJson(request);
  if (!body) return fail("Invalid request body.");

  const data: Record<string, unknown> = {};
  const scalarFields = [
    "title",
    "subtitle",
    "overview",
    "destinationId",
    "regionId",
    "durationDays",
    "difficulty",
    "maxAltitude",
    "accommodation",
    "meals",
    "bestSeason",
    "groupSize",
    "priceUsd",
    "featured",
    "status",
    "essentialInfo",
    "seoTitle",
    "seoDescription",
  ];
  for (const f of scalarFields) {
    if (f in body) data[f] = body[f] === "" ? null : body[f];
  }
  for (const f of ["durationDays", "maxAltitude", "priceUsd"]) {
    if (f in data) data[f] = Number(data[f]);
  }
  if ("featured" in data) data.featured = Boolean(data.featured);
  if ("highlights" in body) data.highlights = toStringArray(body.highlights);
  if ("inclusions" in body) data.inclusions = toStringArray(body.inclusions);
  if ("exclusions" in body) data.exclusions = toStringArray(body.exclusions);

  if (Array.isArray(body.images)) {
    await prisma.tripImage.deleteMany({ where: { tripId: id } });
    data.images = {
      create: (body.images as TripImageInput[]).map((img, i) => ({ // cast: JSON payload entries
        url: img.url,
        alt: img.alt || "",
        isCover: i === 0 ? true : Boolean(img.isCover),
        sortOrder: i,
      })),
    };
  }
  if (Array.isArray(body.itinerary)) {
    await prisma.itineraryDay.deleteMany({ where: { tripId: id } });
    data.itinerary = {
      create: (body.itinerary as ItineraryDayInput[]).map((d, i) => ({ // cast: JSON payload entries
        dayNumber: i + 1,
        title: d.title,
        description: d.description || "",
        trekkingHours: d.trekkingHours || null,
        maxAltitude: d.maxAltitude ? Number(d.maxAltitude) : null,
        meals: d.meals || null,
        accommodation: d.accommodation || null,
      })),
    };
  }
  if (Array.isArray(body.categoryIds)) {
    await prisma.tripCategory.deleteMany({ where: { tripId: id } });
    data.categories = {
      create: (body.categoryIds as string[]).map((categoryId, i) => ({ categoryId, isPrimary: i === 0 })), // cast: JSON payload entries
    };
  }

  // Cast: the incremental update object is built as Record<string, unknown> above; the keys
  // mirror Prisma's TripUncheckedUpdateInput shape (relation ids are set directly).
  const trip = await prisma.trip.update({ where: { id }, data: data as Prisma.TripUncheckedUpdateInput });
  return ok({ trip });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.response;
  if (!canEdit(auth.session)) return fail("You do not have permission to delete trips.", 403);

  const { id } = await params;
  // Content is archived rather than destroyed, preserving URLs and history.
  const trip = await prisma.trip.update({ where: { id }, data: { status: "ARCHIVED" } });
  return ok({ trip, message: "Trip archived." });
}
