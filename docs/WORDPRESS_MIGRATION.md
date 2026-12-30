# WordPress Migration Plan

This document describes how to move the existing WordPress site into this
Next.js application without losing content or search visibility.

## 1. Inventory and freeze

1. Export the WordPress content: posts, pages, trips (custom post types),
   reviews, media library, categories, tags and SEO metadata (Yoast/RankMath).
2. Record every public URL and its current search ranking. The redirect map
   below is the starting point.
3. Agree with the company which content is approved to migrate. Nothing is
   deleted from WordPress until the new site is live and signed off.

## 2. URL mapping

| WordPress URL pattern | Next.js URL | Action |
| --- | --- | --- |
| `/` | `/` | keep |
| `/treks`, `/trekking`, `/tours` | `/trips` | permanent redirect |
| `/treks/{trip-slug}` | `/trips/{trip-slug}` | permanent redirect, keep slug |
| `/destination/nepal` | `/destinations/nepal` | permanent redirect |
| `/about-us`, `/about` | `/about` | permanent redirect |
| `/testimonials`, `/reviews` | `/reviews` | permanent redirect |
| `/blog/{post-slug}` | `/blog/{post-slug}` | keep slug |
| `/contact-us` | `/contact` | permanent redirect |
| Media files | Cloudinary or `/images` | keep `alt` text |

Slugs should be preserved where possible. When a slug must change, add a row
to `next.config.mjs` `redirects()` (implemented in this project) before launch.

## 3. Content mapping

| WordPress | Database model |
| --- | --- |
| Destination pages | `Destination` + `Region` |
| Trip posts (ACP/Custom fields) | `Trip`, `TripImage`, `ItineraryDay`, `TripCategory` |
| Blog posts | `Blog` (HTML content, sanitized on save) |
| Reviews | `Review` (`isVerified` must be true for migrated, genuine reviews) |
| Team members | `TeamMember` |
| FAQs | `Faq` |
| Site identity, phone, social links | `SiteSetting` |

## 4. Migration procedure

1. Export WordPress data to JSON (posts, meta, media) with WP Export or a CLI
   script.
2. Write a one-off import script using Prisma (`prisma/blog.create`,
   `prisma.trip.create`, ...). Keep the original `post_date` for
   `publishedAt`, and copy Yoast titles/descriptions into `seoTitle` and
   `seoDescription`.
3. Download the media library and upload it to Cloudinary (or `/public/images`).
   Store the returned URLs in `TripImage`/`Blog.coverImage` and keep the
   original `alt` text.
4. Verify every migrated URL returns 200, every image renders, and every trip
   has an itinerary, inclusions, exclusions and a price.
5. Run the redirect map against a crawler (Screaming Frog or `wget --spider`)
   and confirm no 404s from the old sitemap.
6. Submit the new `sitemap.xml` in Google Search Console and Bing Webmaster
   Tools. Monitor 404s for the first 60 days.

## 5. Content verification

All content in the seeded database is sample data. Before launch, company
staff must review and approve every trip, biography, review and membership
claim. Sample reviews are stored with `isVerified: false`; set the flag to
true only for genuine, attributable customer reviews.
