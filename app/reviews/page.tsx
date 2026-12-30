import { Poppins } from "next/font/google";
import { getReviews, getSettings } from "@/lib/queries";
import ReviewCard from "@/components/cards/ReviewCard";
import { ClientReviewSlider } from "@/components/cards/ClientReviewCard";
import { CLIENT_REVIEWS } from "@/lib/client-reviews";

const reviewFont = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap" });

export const metadata = {
  title: "Traveller Reviews",
  description:
    "Read reviews from travellers who have trekked, climbed and toured Nepal, Tibet and Bhutan with Himalayan Sanctuary Adventure.",
  alternates: { canonical: "/reviews" },
};

export default async function ReviewsPage() {
  const [reviews, settings] = await Promise.all([getReviews(), getSettings()]);
  // Sample (unverified) records are not shown to visitors
  const verified = reviews.filter((r) => r.isVerified);

  return (
    <div className={reviewFont.className}>
      <section className="bg-white py-16">
        <div className="container-site">
          <div className="mx-auto mb-6 max-w-2xl text-center">
            <h1 className="text-3xl font-bold text-sky-700 sm:text-4xl">What Our Clients Say</h1>
            <p className="mt-4 text-base leading-8 text-gray-700 sm:text-lg">
              Real stories from travellers who trekked and toured with us in Nepal, Tibet and Bhutan.
            </p>
          </div>
          <ClientReviewSlider reviews={CLIENT_REVIEWS} />
        </div>
      </section>

      {verified.length > 0 && (
        <section className="bg-white pb-16">
          <div className="container-site grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
            {verified.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        </section>
      )}

      <section className="bg-sky-50 py-14">
        <div className="container-site text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Travelled with us?</h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-7 text-gray-700">
            We would love to hear about your journey. Your feedback may be published on this page.
          </p>
          <a
            href={`mailto:${settings.email}?subject=My%20trip%20review`}
            className="mt-6 inline-flex rounded-full bg-green-100 px-6 py-3 text-sm font-semibold text-green-900 transition-colors hover:bg-green-200"
          >
            Send your review
          </a>
        </div>
      </section>
    </div>
  );
}