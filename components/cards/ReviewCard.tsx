import { Star, Quote } from "lucide-react";
import type { Review } from "@prisma/client";

type ReviewCardProps = {
  review: Review;
};

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-xl border border-forest-900/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <div className="flex gap-0.5" aria-label={review.rating ? `Rated ${review.rating} out of 5` : "No rating"}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={15}
                className={i < (review.rating || 0) ? "text-ember-500" : "text-forest-900/15"}
                fill={i < (review.rating || 0) ? "currentColor" : "none"}
              />
            ))}
          </div>
          <span className="rounded-full bg-forest-50 px-2.5 py-1 text-[11px] font-medium text-forest-700">
            {review.source}
          </span>
        </div>
        <Quote size={22} className="mb-2 text-ember-500/60" />
        <blockquote className="text-sm leading-relaxed text-mountain-900/80">“{review.content}”</blockquote>
      </div>
      <figcaption className="mt-5 border-t border-forest-900/10 pt-4">
        <p className="text-sm font-semibold text-forest-950">{review.customerName}</p>
        <p className="text-xs text-mountain-900/60">
          {review.country}
          {review.tripName ? ` · ${review.tripName}` : ""}
          {review.reviewDate ? ` · ${new Date(review.reviewDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}` : ""}
        </p>
      </figcaption>
    </figure>
  );
}
