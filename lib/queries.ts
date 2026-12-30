import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { TripFull, TripFilters, TripWithImages, SiteSettings, NavData } from "@/types";

const FALLBACK_NAV_DATA: NavData = {
  destinations: [
    {
      slug: "nepal",
      name: "Nepal",
      country: "Nepal",
      heroImage: "/images/annapurna-4.jpg",
      regions: [
        { slug: "everest", name: "Everest" },
        { slug: "annapurna", name: "Annapurna" },
        { slug: "langtang", name: "Langtang" },
      ],
    },
    {
      slug: "tibet",
      name: "Tibet",
      country: "China (Tibet Autonomous Region)",
      heroImage: "/images/tibet-8.jpg",
      regions: [
        { slug: "kailash", name: "Kailash & Ngari" },
        { slug: "everest-north", name: "Everest North" },
        { slug: "lhasa", name: "Lhasa & Central Tibet" },
      ],
    },
    {
      slug: "bhutan",
      name: "Bhutan",
      country: "Bhutan",
      heroImage: "/images/bhutan-1.jpg",
      regions: [
        { slug: "paro", name: "Paro & Thimphu" },
        { slug: "bumthang", name: "Bumthang" },
      ],
    },
  ],
  activities: [
    { slug: "trekking-hiking", name: "Trekking & Hiking", icon: null },
    { slug: "climbing-expeditions", name: "Climbing & Expeditions", icon: null },
    { slug: "cultural-tours", name: "Cultural Tours", icon: null },
  ],
  featuredTrips: [],
};

const reportedDatabaseFallbacks = new Set<string>();

function isDatabaseUnavailable(error: unknown): boolean {
  return (
    error instanceof Prisma.PrismaClientInitializationError ||
    (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P1001")
  );
}

async function withDatabaseFallback<T>(operation: () => Promise<T>, fallback: T, label: string): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    if (!isDatabaseUnavailable(error)) throw error;
    if (!reportedDatabaseFallbacks.has(label)) {
      console.warn(`[database unavailable] ${label}; using fallback data until the database is connected.`);
      reportedDatabaseFallbacks.add(label);
    }
    return fallback;
  }
}

/** Cached site settings (key/value store). */
export async function getSettings(): Promise<SiteSettings> {
  const rows = await withDatabaseFallback(() => prisma.siteSetting.findMany(), [], "site settings");
  const map: Record<string, string> = {};
  for (const r of rows) map[r.key] = r.value;
  return {
    siteName: map.siteName || "Himalayan Sanctuary Adventure",
    tagline: map.tagline || "",
    email: map.email || "",
    phone: map.phone || "",
    whatsapp: map.whatsapp || "",
    address: map.address || "",
    established: map.established || "",
    heroTitle: map.heroTitle || "",
    heroSubtitle: map.heroSubtitle || "",
    aboutShort: map.aboutShort || "",
    stats: safeJson(map.stats, []),
    social: safeJson(map.social, {}),
    whatsappMessage: map.whatsappMessage || "Hello, I would like to plan a trip.",
  };
}

function safeJson<T>(value: string | undefined, fallback: T): T {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

/** Navigation data for the header (destinations, regions, activities, featured trips). */
export async function getNavData(): Promise<NavData> {
  return withDatabaseFallback(async () => {
    const [destinations, activities, trips] = await Promise.all([
      prisma.destination.findMany({
        orderBy: { sortOrder: "asc" },
        include: { regions: { orderBy: { sortOrder: "asc" }, select: { slug: true, name: true } } },
      }),
      prisma.category.findMany({ where: { type: "ACTIVITY" }, orderBy: { sortOrder: "asc" } }),
      prisma.trip.findMany({
        where: { status: "PUBLISHED", featured: true },
        take: 8,
        orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
        include: {
          images: { orderBy: { sortOrder: "asc" } },
          destination: { select: { name: true, slug: true } },
          categories: { include: { category: true }, take: 1 },
        },
      }),
    ]);

    const cover = (t: TripWithImages) => t.images.find((i: { isCover: boolean }) => i.isCover) || t.images[0];

    return {
      destinations: destinations.map((d) => ({
        slug: d.slug,
        name: d.name,
        country: d.country,
        heroImage: d.heroImage,
        regions: d.regions,
      })),
      activities: activities.map((a) => ({ slug: a.slug, name: a.name, icon: a.icon })),
      featuredTrips: trips.map((t) => ({
        slug: t.slug,
        title: t.title,
        durationDays: t.durationDays,
        priceUsd: t.priceUsd,
        cover: cover(t)?.url || "",
        destination: t.destination.name,
        activity: t.categories[0]?.category.name || "Trip",
      })),
    };
  }, FALLBACK_NAV_DATA, "navigation data");
}

export async function getFeaturedTrips(limit = 6) {
  const trips = await withDatabaseFallback(
    () =>
      prisma.trip.findMany({
        where: { status: "PUBLISHED", featured: true },
        take: limit,
        orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
        include: {
          images: { orderBy: { sortOrder: "asc" } },
          destination: { select: { name: true, slug: true } },
          categories: { include: { category: { select: { name: true, slug: true } } } },
        },
      }),
    [],
    "featured trips"
  );
  return trips;
}

export async function getTripCardData(trip: TripWithImages) {
  const cover = trip.images.find((i) => i.isCover) || trip.images[0];
  return {
    slug: trip.slug,
    title: trip.title,
    durationDays: trip.durationDays,
    difficulty: trip.difficulty,
    maxAltitude: trip.maxAltitude,
    priceUsd: trip.priceUsd,
    featured: trip.featured,
    cover: cover?.url || "",
    coverAlt: cover?.alt || trip.title,
    destination: trip.destination,
    activity: trip.categories[0]?.category || null,
  };
}

export async function getDestinations() {
  return withDatabaseFallback(
    () => prisma.destination.findMany({ orderBy: { sortOrder: "asc" } }),
    [],
    "destinations"
  );
}

export async function getSitemapData() {
  return withDatabaseFallback(
    async () => {
      const [trips, destinations, blogs] = await Promise.all([
        prisma.trip.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
        prisma.destination.findMany({ select: { slug: true, updatedAt: true } }),
        prisma.blog.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
      ]);
      return { trips, destinations, blogs };
    },
    { trips: [], destinations: [], blogs: [] },
    "sitemap data"
  );
}

export async function getDestination(slug: string) {
  return withDatabaseFallback(
    () =>
      prisma.destination.findUnique({
        where: { slug },
        include: { regions: { orderBy: { sortOrder: "asc" } } },
      }),
    null,
    `destination ${slug}`
  );
}

export async function getRelatedDestinations(slug: string) {
  return withDatabaseFallback(
    () => prisma.destination.findMany({ where: { NOT: { slug } }, orderBy: { sortOrder: "asc" } }),
    [],
    `related destinations for ${slug}`
  );
}

export async function getTrip(slug: string): Promise<TripFull | null> {
  return withDatabaseFallback(
    () =>
      prisma.trip.findFirst({
        where: { slug, status: "PUBLISHED" },
        include: {
          images: { orderBy: { sortOrder: "asc" } },
          destination: { select: { name: true, slug: true } },
          region: { select: { name: true, slug: true } },
          categories: { include: { category: true } },
          itinerary: { orderBy: { dayNumber: "asc" } },
          faqs: { orderBy: { sortOrder: "asc" } },
        },
      }),
    null,
    `trip ${slug}`
  );
}

export async function getRelatedTrips(trip: TripFull, limit = 3) {
  const categoryIds = trip.categories.map((c) => c.categoryId);
  return withDatabaseFallback(
    () =>
      prisma.trip.findMany({
        where: {
          status: "PUBLISHED",
          NOT: { id: trip.id },
          OR: [{ destinationId: trip.destinationId }, { categories: { some: { categoryId: { in: categoryIds } } } }],
        },
        take: limit,
        orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
        include: {
          images: true,
          destination: { select: { name: true, slug: true } },
          categories: { include: { category: true }, take: 1 },
        },
      }),
    [],
    `related trips for ${trip.slug}`
  );
}

export async function listTrips(filters: TripFilters) {
  const where: Record<string, unknown> = { status: "PUBLISHED" };
  if (filters.destination) where.destination = { slug: filters.destination };
  if (filters.region) where.region = { slug: filters.region };
  if (filters.activity) where.categories = { some: { category: { slug: filters.activity } } };
  if (filters.difficulty) where.difficulty = filters.difficulty;
  if (filters.maxDuration) where.durationDays = { lte: Number(filters.maxDuration) };
  if (filters.minDuration)
    where.durationDays = { ...((where.durationDays as Record<string, unknown>) || {}), gte: Number(filters.minDuration) };
  if (filters.maxPrice) where.priceUsd = { lte: Number(filters.maxPrice) };
  if (filters.q) where.title = { contains: filters.q, mode: "insensitive" };

  const page = Math.max(1, Number(filters.page) || 1);
  const perPage = 9;

  const [total, trips] = await withDatabaseFallback(
    () =>
      Promise.all([
        prisma.trip.count({ where }),
        prisma.trip.findMany({
          where,
          orderBy: (() => {
            switch (filters.sort) {
              case "price-asc":
                return { priceUsd: "asc" };
              case "price-desc":
                return { priceUsd: "desc" };
              case "duration-asc":
                return { durationDays: "asc" };
              case "duration-desc":
                return { durationDays: "desc" };
              default:
                return [{ featured: "desc" }, { publishedAt: "desc" }];
            }
          })(),
          skip: (page - 1) * perPage,
          take: perPage,
          include: {
            images: { orderBy: { sortOrder: "asc" } },
            destination: { select: { name: true, slug: true } },
            categories: { include: { category: true }, take: 1 },
          },
        }),
      ]),
    [0, []] as const,
    "trip list"
  );

  return { trips, total, page, perPage, totalPages: Math.max(1, Math.ceil(total / perPage)) };
}

export async function getBlog(slug: string) {
  return withDatabaseFallback(
    () =>
      prisma.blog.findFirst({
        where: { slug, status: "PUBLISHED" },
        include: { category: true },
      }),
    null,
    `blog ${slug}`
  );
}

export async function getRelatedPosts(post: { id: string; categoryId: string | null }, limit = 3) {
  return withDatabaseFallback(
    () =>
      prisma.blog.findMany({
        where: {
          status: "PUBLISHED",
          NOT: { id: post.id },
          OR: [{ categoryId: post.categoryId }, { isFeatured: true }],
        },
        take: limit,
        orderBy: { publishedAt: "desc" },
      }),
    [],
    `related posts for ${post.id}`
  );
}

export async function listBlogs({ page = 1, category, q }: { page?: number; category?: string; q?: string } = {}) {
  const where: Record<string, unknown> = { status: "PUBLISHED" };
  if (category) where.category = { slug: category };
  if (q) where.OR = [{ title: { contains: q, mode: "insensitive" } }, { excerpt: { contains: q, mode: "insensitive" } }];
  const perPage = 6;
  const [total, posts] = await withDatabaseFallback(
    () =>
      Promise.all([
        prisma.blog.count({ where }),
        prisma.blog.findMany({
          where,
          orderBy: [{ isFeatured: "desc" }, { publishedAt: "desc" }],
          skip: (page - 1) * perPage,
          take: perPage,
          include: { category: true },
        }),
      ]),
    [0, []] as const,
    "blog list"
  );
  return { posts, total, page, perPage, totalPages: Math.max(1, Math.ceil(total / perPage)) };
}

export async function getReviews() {
  return withDatabaseFallback(
    () => prisma.review.findMany({ where: { published: true }, orderBy: { reviewDate: "desc" } }),
    [],
    "reviews"
  );
}

export async function getTeam() {
  return withDatabaseFallback(
    () => prisma.teamMember.findMany({ orderBy: [{ isLeadership: "desc" }, { sortOrder: "asc" }] }),
    [],
    "team"
  );
}

export async function getFaqs(category?: string | null) {
  return prisma.faq.findMany({ where: category ? { category } : {}, orderBy: { sortOrder: "asc" } });
}

export async function getTripOptions() {
  return withDatabaseFallback(
    async () => {
      const [destinations, activities, trips] = await Promise.all([
        prisma.destination.findMany({ select: { slug: true, name: true }, orderBy: { name: "asc" } }),
        prisma.category.findMany({
          where: { type: "ACTIVITY" },
          select: { slug: true, name: true },
          orderBy: { sortOrder: "asc" },
        }),
        prisma.trip.findMany({
          where: { status: "PUBLISHED" },
          select: { slug: true, title: true, priceUsd: true },
          orderBy: { title: "asc" },
        }),
      ]);
      return { destinations, activities, trips };
    },
    { destinations: [], activities: [], trips: [] },
    "trip options"
  );
}

export async function getBlogCategories() {
  return withDatabaseFallback(
    () => prisma.category.findMany({ where: { type: "BLOG" }, orderBy: { name: "asc" } }),
    [],
    "blog categories"
  );
}

export const DIFFICULTY_LABELS = {
  EASY: "Easy",
  MODERATE: "Moderate",
  CHALLENGING: "Challenging",
  STRENUOUS: "Strenuous",
};

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export function formatAltitude(metres: number) {
  return `${new Intl.NumberFormat("en-US").format(metres)} m`;
}
