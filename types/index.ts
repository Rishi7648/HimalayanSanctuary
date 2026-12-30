import { Prisma } from "@prisma/client";

/* ---------- Shared model types (derived from Prisma client) ---------- */

export type TripWithImages = Prisma.TripGetPayload<{
  include: {
    images: true;
    destination: { select: { name: true; slug: true } };
    categories: { include: { category: true }; take: 1 };
  };
}>;

export type TripFull = Prisma.TripGetPayload<{
  include: {
    images: true;
    destination: { select: { name: true; slug: true } };
    region: { select: { name: true; slug: true } };
    categories: { include: { category: true } };
    itinerary: true;
    faqs: true;
  };
}>;

export type BlogWithCategory = Prisma.BlogGetPayload<{ include: { category: true } }>;

export type DestinationWithRegions = Prisma.DestinationGetPayload<{
  include: { regions: true };
}>;

export type SiteSettings = {
  siteName: string;
  tagline: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  established: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutShort: string;
  stats: Array<{ value: string; label: string }>;
  social: Record<string, string>;
  whatsappMessage: string;
};

export type NavData = {
  destinations: Array<{
    slug: string;
    name: string;
    country: string;
    heroImage: string;
    regions: Array<{ slug: string; name: string }>;
  }>;
  activities: Array<{ slug: string; name: string; icon: string | null }>;
  featuredTrips: Array<{
    slug: string;
    title: string;
    durationDays: number;
    priceUsd: number;
    cover: string;
    destination: string;
    activity: string;
  }>;
};

export type TripFilters = {
  destination?: string;
  region?: string;
  activity?: string;
  difficulty?: string;
  minDuration?: string;
  maxDuration?: string;
  maxPrice?: string;
  q?: string;
  sort?: string;
  page?: string;
};

/* ---------- NextAuth session shapes ---------- */

export type AdminRole = "SUPER_ADMIN" | "ADMIN" | "EDITOR";

export type AdminSession = {
  user?: {
    name?: string | null;
    email?: string | null;
    id?: string;
    role?: AdminRole;
  };
};
