import { Prisma, Difficulty, TripStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin, canEdit } from "@/lib/admin";
import { readJson, ok, fail, toStringArray, slugify } from "@/lib/api-helpers";

export const runtime = "nodejs";

/** Shape of the JSON body accepted by POST (loosely validated at runtime). */
type TripImageInput = { url: string; alt?: string; isCover?: boolean };
type ItineraryDayInput = {
  title: string;
  description?: string;
  trekkingHours?: string | null;
  maxAltitude?: number | string | null;
  meals?: string | null;
  accommodation?: string | null;
};
type TripCreateBody = {
  title?: string;
  slug?: string;
  subtitle?: string;
  overview?: string;
  destinationId?: string;
  regionId?: string | null;
  durationDays?: number | string;
  difficulty?: string;
  maxAltitude?: number | string;
  accommodation?: string;
  meals?: string;
  bestSeason?: string;
  groupSize?: string;
  priceUsd?: number | string;
  featured?: boolean;
  status?: string;
  highlights?: unknown;
  inclusions?: unknown;
  exclusions?: unknown;
  essentialInfo?: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  images?: TripImageInput[];
  itinerary?: ItineraryDayInput[];
  categoryIds?: string[];
};

export async function GET(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.response;

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";
  const status = searchParams.get("status") || "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const perPage = 20;

  const where: Prisma.TripWhereInput = {};
  if (q) where.title = { contains: q, mode: "insensitive" };
  // Cast: the status query param arrives as a plain string; invalid values simply match nothing.
  if (status) where.status = status as TripStatus;

  const [total, trips] = await Promise.all([
    prisma.trip.count({ where }),
    prisma.trip.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      skip: (page - 1) * perPage,
      take: perPage,
      include: {
        destination: { select: { name: true } },
        images: { where: { isCover: true }, take: 1 },
        _count: { select: { inquiries: true } },
      },
    }),
  ]);

  return ok({
    trips: trips.map((t) => ({
      id: t.id,
      slug: t.slug,
      title: t.title,
      durationDays: t.durationDays,
      difficulty: t.difficulty,
      priceUsd: t.priceUsd,
      status: t.status,
      featured: t.featured,
      destination: t.destination?.name,
      cover: t.images[0]?.url || null,
      inquiries: t._count.inquiries,
      updatedAt: t.updatedAt,
    })),
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / perPage)),
  });
}

export async function POST(request: Request) {
  const auth = await requireAdmin(request);
  if (!auth.authorized) return auth.response;
  if (!canEdit(auth.session)) return fail("You do not have permission to create trips.", 403);

  const body = await readJson<TripCreateBody>(request);
  if (!body) return fail("Invalid request body.");

  if (!body.title || !body.destinationId || !body.durationDays || !body.priceUsd) {
    return fail("Title, destination, duration and price are required.", 422);
  }

  let slug = body.slug ? slugify(body.slug) : slugify(body.title);
  const existing = await prisma.trip.findUnique({ where: { slug } });
  if (existing) slug = `${slug}-${Date.now().toString(36)}`;

  const trip = await prisma.trip.create({
    data: {
      slug,
      title: body.title,
      subtitle: body.subtitle || "",
      overview: body.overview || "",
      destinationId: body.destinationId,
      regionId: body.regionId || null,
      durationDays: Number(body.durationDays),
      difficulty: (body.difficulty || "MODERATE") as Difficulty, // cast: enum arrives as a plain string from JSON
      maxAltitude: Number(body.maxAltitude) || 0,
      accommodation: body.accommodation || "",
      meals: body.meals || "",
      bestSeason: body.bestSeason || "",
      groupSize: body.groupSize || "",
      priceUsd: Number(body.priceUsd),
      featured: Boolean(body.featured),
      status: (body.status || "DRAFT") as TripStatus, // cast: enum arrives as a plain string from JSON
      highlights: toStringArray(body.highlights),
      inclusions: toStringArray(body.inclusions),
      exclusions: toStringArray(body.exclusions),
      essentialInfo: body.essentialInfo || "",
      seoTitle: body.seoTitle || null,
      seoDescription: body.seoDescription || null,
      images: {
        create: (Array.isArray(body.images) ? body.images : []).map((img, i) => ({
          url: img.url,
          alt: img.alt || "",
          isCover: i === 0 ? img.isCover !== false : Boolean(img.isCover),
          sortOrder: i,
        })),
      },
      itinerary: {
        create: (Array.isArray(body.itinerary) ? body.itinerary : []).map((d, i) => ({
          dayNumber: i + 1,
          title: d.title,
          description: d.description || "",
          trekkingHours: d.trekkingHours || null,
          maxAltitude: d.maxAltitude ? Number(d.maxAltitude) : null,
          meals: d.meals || null,
          accommodation: d.accommodation || null,
        })),
      },
      categories: {
        create: (Array.isArray(body.categoryIds) ? body.categoryIds : []).map((categoryId, i) => ({
          categoryId,
          isPrimary: i === 0,
        })),
      },
    },
  });

  return ok({ trip }, 201);
}
