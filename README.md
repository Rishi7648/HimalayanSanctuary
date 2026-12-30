# Himalayan Sanctuary Adventure

A full-stack travel platform for trekking, climbing and cultural journeys in Nepal, Tibet and Bhutan. Built with Next.js (App Router, TypeScript), Tailwind CSS, PostgreSQL and Prisma.

## Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router, Server Components by default, strict TypeScript) |
| UI | React 19, Tailwind CSS, Framer Motion-ready scroll reveals, Lucide icons |
| Database | PostgreSQL with Prisma ORM |
| APIs | Next.js Route Handlers |
| Auth | Auth.js (NextAuth v4) credentials provider, JWT sessions |
| Validation | Zod + React Hook Form |
| Images | Next/Image optimization, Cloudinary (optional) or local uploads |
| Content | Sanitized HTML for blog articles |

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# edit .env with your database URL and a random AUTH_SECRET

# 3. Create the database schema
npx prisma db push

# 4. Load development sample data
npm run db:seed

# 5. Start the development server
npm run dev
```

Open http://localhost:3000. The seeded administrator is:

- Email: `admin@himalayasanctuary.com`
- Password: `Admin@12345`

Change this password before any public deployment.

> If your shell has a `DATABASE_URL` exported globally (some sandboxes do), run Prisma commands with it unset: `env -u DATABASE_URL npx prisma db push`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Generate Prisma client and build for production |
| `npm run start` | Serve the production build |
| `npm run db:push` | Apply the Prisma schema to the database |
| `npm run db:migrate` | Create and apply a migration (use in production) |
| `npm run db:seed` | Load development sample data |
| `npm run db:studio` | Open Prisma Studio |

## Project structure

```
app/
  (public pages)         Home, trips, destinations, blog, reviews, about, contact
  admin/                 Protected dashboard (trips, inquiries, content, settings)
  api/
    inquiries/           Public inquiry endpoint (Zod, rate limit, honeypot)
    admin/               Protected CRUD APIs + image upload
    auth/[...nextauth]/  Auth.js route handler
components/
  layout/                Navbar (mega menu, mobile drawer), Footer
  cards/                 Trip, destination, blog and review cards
  trips/                 Filters, gallery, itinerary accordion
  forms/                 Reusable inquiry form (React Hook Form + Zod)
  admin/                 Sidebar, generic CRUD screens, image uploader, trip editor
  ui/                    Reveal, headings, breadcrumbs, empty/loading states
lib/
  prisma.ts              Singleton Prisma client
  queries.ts             Reusable data-access functions
  validation.ts          Zod schemas and API error helpers
  auth.ts                Auth.js configuration
  admin.ts               Server-side admin guards
  rate-limit.ts          In-memory rate limiter
  crud.ts                Generic admin CRUD handler factory
prisma/
  schema.prisma          Relational schema
  seed.js                Development sample data (plain JS Node script, runs outside the app bundle)
docs/
  WORDPRESS_MIGRATION.md Migration and redirect plan
```

## Data model

`AdminUser`, `Destination`, `Region`, `Category` (activity or blog), `Trip`, `TripCategory`, `TripImage`, `ItineraryDay`, `Blog`, `Review`, `Inquiry`, `TeamMember`, `Faq`, `SiteSetting`.

Trips store their price, difficulty, altitude, season, group size, highlights, inclusions, exclusions, essential information, SEO fields, gallery and a full day-by-day itinerary. Every public trip page is rendered from the database.

## Public website

- **Homepage**: hero, trip finder, destinations, featured trips, activities, reasons to travel, company introduction, testimonials, blog, final CTA.
- **Trips**: filter by destination, region, activity, duration, difficulty and price; sort and paginate; parameters live in the URL. Loading skeletons and an empty state are included.
- **Trip details**: gallery, facts, overview, highlights, itinerary accordion, inclusions/exclusions, essential information, FAQs, related trips, sticky desktop booking card, mobile sticky CTA and inquiry form.
- **Destinations**: dynamic pages for Nepal, Tibet and Bhutan with regional guides (Everest, Annapurna, Langtang, Manaslu, Mustang, Makalu, Dolpo, Kanchenjunga, Dhaulagiri, Rara, and more), trip listings and related destinations.
- **Blog**: listing with category filter and search, and rich article pages with sanitized HTML, related posts and structured data.
- **Reviews**: customer reviews with rating, source and date. Sample reviews are marked unverified and the page shows a development notice until they are verified.
- **Contact**: contact details, map and a validated inquiry form.

## Admin dashboard

`/admin` is protected by Auth.js and middleware. Modules: overview, trips, destinations, categories, itineraries (inside each trip), blogs, reviews, inquiries, team members, FAQs and website settings.

- Trips: create, edit, publish/unpublish, archive, image uploads, gallery, pricing, itinerary days, inclusions/exclusions, featured flag.
- Inquiries: status workflow **New → Contacted → Follow-up → Closed**, internal notes and quick email links.
- All content: create, edit and delete through protected REST endpoints under `/api/admin/*`.

## Security

- Credentials hashed with bcrypt; JWT sessions signed with `AUTH_SECRET`.
- Middleware protects `/admin/*` and `/api/admin/*`; APIs re-check the session server-side.
- Zod validation on every inquiry and API input; honeypot field plus a 10-minute rate limit on the public inquiry endpoint.
- Uploads restricted by MIME type and size, written with random filenames (or pushed to Cloudinary).
- Blog HTML sanitized with `sanitize-html` before rendering.
- Secrets live in `.env` only; `.env.example` ships without real values.

## SEO

- Dynamic metadata and canonical URLs on every page.
- Open Graph and Twitter card metadata.
- `app/sitemap.ts` and `app/robots.ts`.
- JSON-LD `TouristTrip` on trip pages and `BlogPosting` on articles.
- Breadcrumbs, semantic HTML, descriptive alt text, server-rendered public content.
- Permanent redirects for legacy WordPress URLs in `next.config.mjs`.

## Deployment

1. Provision PostgreSQL and run `npx prisma migrate deploy`.
2. Set every variable from `.env.example` in the hosting provider.
3. Build and start: `npm run build && npm run start` (Node 20+).
4. (Optional) Configure Cloudinary for production image storage; without it, uploads go to `public/uploads`, which requires a persistent volume.
5. Create an administrator through the seed script or Prisma Studio and remove the seeded password.

## Sample data notice

The database ships with **development sample content**: trips, blog articles, team biographies, FAQs and reviews. These are realistic but not verified company records. Replace them with company-approved content before launch. See `docs/WORDPRESS_MIGRATION.md` for the content and URL migration procedure.
