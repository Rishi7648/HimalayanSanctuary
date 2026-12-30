import Link from "next/link";
import { getReviews } from "@/lib/queries";
import ClientReviewCard from "@/components/cards/ClientReviewCard";
import ReviewCard from "@/components/cards/ReviewCard";
import { CLIENT_REVIEWS } from "@/lib/client-reviews";
import Reveal from "@/components/ui/Reveal";

export default async function ClientReviews() {
  const reviews = await getReviews();
  const databaseReviews = reviews.slice(0, 3);

  return (
    <section className="bg-cream-100 pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24">
      <div className="container-site">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold text-sky-700 sm:text-4xl lg:text-[44px]">
              What Our Clients Say
            </h2>
          </div>
          <Link
            href="/reviews"
            className="btn text-sm border border-forest-800/30 bg-transparent text-forest-900 hover:border-transparent hover:bg-gradient-to-r hover:from-sky-700 hover:to-teal-700 hover:text-white hover:shadow-lg hover:shadow-sky-900/20"
          >
            Read all reviews
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CLIENT_REVIEWS.map((review, index) => (
            <Reveal key={review.id} delay={index * 80}>
              <ClientReviewCard review={review} />
            </Reveal>
          ))}
          {databaseReviews.map((review, index) => (
            <Reveal key={review.id} delay={index * 80}>
              <ReviewCard review={review} />
            </Reveal>
          ))}
        </div>
        {reviews.some((review) => !review.isVerified) && (
          <p className="mt-6 text-xs italic text-mountain-900/50">
            Development preview: additional sample reviews are not verified customer reviews.
          </p>
        )}
      </div>
    </section>
  );
}