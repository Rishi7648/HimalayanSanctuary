"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Trash2, ChevronUp, ChevronDown, Save, Eye } from "lucide-react";
import ImageUploader from "@/components/admin/ImageUploader";
import type { Category } from "@prisma/client";
import type { TripFull, DestinationWithRegions } from "@/types";

const EMPTY = {
  title: "",
  subtitle: "",
  overview: "",
  destinationId: "",
  regionId: "",
  durationDays: "",
  difficulty: "MODERATE",
  maxAltitude: "",
  accommodation: "",
  meals: "",
  bestSeason: "",
  groupSize: "",
  priceUsd: "",
  featured: false,
  status: "DRAFT",
  essentialInfo: "",
  seoTitle: "",
  seoDescription: "",
};

// Numeric fields stay string|number: they hold raw input text, but are seeded
// from the trip record (numbers) when editing an existing trip.
type FormState = Omit<typeof EMPTY, "durationDays" | "maxAltitude" | "priceUsd"> & {
  durationDays: string | number;
  maxAltitude: string | number;
  priceUsd: string | number;
};

type TripImageState = { url: string; alt: string; isCover: boolean };

type ItineraryDayState = {
  id?: string;
  tripId?: string;
  dayNumber?: number;
  title: string;
  description: string;
  trekkingHours: string | null;
  maxAltitude: number | string | null;
  meals: string | null;
  accommodation: string | null;
};

type TripFormProps = {
  trip?: TripFull | null;
  destinations?: DestinationWithRegions[];
  categories?: Category[];
};

export default function TripForm({ trip = null, destinations = [], categories = [] }: TripFormProps) {
  const router = useRouter();
  const isNew = !trip;
  const [form, setForm] = useState<FormState>(() => ({
    ...EMPTY,
    ...(trip
      ? {
          title: trip.title,
          subtitle: trip.subtitle || "",
          overview: trip.overview || "",
          destinationId: trip.destinationId,
          regionId: trip.regionId || "",
          durationDays: trip.durationDays,
          difficulty: trip.difficulty,
          maxAltitude: trip.maxAltitude,
          accommodation: trip.accommodation || "",
          meals: trip.meals || "",
          bestSeason: trip.bestSeason || "",
          groupSize: trip.groupSize || "",
          priceUsd: trip.priceUsd,
          featured: trip.featured,
          status: trip.status,
          essentialInfo: trip.essentialInfo || "",
          seoTitle: trip.seoTitle || "",
          seoDescription: trip.seoDescription || "",
        }
      : {}),
  }));
  const [images, setImages] = useState<TripImageState[]>(() => (trip?.images || []).map((i) => ({ url: i.url, alt: i.alt || "", isCover: i.isCover })));
  const [itinerary, setItinerary] = useState<ItineraryDayState[]>(() => (trip?.itinerary || []).map((d) => ({ ...d })));
  const [categoryIds, setCategoryIds] = useState<string[]>(() => (trip?.categories || []).map((c) => c.categoryId));
  const [highlights, setHighlights] = useState<string>(() => (trip?.highlights || []).join("\n"));
  const [inclusions, setInclusions] = useState<string>(() => (trip?.inclusions || []).join("\n"));
  const [exclusions, setExclusions] = useState<string>(() => (trip?.exclusions || []).join("\n"));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const regions = useMemo(
    () => destinations.find((d) => d.id === form.destinationId)?.regions || [],
    [destinations, form.destinationId]
  );

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    // cast: computed-key spread widens the result to an index signature
    setForm((prev) => ({ ...prev, [key]: value }) as FormState);

  function addImage() {
    setImages((prev) => [...prev, { url: "", alt: "", isCover: prev.length === 0 }]);
  }
  function updateImage(i: number, patch: Partial<TripImageState>) {
    setImages((prev) => prev.map((img, idx) => (idx === i ? { ...img, ...patch } : img)));
  }
  function removeImage(i: number) {
    setImages((prev) => {
      const next = prev.filter((_, idx) => idx !== i);
      if (next.length && !next.some((img) => img.isCover)) next[0].isCover = true;
      return next;
    });
  }

  function addDay() {
    setItinerary((prev) => [
      ...prev,
      { title: "", description: "", trekkingHours: "", maxAltitude: "", meals: "", accommodation: "" },
    ]);
  }
  function updateDay(i: number, patch: Partial<ItineraryDayState>) {
    setItinerary((prev) => prev.map((d, idx) => (idx === i ? { ...d, ...patch } : d)));
  }
  function removeDay(i: number) {
    setItinerary((prev) => prev.filter((_, idx) => idx !== i));
  }
  function moveDay(i: number, dir: number) {
    setItinerary((prev) => {
      const next = [...prev];
      const target = i + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[i], next[target]] = [next[target], next[i]];
      return next;
    });
  }

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const payload = {
        ...form,
        durationDays: Number(form.durationDays),
        maxAltitude: Number(form.maxAltitude),
        priceUsd: Number(form.priceUsd),
        regionId: form.regionId || null,
        highlights: highlights.split("\n").map((s) => s.trim()).filter(Boolean),
        inclusions: inclusions.split("\n").map((s) => s.trim()).filter(Boolean),
        exclusions: exclusions.split("\n").map((s) => s.trim()).filter(Boolean),
        images: images.filter((i) => i.url),
        itinerary: itinerary.map((d, i) => ({
          ...d,
          dayNumber: i + 1,
          maxAltitude: d.maxAltitude === "" ? null : Number(d.maxAltitude),
        })),
        categoryIds,
      };
      const url = isNew ? "/api/admin/trips" : `/api/admin/trips/${trip.id}`;
      const res = await fetch(url, {
        method: isNew ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save trip.");
      if (isNew) {
        router.push(`/admin/trips/${data.trip.id}`);
      } else {
        setMessage("Trip saved.");
        router.refresh();
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl text-forest-950">{isNew ? "Add trip" : `Edit: ${trip.title}`}</h1>
        <div className="flex items-center gap-2">
          {!isNew && (
            <a href={`/trips/${trip.slug}`} target="_blank" rel="noreferrer" className="btn-outline text-xs">
              <Eye size={14} /> View
            </a>
          )}
          <button type="submit" disabled={saving} className="btn-primary text-xs">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            {saving ? "Saving…" : "Save trip"}
          </button>
        </div>
      </div>

      {error && <p className="rounded-md border border-ember-600/30 bg-ember-50 p-3 text-sm text-ember-700">{error}</p>}
      {message && <p className="rounded-md border border-forest-600/30 bg-forest-50 p-3 text-sm text-forest-800">{message}</p>}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-forest-900/10 bg-white p-5">
            <h2 className="mb-4 font-display text-lg text-forest-950">Basic information</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="field-label">Trip title *</label>
                <input className="field-input" value={form.title} onChange={(e) => set("title", e.target.value)} required />
              </div>
              <div className="sm:col-span-2">
                <label className="field-label">Subtitle</label>
                <input className="field-input" value={form.subtitle} onChange={(e) => set("subtitle", e.target.value)} />
              </div>
              <div>
                <label className="field-label">Destination *</label>
                <select className="field-input" value={form.destinationId} onChange={(e) => { set("destinationId", e.target.value); set("regionId", ""); }} required>
                  <option value="">Select destination</option>
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">Region</label>
                <select className="field-input" value={form.regionId} onChange={(e) => set("regionId", e.target.value)}>
                  <option value="">None</option>
                  {regions.map((r) => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">Duration (days) *</label>
                <input type="number" min="1" className="field-input" value={form.durationDays} onChange={(e) => set("durationDays", e.target.value)} required />
              </div>
              <div>
                <label className="field-label">Difficulty</label>
                <select className="field-input" value={form.difficulty} onChange={(e) => set("difficulty", e.target.value)}>
                  {["EASY", "MODERATE", "CHALLENGING", "STRENUOUS"].map((d) => (
                    <option key={d} value={d}>{d.charAt(0) + d.slice(1).toLowerCase()}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">Maximum altitude (m) *</label>
                <input type="number" min="0" className="field-input" value={form.maxAltitude} onChange={(e) => set("maxAltitude", e.target.value)} required />
              </div>
              <div>
                <label className="field-label">Starting price (USD) *</label>
                <input type="number" min="0" className="field-input" value={form.priceUsd} onChange={(e) => set("priceUsd", e.target.value)} required />
              </div>
              <div>
                <label className="field-label">Accommodation</label>
                <input className="field-input" value={form.accommodation} onChange={(e) => set("accommodation", e.target.value)} />
              </div>
              <div>
                <label className="field-label">Meals</label>
                <input className="field-input" value={form.meals} onChange={(e) => set("meals", e.target.value)} />
              </div>
              <div>
                <label className="field-label">Best season</label>
                <input className="field-input" value={form.bestSeason} onChange={(e) => set("bestSeason", e.target.value)} />
              </div>
              <div>
                <label className="field-label">Group size</label>
                <input className="field-input" value={form.groupSize} onChange={(e) => set("groupSize", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="field-label">Categories</label>
                <div className="flex flex-wrap gap-3 rounded-md border border-forest-900/15 p-3">
                  {categories.map((c) => (
                    <label key={c.id} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-forest-900/30 text-forest-700 focus:ring-forest-700"
                        checked={categoryIds.includes(c.id)}
                        onChange={(e) =>
                          setCategoryIds((prev) => (e.target.checked ? [...prev, c.id] : prev.filter((id) => id !== c.id)))
                        }
                      />
                      {c.name}
                    </label>
                  ))}
                </div>
                <p className="mt-1 text-xs text-mountain-900/50">The first selected category is shown as the primary activity.</p>
              </div>
              <div className="sm:col-span-2">
                <label className="field-label">Overview</label>
                <textarea rows={5} className="field-input" value={form.overview} onChange={(e) => set("overview", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className="field-label">Essential information</label>
                <textarea rows={4} className="field-input" value={form.essentialInfo} onChange={(e) => set("essentialInfo", e.target.value)} />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-forest-900/10 bg-white p-5">
            <h2 className="mb-4 font-display text-lg text-forest-950">Images</h2>
            <div className="space-y-4">
              {images.map((img, i) => (
                <div key={i} className="rounded-lg border border-forest-900/10 p-4">
                  <ImageUploader value={img.url} onChange={(url) => updateImage(i, { url })} label="Trip image" />
                  <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
                    <div>
                      <label className="field-label">Alt text</label>
                      <input className="field-input" value={img.alt} onChange={(e) => updateImage(i, { alt: e.target.value })} placeholder="Describe the image for accessibility and SEO" />
                    </div>
                    <div className="flex items-end gap-4 pb-1">
                      <label className="flex items-center gap-2 text-xs font-medium text-forest-900">
                        <input type="radio" name="cover" checked={img.isCover} onChange={() => setImages((prev) => prev.map((x, idx) => ({ ...x, isCover: idx === i })))} />
                        Cover
                      </label>
                      <button type="button" onClick={() => removeImage(i)} className="text-ember-600 hover:text-ember-700" aria-label="Remove image">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" onClick={addImage} className="btn-outline text-xs">
                <Plus size={14} /> Add image
              </button>
            </div>
          </section>

          <section className="rounded-xl border border-forest-900/10 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg text-forest-950">Day-by-day itinerary</h2>
              <button type="button" onClick={addDay} className="btn-outline text-xs">
                <Plus size={14} /> Add day
              </button>
            </div>
            <div className="space-y-3">
              {itinerary.map((day, i) => (
                <div key={i} className="rounded-lg border border-forest-900/10 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full bg-forest-800 px-2.5 py-0.5 text-xs font-semibold text-cream-50">Day {i + 1}</span>
                    <div className="flex gap-1">
                      <button type="button" onClick={() => moveDay(i, -1)} className="rounded p-1 text-mountain-900/50 hover:bg-forest-50" aria-label="Move up">
                        <ChevronUp size={14} />
                      </button>
                      <button type="button" onClick={() => moveDay(i, 1)} className="rounded p-1 text-mountain-900/50 hover:bg-forest-50" aria-label="Move down">
                        <ChevronDown size={14} />
                      </button>
                      <button type="button" onClick={() => removeDay(i)} className="rounded p-1 text-ember-600 hover:bg-ember-50" aria-label="Remove day">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <input className="field-input" placeholder="Day title" value={day.title} onChange={(e) => updateDay(i, { title: e.target.value })} />
                    </div>
                    <div className="sm:col-span-2">
                      <textarea rows={2} className="field-input" placeholder="Description" value={day.description} onChange={(e) => updateDay(i, { description: e.target.value })} />
                    </div>
                    <input className="field-input" placeholder="Walking hours (e.g. 6–7 hrs)" value={day.trekkingHours || ""} onChange={(e) => updateDay(i, { trekkingHours: e.target.value })} />
                    <input type="number" className="field-input" placeholder="Max altitude (m)" value={day.maxAltitude || ""} onChange={(e) => updateDay(i, { maxAltitude: e.target.value })} />
                    <input className="field-input" placeholder="Meals (e.g. B, L, D)" value={day.meals || ""} onChange={(e) => updateDay(i, { meals: e.target.value })} />
                    <input className="field-input" placeholder="Accommodation" value={day.accommodation || ""} onChange={(e) => updateDay(i, { accommodation: e.target.value })} />
                  </div>
                </div>
              ))}
              {itinerary.length === 0 && <p className="text-sm text-mountain-900/50">No itinerary days yet.</p>}
            </div>
          </section>

          <section className="rounded-xl border border-forest-900/10 bg-white p-5">
            <h2 className="mb-4 font-display text-lg text-forest-950">Highlights, inclusions & exclusions</h2>
            <div className="grid gap-4">
              <div>
                <label className="field-label">Highlights <span className="text-xs font-normal text-mountain-900/50">(one per line)</span></label>
                <textarea rows={4} className="field-input" value={highlights} onChange={(e) => setHighlights(e.target.value)} />
              </div>
              <div>
                <label className="field-label">Cost inclusions <span className="text-xs font-normal text-mountain-900/50">(one per line)</span></label>
                <textarea rows={5} className="field-input" value={inclusions} onChange={(e) => setInclusions(e.target.value)} />
              </div>
              <div>
                <label className="field-label">Cost exclusions <span className="text-xs font-normal text-mountain-900/50">(one per line)</span></label>
                <textarea rows={5} className="field-input" value={exclusions} onChange={(e) => setExclusions(e.target.value)} />
              </div>
            </div>
          </section>
        </div>

        {/* Publishing panel */}
        <div className="space-y-6">
          <section className="rounded-xl border border-forest-900/10 bg-white p-5">
            <h2 className="mb-4 font-display text-lg text-forest-950">Publishing</h2>
            <div>
              <label className="field-label">Status</label>
              <select className="field-input" value={form.status} onChange={(e) => set("status", e.target.value)}>
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
            <label className="mt-4 flex items-center gap-2 text-sm font-medium text-forest-950">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-forest-900/30 text-forest-700 focus:ring-forest-700"
                checked={form.featured}
                onChange={(e) => set("featured", e.target.checked)}
              />
              Feature on the homepage
            </label>
            {form.status === "ARCHIVED" && (
              <p className="mt-3 rounded-md bg-cream-100 p-3 text-xs text-mountain-900/70">
                Archived trips stay in the database but are hidden from the public website.
              </p>
            )}
          </section>

          <section className="rounded-xl border border-forest-900/10 bg-white p-5">
            <h2 className="mb-4 font-display text-lg text-forest-950">SEO</h2>
            <div>
              <label className="field-label">SEO title</label>
              <input className="field-input" value={form.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} placeholder="Defaults to the trip title" />
            </div>
            <div className="mt-3">
              <label className="field-label">Meta description</label>
              <textarea rows={3} className="field-input" value={form.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} placeholder="Defaults to the subtitle" />
            </div>
          </section>
        </div>
      </div>
    </form>
  );
}
