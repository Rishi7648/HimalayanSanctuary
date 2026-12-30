"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ItineraryDay } from "@prisma/client";

type ItineraryAccordionProps = {
  days?: ItineraryDay[];
};

export default function ItineraryAccordion({ days = [] }: ItineraryAccordionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-forest-900/10 rounded-xl border border-forest-900/10 bg-white">
      {days.map((day) => {
        const isOpen = open === day.dayNumber;
        return (
          <div key={day.id}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : day.dayNumber)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-forest-50/60 sm:px-6"
            >
              <span className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest-800 text-xs font-semibold text-cream-50">
                  {day.dayNumber}
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-ember-600">Day {day.dayNumber}</span>
                  <span className="block font-medium text-forest-950">{day.title}</span>
                </span>
              </span>
              <ChevronDown
                size={18}
                className={`mt-2 shrink-0 text-forest-900/50 transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pl-[4.5rem] pr-6 sm:px-6">
                <p className="text-sm leading-relaxed text-mountain-900/80">{day.description}</p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-mountain-900/60">
                  {day.trekkingHours && <span>Walking: {day.trekkingHours}</span>}
                  {day.maxAltitude && <span>Max altitude: {day.maxAltitude.toLocaleString()} m</span>}
                  {day.meals && <span>Meals: {day.meals}</span>}
                  {day.accommodation && <span>Stay: {day.accommodation}</span>}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
