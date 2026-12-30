"use client";

import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { ChevronLeft, ChevronRight, Star, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { ClientReview } from "@/lib/client-reviews";

const reviewFont = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

export default function ClientReviewCard({ review }: { review: ClientReview }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousBodyOverflowRef = useRef<string | null>(null);
  const name = review.reviewer || "Guest traveller";

  const openReview = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    previousBodyOverflowRef.current = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
  };

  const restorePageScroll = () => {
    if (previousBodyOverflowRef.current === null) return;
    document.body.style.overflow = previousBodyOverflowRef.current;
    previousBodyOverflowRef.current = null;
  };

  useEffect(() => restorePageScroll, []);

  const person = (
    <div className="flex min-w-0 flex-1 flex-col gap-4">
      <Image
        src={review.image}
        alt={review.imageAlt}
        width={800}
        height={600}
        className="aspect-[16/9] h-auto w-full rounded-2xl object-cover"
      />
      <div>
        <p className="text-lg font-semibold leading-snug text-sky-700">{name}</p>
        <p className="text-sm text-gray-600">{review.country}</p>
        {review.rating && (
          <div className="mt-1 flex gap-0.5" role="img" aria-label={`Rated ${review.rating} out of 5`}>
            {Array.from({ length: review.rating }, (_, i) => (
              <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <article
      className={`${reviewFont.className} flex h-full flex-col rounded-3xl border border-sky-200 bg-sky-50/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:bg-white hover:shadow-xl hover:shadow-sky-900/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
    >
      {person}

      <p className="mt-5 text-xs font-bold uppercase tracking-wide text-sky-900">{review.date}</p>
      <Link href={review.tripHref} className="mt-1 text-lg font-semibold text-sky-700 hover:underline">
        {review.tripName}
      </Link>

      {/* At most 4 lines, so every card stays short */}
      <p className="mb-4 mt-3 line-clamp-4 text-[15px] leading-7 text-gray-700">{review.summary}</p>

      <button
        type="button"
        onClick={openReview}
        className="mt-auto self-start rounded-full bg-green-100 px-5 py-2.5 text-sm font-semibold text-green-900 transition-colors hover:bg-green-200"
      >
        Read more
      </button>

      {/* Full review opens in a popup, so the card does not grow */}
      <dialog
        ref={dialogRef}
        onClose={restorePageScroll}
        onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
        aria-label={`Review: ${review.title}`}
        className="m-auto max-h-[85vh] w-[min(92vw,640px)] overflow-y-auto rounded-3xl p-0 text-left backdrop:bg-black/60"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            {person}
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-sky-200 text-sky-700 hover:bg-sky-50"
              aria-label="Close review"
            >
              <X size={20} />
            </button>
          </div>
          <h3 className="mt-5 text-xl font-semibold text-sky-700">{review.title}</h3>
          <div className="mt-4 space-y-4 text-base leading-8 text-gray-700">
            {review.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </dialog>
    </article>
  );
}

const ARROW_CLASS =
  "grid h-12 w-12 place-items-center rounded-full border border-sky-200 text-sky-700 transition-colors hover:bg-sky-50";

export function ClientReviewSlider({ reviews }: { reviews: ClientReview[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  // Moves by one card
  const slide = (direction: number) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    track.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <>
      <div className="flex justify-end gap-3">
        <button type="button" onClick={() => slide(-1)} className={ARROW_CLASS} aria-label="Previous review">
          <ChevronLeft size={22} />
        </button>
        <button type="button" onClick={() => slide(1)} className={ARROW_CLASS} aria-label="Next review">
          <ChevronRight size={22} />
        </button>
      </div>

      <div
        ref={trackRef}
        className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review) => (
          <div key={review.id} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
            <ClientReviewCard review={review} />
          </div>
        ))}
      </div>
    </>
  );
}