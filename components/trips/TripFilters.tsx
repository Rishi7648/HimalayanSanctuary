"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { Filter, X } from "lucide-react";
import type { TripFilters } from "@/types";

/** Filter option shape returned by getTripOptions() in lib/queries.ts. */
type FilterOption = { slug: string; name: string };

/** The shared TripFilters shape plus the `duration` range key used by this UI. */
type TripFilterPatch = TripFilters & { duration?: string };

type TripFiltersProps = {
  destinations?: FilterOption[];
  activities?: FilterOption[];
  initial?: TripFilters;
};

const DURATIONS = [
  { value: "", label: "Any duration" },
  { value: "1-7", label: "Up to 7 days" },
  { value: "8-12", label: "8 – 12 days" },
  { value: "13-18", label: "13 – 18 days" },
  { value: "19", label: "19+ days" },
];

const DIFFICULTIES = [
  { value: "", label: "Any difficulty" },
  { value: "EASY", label: "Easy" },
  { value: "MODERATE", label: "Moderate" },
  { value: "CHALLENGING", label: "Challenging" },
  { value: "STRENUOUS", label: "Strenuous" },
];

export default function TripFilters({ destinations = [], activities = [], initial = {} }: TripFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [keyword, setKeyword] = useState(initial.q || "");

  const update = useCallback(
    (patch: TripFilterPatch) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(patch).forEach(([key, value]) => {
        if (value) params.set(key, value);
        else params.delete(key);
      });
      params.delete("page");
      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [searchParams, pathname, router]
  );

  const active = {
    destination: searchParams.get("destination") || "",
    activity: searchParams.get("activity") || "",
    duration: searchParams.get("duration") || "",
    difficulty: searchParams.get("difficulty") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    sort: searchParams.get("sort") || "",
    q: searchParams.get("q") || "",
  };

  const hasFilters = Object.values(active).some((v) => v && v !== active.sort);

  return (
    <div className="rounded-xl border border-forest-900/10 bg-white p-4 shadow-card sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-forest-950">
          <Filter size={15} /> Find your trip
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={() => router.push(pathname, { scroll: false })}
            className="inline-flex items-center gap-1 text-xs font-medium text-ember-600 hover:text-ember-700"
          >
            <X size={13} /> Clear all
          </button>
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <input
          type="search"
          aria-label="Search trips"
          className="field-input lg:col-span-2"
          placeholder="Search trips, regions, peaks…"
          defaultValue={active.q}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              update({ q: keyword.trim() });
            }
          }}
        />
        <select
          aria-label="Destination"
          className="field-input"
          value={active.destination}
          onChange={(e) => update({ destination: e.target.value })}
        >
          <option value="">All destinations</option>
          {destinations.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.name}
            </option>
          ))}
        </select>
        <select
          aria-label="Activity"
          className="field-input"
          value={active.activity}
          onChange={(e) => update({ activity: e.target.value })}
        >
          <option value="">All activities</option>
          {activities.map((a) => (
            <option key={a.slug} value={a.slug}>
              {a.name}
            </option>
          ))}
        </select>
        <select
          aria-label="Duration"
          className="field-input"
          value={active.duration}
          onChange={(e) => update({ duration: e.target.value })}
        >
          {DURATIONS.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
        <select
          aria-label="Difficulty"
          className="field-input"
          value={active.difficulty}
          onChange={(e) => update({ difficulty: e.target.value })}
        >
          {DIFFICULTIES.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <label htmlFor="maxPrice" className="text-mountain-900/70">
            Max price
          </label>
          <select
            id="maxPrice"
            aria-label="Maximum price"
            className="field-input !w-auto py-1.5"
            value={active.maxPrice}
            onChange={(e) => update({ maxPrice: e.target.value })}
          >
            <option value="">Any price</option>
            <option value="1000">Under $1,000</option>
            <option value="1500">Under $1,500</option>
            <option value="2500">Under $2,500</option>
            <option value="3500">Under $3,500</option>
          </select>
          <label htmlFor="sort" className="text-mountain-900/70">
            Sort
          </label>
          <select
            id="sort"
            className="field-input !w-auto py-1.5"
            value={active.sort}
            onChange={(e) => update({ sort: e.target.value })}
          >
            <option value="">Recommended</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="duration-asc">Duration: shortest</option>
            <option value="duration-desc">Duration: longest</option>
          </select>
        </div>
        <button type="button" onClick={() => update({ q: keyword.trim() })} className="btn-primary px-5 py-2 text-xs sm:w-auto">
          Apply Search
        </button>
      </div>
    </div>
  );
}
