"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Search, Mail, Phone, Globe, CalendarDays, Users, Loader2, X, MessageSquareReply } from "lucide-react";

const STATUSES = ["NEW", "CONTACTED", "FOLLOW_UP", "CLOSED"] as const;

const STATUS_STYLE: Record<string, string> = {
  NEW: "bg-ember-100 text-ember-700",
  CONTACTED: "bg-mountain-100 text-mountain-700",
  FOLLOW_UP: "bg-cream-200 text-mountain-900",
  CLOSED: "bg-forest-50 text-forest-700",
};

/* Shape of an inquiry row as returned by /api/admin/inquiries (Prisma Inquiry
   serialized to JSON, with the included trip reduced to title/slug). */
type InquiryRow = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  country: string;
  travelers: number;
  preferredDate: string | null;
  tripName: string | null;
  message: string;
  status: string;
  adminNote: string | null;
  createdAt: string;
  ipAddress: string | null;
  trip: { title: string; slug: string } | null;
};

export default function InquiriesAdmin() {
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);
  const [detail, setDetail] = useState<InquiryRow | null>(null);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/inquiries?status=${status}&q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setInquiries(data.inquiries);
      setTotal(data.total);
      setCounts(data.counts);
    } catch {
      setInquiries([]);
    } finally {
      setLoading(false);
    }
  }, [status, q]);

  useEffect(() => {
    load();
  }, [load]);

  async function openInquiry(inquiry: InquiryRow) {
    setSelected(inquiry.id);
    setNote(inquiry.adminNote || "");
    const res = await fetch(`/api/admin/inquiries/${inquiry.id}`);
    const data = await res.json();
    setDetail(data.inquiry);
  }

  async function updateStatus(nextStatus: string) {
    if (!selected) return;
    setSaving(true);
    const res = await fetch(`/api/admin/inquiries/${selected}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    setSaving(false);
    if (res.ok) {
      await load();
      const updated = await res.json().catch(() => null);
      if (updated?.inquiry) setDetail((d) => (d ? { ...d, ...updated.inquiry } : d));
    }
  }

  async function saveNote() {
    if (!selected) return;
    setSaving(true);
    await fetch(`/api/admin/inquiries/${selected}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminNote: note }),
    });
    setSaving(false);
    await load();
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl text-forest-950">Inquiries</h1>
        <p className="mt-1 text-sm text-mountain-900/60">{total} inquiries · update statuses as you follow up.</p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => setStatus("")} className={`badge ${!status ? "bg-forest-800 text-cream-50" : "border border-forest-900/15 bg-white text-forest-900"}`}>
          All
        </button>
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatus(s)}
            className={`badge ${status === s ? "bg-forest-800 text-cream-50" : "border border-forest-900/15 bg-white text-forest-900"}`}
          >
            {s.replace("_", " ")} ({counts[s] ?? 0})
          </button>
        ))}
        <div className="relative ml-auto w-full max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-mountain-900/40" />
          <input type="search" placeholder="Search name, email…" className="field-input py-2 pl-9 text-sm" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search inquiries" />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-forest-900/10 bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-forest-50 text-xs uppercase tracking-wider text-mountain-900/60">
            <tr>
              <th className="px-4 py-3 font-semibold">Customer</th>
              <th className="px-4 py-3 font-semibold">Trip</th>
              <th className="px-4 py-3 font-semibold">Travellers</th>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest-900/5">
            {loading ? (
              <tr>
                <td colSpan={5} className="py-12 text-center">
                  <Loader2 size={18} className="mx-auto animate-spin text-mountain-900/40" />
                </td>
              </tr>
            ) : inquiries.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-mountain-900/50">
                  No inquiries found.
                </td>
              </tr>
            ) : (
              inquiries.map((i) => (
                <tr key={i.id} className="cursor-pointer hover:bg-forest-50/40" onClick={() => openInquiry(i)}>
                  <td className="px-4 py-3">
                    <p className="font-medium text-forest-950">{i.fullName}</p>
                    <p className="text-xs text-mountain-900/55">{i.email}</p>
                  </td>
                  <td className="px-4 py-3">{i.trip?.title || i.tripName || "General"}</td>
                  <td className="px-4 py-3">{i.travelers}</td>
                  <td className="px-4 py-3 text-xs text-mountain-900/60">
                    {new Date(i.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${STATUS_STYLE[i.status]}`}>{i.status.replace("_", " ")}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {detail && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-forest-950/50 p-4 sm:p-8" role="dialog" aria-modal="true">
          <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-lift">
            <div className="mb-5 flex items-start justify-between">
              <div>
                <h2 className="font-display text-xl text-forest-950">{detail.fullName}</h2>
                <p className="text-xs text-mountain-900/55">
                  Received {new Date(detail.createdAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}
                </p>
              </div>
              <button type="button" onClick={() => { setSelected(null); setDetail(null); }} className="rounded-md p-1.5 text-mountain-900/60 hover:bg-forest-50" aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-2 text-sm">
                <Mail size={15} className="text-forest-700" />
                <a href={`mailto:${detail.email}`} className="text-forest-900 underline-offset-2 hover:underline">{detail.email}</a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone size={15} className="text-forest-700" /> {detail.phone || "—"}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Globe size={15} className="text-forest-700" /> {detail.country}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users size={15} className="text-forest-700" /> {detail.travelers} travellers
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CalendarDays size={15} className="text-forest-700" />
                {detail.preferredDate ? new Date(detail.preferredDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "No date given"}
              </div>
              <div className="text-sm">
                <span className="text-mountain-900/55">Trip: </span>
                {detail.trip ? (
                  <Link href={`/trips/${detail.trip.slug}`} target="_blank" className="text-forest-700 hover:underline">
                    {detail.trip.title}
                  </Link>
                ) : (
                  detail.tripName || "General inquiry"
                )}
              </div>
            </div>

            <div className="mt-5 rounded-lg bg-cream-100 p-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-mountain-900/50">Message</p>
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-mountain-900/85">{detail.message}</p>
            </div>

            <div className="mt-5">
              <p className="field-label">Status</p>
              <div className="flex flex-wrap gap-2">
                {STATUSES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={saving}
                    onClick={() => updateStatus(s)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      detail.status === s ? "bg-forest-800 text-cream-50" : "border border-forest-900/15 bg-white text-forest-900 hover:bg-forest-50"
                    }`}
                  >
                    {s.replace("_", " ")}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="adminNote" className="field-label">
                <MessageSquareReply size={13} className="mr-1 inline" /> Internal note
              </label>
              <textarea id="adminNote" rows={3} className="field-input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Follow-up notes, quotes sent, next steps…" />
              <button type="button" onClick={saveNote} disabled={saving} className="btn-outline mt-2 text-xs">
                Save note
              </button>
            </div>

            <p className="mt-4 text-[11px] text-mountain-900/40">
              Stored securely. IP {detail.ipAddress || "unknown"} · never shown publicly.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
