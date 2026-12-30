import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Mountain, Inbox, FileText, Star, Users, ArrowRight, ExternalLink } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminOverview() {
  const [trips, blogs, reviews, inquiries, team, recent, newInquiries] = await Promise.all([
    prisma.trip.count(),
    prisma.blog.count(),
    prisma.review.count(),
    prisma.inquiry.count(),
    prisma.teamMember.count(),
    prisma.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 6, include: { trip: { select: { title: true } } } }),
    prisma.inquiry.count({ where: { status: "NEW" } }),
  ]);

  const cards = [
    { label: "Trips", value: trips, href: "/admin/trips", icon: Mountain },
    { label: "Blogs", value: blogs, href: "/admin/blogs", icon: FileText },
    { label: "Reviews", value: reviews, href: "/admin/reviews", icon: Star },
    { label: "Team", value: team, href: "/admin/team", icon: Users },
    { label: "Inquiries", value: inquiries, href: "/admin/inquiries", icon: Inbox },
  ];

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl text-forest-950">Overview</h1>
          <p className="mt-1 text-sm text-mountain-900/60">Website content and customer inquiries at a glance.</p>
        </div>
        <Link href="/" target="_blank" className="btn-outline text-xs">
          <ExternalLink size={14} /> View website
        </Link>
      </div>

      {newInquiries > 0 && (
        <div className="mb-6 flex items-center justify-between rounded-lg border border-ember-600/30 bg-ember-50 px-4 py-3 text-sm text-ember-800">
          <span>
            <strong>{newInquiries}</strong> new {newInquiries === 1 ? "inquiry" : "inquiries"} awaiting a reply.
          </span>
          <Link href="/admin/inquiries?status=NEW" className="font-semibold hover:underline">
            Review →
          </Link>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="rounded-xl border border-forest-900/10 bg-white p-5 transition hover:shadow-card">
            <c.icon size={18} className="mb-3 text-forest-700" />
            <p className="font-display text-2xl text-forest-950">{c.value}</p>
            <p className="text-xs text-mountain-900/60">{c.label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-forest-900/10 bg-white">
          <div className="flex items-center justify-between border-b border-forest-900/10 px-5 py-4">
            <h2 className="font-display text-lg text-forest-950">Recent inquiries</h2>
            <Link href="/admin/inquiries" className="text-xs font-medium text-forest-700 hover:underline">
              All inquiries
            </Link>
          </div>
          <ul className="divide-y divide-forest-900/5">
            {recent.map((i) => (
              <li key={i.id} className="flex items-center justify-between gap-3 px-5 py-3 text-sm">
                <div className="min-w-0">
                  <p className="truncate font-medium text-forest-950">{i.fullName}</p>
                  <p className="truncate text-xs text-mountain-900/55">
                    {i.trip?.title || "General inquiry"} · {i.country}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    i.status === "NEW" ? "bg-ember-100 text-ember-700" : "bg-forest-50 text-forest-700"
                  }`}
                >
                  {i.status.replace("_", " ")}
                </span>
              </li>
            ))}
            {recent.length === 0 && <li className="px-5 py-8 text-center text-sm text-mountain-900/50">No inquiries yet.</li>}
          </ul>
        </div>

        <div className="rounded-xl border border-forest-900/10 bg-white p-5">
          <h2 className="font-display text-lg text-forest-950">Quick actions</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { label: "Add a trip", href: "/admin/trips/new" },
              { label: "Write a blog post", href: "/admin/blogs/new" },
              { label: "Manage destinations", href: "/admin/destinations" },
              { label: "Edit website settings", href: "/admin/settings" },
            ].map((a) => (
              <Link key={a.href} href={a.href} className="group flex items-center justify-between rounded-lg border border-forest-900/10 px-4 py-3 text-sm font-medium text-forest-900 hover:border-forest-700">
                {a.label}
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
