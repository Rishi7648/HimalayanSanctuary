"use client";

import { Check, X } from "lucide-react";
import { useState } from "react";
import type { TripDetails } from "@/lib/featured-trips";

type TabKey = "outline" | "itinerary" | "inclusion" | "essential" | "faq";

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: "outline", label: "Trip Outline" },
  { key: "itinerary", label: "Itinerary Details" },
  { key: "inclusion", label: "Inclusion" },
  { key: "essential", label: "Essential Info" },
  { key: "faq", label: "FAQ" },
];

export default function FeaturedTripNavbar({ details }: { details: TripDetails }) {
  const [activeTab, setActiveTab] = useState<TabKey>("outline");

  return (
    <div className="mt-12">
      <div
        role="tablist"
        aria-label="Trip details"
        className="sticky top-[var(--header-h)] z-20 flex overflow-x-auto border-b border-forest-900/10 bg-white"
      >
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            aria-controls={`trip-details-${tab.key}`}
            onClick={() => setActiveTab(tab.key)}
            className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
              activeTab === tab.key
                ? "border-forest-700 text-forest-800"
                : "border-transparent text-mountain-900/60 hover:text-forest-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id={`trip-details-${activeTab}`}
        role="tabpanel"
        className="mt-6"
      >
        {activeTab === "outline" && (
          <ol className="space-y-3">
            {details.outline.map((item, index) => (
              <li key={item} className="flex gap-3 rounded-lg border border-forest-900/10 bg-white p-4">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest-800 text-xs font-semibold text-white">
                  {index + 1}
                </span>
                <span className="text-sm font-medium leading-7 text-forest-950">{item}</span>
              </li>
            ))}
          </ol>
        )}

        {activeTab === "itinerary" && (
          <div className="space-y-5">
            {details.itinerary.map((day) => (
              <article key={day.day} className="rounded-xl border border-forest-900/10 bg-white p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-ember-600">{day.day}</p>
                <h3 className="mt-1 font-display text-xl text-forest-950">{day.title}</h3>
                <div className="article-body mt-4 space-y-3">
                  {day.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {day.notes && day.notes.length > 0 && (
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-forest-950">Key notes</p>
                    <ul className="mt-2 space-y-2 text-sm text-mountain-900/75">
                      {day.notes.map((note) => (
                        <li key={note} className="flex gap-2">
                          <Check size={15} className="mt-0.5 shrink-0 text-forest-700" />
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {day.meals && <p className="mt-4 text-sm font-semibold text-forest-700">{day.meals}</p>}
              </article>
            ))}
          </div>
        )}

        {activeTab === "inclusion" && (
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-forest-900/10 bg-white p-6">
              <h3 className="font-display text-xl text-forest-950">What Is Included</h3>
              <ul className="mt-4 space-y-3 text-sm text-mountain-900/80">
                {details.inclusions.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check size={16} className="mt-0.5 shrink-0 text-forest-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-forest-900/10 bg-white p-6">
              <h3 className="font-display text-xl text-forest-950">What Is Excluded</h3>
              <ul className="mt-4 space-y-3 text-sm text-mountain-900/80">
                {details.exclusions.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <X size={16} className="mt-0.5 shrink-0 text-ember-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "essential" && (
          <div className="space-y-6">
            {details.essentialInfo.map((block) => (
              <section key={block.heading} className="rounded-xl border border-forest-900/10 bg-white p-5 sm:p-6">
                <h3 className="font-display text-xl text-forest-950">{block.heading}</h3>
                {block.paragraphs && (
                  <div className="article-body mt-4 space-y-3">
                    {block.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                )}
                {block.bullets && (
                  <ul className="mt-4 space-y-2 text-sm text-mountain-900/80">
                    {block.bullets.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <Check size={15} className="mt-0.5 shrink-0 text-forest-700" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {block.numbered && (
                  <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-mountain-900/80">
                    {block.numbered.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                )}
              </section>
            ))}
          </div>
        )}

        {activeTab === "faq" && (
          <div className="divide-y divide-forest-900/10 rounded-xl border border-forest-900/10 bg-white">
            {details.faq.map((item) => (
              <details key={item.question} className="group px-5 py-4">
                <summary className="cursor-pointer list-none font-semibold text-forest-950">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-mountain-900/75">{item.answer}</p>
              </details>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
