import Link from "next/link";
import Image from "next/image";
import { Open_Sans } from "next/font/google";

const welcomeFont = Open_Sans({ subsets: ["latin"], display: "swap" });

const TOUR_OPTIONS = [
  { label: "Multi Country Tours", image: "/images/welcome/multi-country.jpg" },
  { label: "Adventure Day Tours", image: "/images/welcome/day-tour.jpg" },
  { label: "Family Tour", image: "/images/welcome/family.jpg" },
  { label: "Village Homestay", image: "/images/welcome/homestay.jpg" },
  { label: "Volunteering Tours", image: "/images/welcome/volunteer.jpg" },
  { label: "Educational Tours", image: "/images/welcome/educational.jpg" },
  { label: "Extreme Adventure", image: "/images/welcome/adventure.jpg" },
  { label: "Private Day Tours", image: "/images/welcome/private.jpg" },
];

const TRAVEL_BENEFITS = [
  "Well designed flexible itinerary & dates",
  "A huge variety of travel styles and activities",
  "No hidden local payments",
  "24/7 customer support",
];

export default function WelcomeSection() {
  return (
    <section className={`${welcomeFont.className} bg-white py-16 sm:py-20`}>
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lift lg:aspect-[4/5]">
            <Image
              src="/images/welcome/welcome.jpg"
              alt="Himalayan Sanctuary trekkers gathered at a snowy mountain pass"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />
          </div>

          <div className="lg:pt-0">
            <h2 className="text-3xl font-bold leading-tight text-sky-600 sm:text-4xl">
              Welcome to Himalayan Sanctuary Adventure
            </h2>
            <div className="mt-4 h-1 w-20 rounded-full bg-sky-500" />

            <div className="mt-6 space-y-5 text-base leading-8 text-gray-800 sm:text-[17px]">
              <p>
                Himalayan Sanctuary Adventure (HSA) is a privately owned Travel and Trekking Management
                Company founded in 2015, serving both the corporate and leisure traveller. Our head office is located in
                Kathmandu, and we strive to offer excellent travel and trekking experiences year-round, at a reasonable
                cost.
              </p>
              <p>
                We offer everyone the opportunity to discover and appreciate the beauty and challenge of our breathtaking
                Himalayan mountains. From classic trekking programs to wild and exciting journeys in the remote and
                untamed regions within and beyond Nepal, we welcome visitors from all over the world to share our home,
                traditions and hospitality.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-forest-900/10 bg-cream-50 p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-forest-950">What would you like to do?</h3>
            <p className="mt-3 inline-block rounded bg-sky-100 px-3 py-1.5 text-sm font-semibold text-sky-900">
              Naturally Nepal - Once is not enough
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {TOUR_OPTIONS.map(({ label, image }) => (
                <Link
                  key={label}
                  href="/trips"
                  className="flex items-center gap-3 text-[17px] font-semibold text-gray-900 transition-colors hover:text-sky-700"
                >
                  <Image src={image} alt="" width={32} height={32} className="h-8 w-8 shrink-0 object-contain" />
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-forest-900/10 bg-cream-50 p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <Image
                src="/images/welcome/travel.jpg"
                alt=""
                width={80}
                height={80}
                className="h-[72px] w-[72px] shrink-0 object-contain"
              />
              <div>
                <h3 className="text-2xl font-bold text-forest-950">Why Travel with Us?</h3>
                <p className="mt-1 text-sm text-mountain-900/60">Experience the excitement! You dream and We fulfill</p>
              </div>
            </div>

            <ul className="mt-6 space-y-4">
              {TRAVEL_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-[17px] font-semibold leading-7 text-gray-900">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="mt-1.5 h-4 w-4 shrink-0 text-sky-600"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-base leading-8 text-gray-800 sm:text-[17px]">
              Himalayan Sanctuary Adventure offers well designed trips, quality equipment, professional staffs. We are
              committed to protect the environment that we work in as responsible tourism leaders.
            </p>
            <Link href="/about" className="mt-3 inline-flex items-center text-sm font-semibold text-ember-600">
              Read More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}