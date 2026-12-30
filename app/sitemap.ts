import { getSitemapData } from "@/lib/queries";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://himalayasanctuary.com";

export default async function sitemap() {
  const { trips, destinations, blogs } = await getSitemapData();

  return [
    { url: BASE, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/trips`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/destinations`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/reviews`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.5 },
    { url: `${BASE}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.6 },
    ...destinations.map((d) => ({ url: `${BASE}/destinations/${d.slug}`, lastModified: d.updatedAt, changeFrequency: "weekly", priority: 0.8 })),
    ...trips.map((t) => ({ url: `${BASE}/trips/${t.slug}`, lastModified: t.updatedAt, changeFrequency: "weekly", priority: 0.8 })),
    ...blogs.map((b) => ({ url: `${BASE}/blog/${b.slug}`, lastModified: b.updatedAt, changeFrequency: "monthly", priority: 0.6 })),
  ];
}
