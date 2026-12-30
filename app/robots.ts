const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://himalayasanctuary.com";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/", "/api/"] }],
    sitemap: `${BASE}/sitemap.xml`,
  };
}
