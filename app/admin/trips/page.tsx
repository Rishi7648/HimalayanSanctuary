"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Search, Loader2, Pencil, Archive, Star } from "lucide-react";

const STATUS_COLORS: Record<string, string> = {
  PUBLISHED: "bg-forest-50 text-forest-700",
  DRAFT: "bg-cream-200 text-mountain-900",
  ARCHIVED: "bg-mountain-100 text-mountain-700",
};

/* Shape of a trip row as returned by /api/admin/trips. */
type TripRow = {
  id: string;
  slug: string;
  title: string;
  durationDays: number;
  difficulty: string;
  priceUsd: number;
  status: string;
  featured: boolean;
  destination: string | null;
  cover: string | null;
  inquiries: number;
  updatedAt: string;
};

export default function TripsAdmin() {
  const [trips, setTrips] = useState<TripRow[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/trips?q=${encodeURIComponent(q)}&status=${status}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load");
      setTrips(data.trips);
      setTotal(data.total);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, [q, status]);

  useEffect(() => {
    load();
  }, [load]);

  async function archive(id: string, title: string) {
    if (!window.confirm(`Archive “${title}”? It will be hidden from the public website.`)) return;
    const res = await fetch(`/api/admin/trips/${id}`, { method: "DELETE" });
    if (res.ok) load();
    else alert("Could not archive trip.");
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl text-forest-950">Trips</h1>
          <p className="mt-1 text-sm text-mountain-900/60">{total} trips in total</p>
        </div>
        <Link href="/admin/trips/new" className="btn-primary text-xs">
          <Plus size={15} /> Add trip
        </Link>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <div className="relative w-full max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-mountain-900/40" />
          <input type="search" placeholder="Search trips…" className="field-input pl-9 py-2 text-sm" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search trips" />
        </div>
        <select className="field-input w-auto py-2 text-sm" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          <option value="">All statuses</option>
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
          <option value="ARCHIVED">Archived</option>
        </select>
      </div>

      {error && <p className="mb-3 text-sm text-ember-600">{error}</p>}

      <div className="overflow-x-auto rounded-xl border border-forest-900/10 bg-white">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-forest-50 text-xs uppercase tracking-wider text-mountain-900/60">
            <tr>
              <th className="px-4 py-3 font-semibold">Trip</th>
              <th className="px-4 py-3 font-semibold">Destination</th>
              <th className="px-4 py-3 font-semibold">Duration</th>
              <th className="px-4 py-3 font-semibold">Price</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Inquiries</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest-900/5">
            {loading ? (
              <tr>
                <td colSpan={7} className="py-12 text-center">
                  <Loader2 size={18} className="mx-auto animate-spin text-mountain-900/40" />
                </td>
              </tr>
            ) : trips.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-mountain-900/50">
                  No trips found.
                </td>
              </tr>
            ) : (
              trips.map((t) => (
                <tr key={t.id} className="hover:bg-forest-50/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md bg-forest-50">
                        {t.cover && <Image src={t.cover} alt="" fill sizes="64px" className="object-cover" />}
                      </div>
                      <div className="min-w-0">
                        <Link href={`/admin/trips/${t.id}`} className="block truncate font-medium text-forest-950 hover:text-forest-700">
                          {t.title}
                        </Link>
                        <div className="mt-0.5 flex items-center gap-2 text-xs text-mountain-900/50">
                          {t.featured && (
                            <span className="inline-flex items-center gap-0.5 text-ember-600">
                              <Star size={10} fill="currentColor" /> featured
                            </span>
                          )}
                          <span>/trips/{t.slug}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">{t.destination}</td>
                  <td className="px-4 py-3">{t.durationDays} days</td>
                  <td className="px-4 py-3">${t.priceUsd.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${STATUS_COLORS[t.status]}`}>{t.status}</span>
                  </td>
                  <td className="px-4 py-3">{t.inquiries}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1">
                      <Link href={`/admin/trips/${t.id}`} className="rounded-md p-1.5 text-forest-700 hover:bg-forest-50" aria-label={`Edit ${t.title}`}>
                        <Pencil size={15} />
                      </Link>
                      <button type="button" onClick={() => archive(t.id, t.title)} className="rounded-md p-1.5 text-mountain-900/60 hover:bg-cream-100" aria-label={`Archive ${t.title}`}>
                        <Archive size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
