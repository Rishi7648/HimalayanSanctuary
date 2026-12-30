import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { Open_Sans } from "next/font/google";
import {
  Users,
  ArrowRight,
  Search,
  Compass,
  Leaf,
  Route,
  Award,
  Wallet,
  Smile,
  Headset,
  MountainSnow,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  BadgeCheck,
  type LucideIcon,
  Youtube,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import HeroSlideshow from "@/components/ui/HeroSlideshow";
import WelcomeSection from "@/components/home/WelcomeSection";
import FeaturedTrips from "@/components/home/FeaturedTrips";
import ClientReviews from "@/components/home/ClientReviews";

export const revalidate = 300;

const FINDER_DESTINATIONS = [
  { value: "nepal", label: "Nepal" },
  { value: "tibet", label: "Tibet" },
  { value: "bhutan", label: "Bhutan" },
];

const FINDER_DURATIONS = [
  { value: "1-7", label: "1-7 Days" },
  { value: "7-15", label: "7-15 Days" },
  { value: "15-25", label: "15-25 Days" },
  { value: "25-40", label: "25-40 Days" },
  { value: "40", label: "40+ Days" },
];

const whyFont = Open_Sans({ subsets: ["latin"], display: "swap" });

function A({ children }: { children: ReactNode }) {
  return (
    <Link
      href="/page-not-available"
      className="font-semibold text-sky-700 underline underline-offset-4 hover:text-sky-900"
    >
      {children}
    </Link>
  );
}

const OFFERS: ReactNode[] = [
  <>
    <A>Himalayan Sanctuary Adventure</A> offers well-designed travel and tours,
    quality equipment and a professional team.
  </>,
  "We provide professional and friendly guides to make your trip as easy and enjoyable as we can.",
  "We are committed to protecting the environment that we work in and acting as responsible travel and tourism leaders for adventure activities.",
  "We provide well-designed and flexible itineraries.",
  "10+ years of adventure experience.",
  "We are strongly concerned about the value of your money and what you get from us, and are committed to excellent service.",
  "We assure you your trip will run as smoothly as possible, and you will have a very memorable and enjoyable time with us.",
  <>
    We are dedicated to providing <A>24-hour service</A> / <A>WhatsApp</A> support to guests travelling in Nepal with us.
  </>,
];

const DIFFERENCES: ReactNode[] = [
  "Local expertise of more than 15 years of experience.",
  "Personalized and tailor-made adventure.",
  "Responsible and sustainable tourism supporting local communities.",
  <>
    We consider safety first and take all the necessary precautions to assure you have the best and safest experience
    in <A>Nepal</A>.
  </>,
  "Our tours are all-inclusive and have no hidden local payments that blow your budget.",
];

const OFFER_ICONS = [Compass, Users, Leaf, Route, Award, Wallet, Smile, Headset];
const DIFFERENCE_ICONS = [MountainSnow, Sparkles, HeartHandshake, ShieldCheck, BadgeCheck];

function CheckList({ items, icons }: { items: ReactNode[]; icons: LucideIcon[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item, i) => {
        const Icon = icons[i];
        return (
          <li key={i} className="flex items-start gap-4 text-base leading-7 text-gray-800">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-sky-100 text-sky-700">
              <Icon size={20} aria-hidden="true" />
            </span>
            <span className="pt-1.5">{item}</span>
          </li>
        );
      })}
    </ul>
  );
}

function WhyTravel() {
  return (
    <section className={`${whyFont.className} bg-gray-50 pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24`}>
      <div className="container-site">
        <h2 className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">Why Travel with Us?</h2>
        <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-sky-600" />

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
          <div className="relative lg:sticky lg:top-24 lg:order-2">
            <div className="aspect-video overflow-hidden rounded-xl bg-black shadow-md">
              <video
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
                aria-label="Himalayan Sanctuary Adventure travel video"
                className="h-full w-full object-cover"
              >
                <source src="/images/why-travel-with-us/why-travel-with-us.mp4" type="video/mp4" />
              </video>
            </div>
            <a
              href="https://www.youtube.com/watch?v=_Zcmlqpnm-8&t=8s"
              target="_blank"
              rel="noopener noreferrer"
              className="group absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-bold text-gray-900 shadow-lg transition hover:scale-105 hover:bg-red-600 hover:text-white"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-red-600 text-white group-hover:bg-white group-hover:text-red-600">
                <Youtube size={18} aria-hidden="true" />
              </span>
              Watch on YouTube
            </a>
          </div>

          <div>
            <CheckList items={OFFERS} icons={OFFER_ICONS} />
            <h3 className="mt-10 text-2xl font-bold text-gray-900">What Makes HSA Different</h3>
            <CheckList items={DIFFERENCES} icons={DIFFERENCE_ICONS} />
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-gray-200 bg-white p-6 text-[18px] leading-8 text-gray-900 sm:p-8">
          <h3 className="mb-4 text-2xl font-bold leading-snug text-gray-900 sm:text-[28px]">
            A Highly-Rated and Recommended Agency
          </h3>
          <p>
            From 2018 to 2019, TripAdvisor awarded us <A>Certificates of Excellence</A> in
            recognition of our consistency. The experiences of our clients speak for us.
          </p>
          <p className="mt-4">
            Travelers who have traveled with us consistently give us great ratings on{" "}
            <A>Trustpilot</A>, <A>Facebook</A>, <A>TourRadar</A> and <A>Google Reviews</A>. With the highest
            care and safety in mind, our dependable and superior trekking services in Nepal have received over 500 good
            evaluations.
          </p>
          <p className="mt-4">
            These reviews are from real adventures and real experiences, and they build our reputation in the trekking
            community one successful expedition at a time. Many customers return with friends and family. Those who
            return home with incredible stories to tell build the network of referrals that we cherish the most.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden">
        <HeroSlideshow />
      </section>

      {/* Trip finder */}
      <section className="relative z-10 -mt-0 border-b border-forest-900/5 bg-cream-100 py-10">
        <div className="container-site">
          <div className="mx-auto max-w-5xl rounded-xl border border-forest-900/10 bg-white p-4 shadow-lift sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <Search size={18} className="text-forest-700" />
              <h2 className="font-display text-xl text-forest-950">Find your perfect trip</h2>
            </div>
            <form action="/trips" method="get" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label htmlFor="finder-destination" className="sr-only">
                  Destination
                </label>
                <select id="finder-destination" name="destination" className="field-input">
                  <option value="">Destination</option>
                  {FINDER_DESTINATIONS.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="finder-activity" className="sr-only">
                  Activity
                </label>
                <select id="finder-activity" className="field-input cursor-not-allowed" disabled>
                  <option>Activities</option>
                </select>
              </div>
              <div>
                <label htmlFor="finder-duration" className="sr-only">
                  Duration
                </label>
                <select id="finder-duration" name="duration" className="field-input">
                  <option value="">Trip Duration</option>
                  {FINDER_DURATIONS.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="btn w-full bg-gradient-to-r from-sky-700 to-teal-700 font-semibold text-white transition hover:from-sky-800 hover:to-teal-800"
                >
                  Search Trips
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <WelcomeSection />

      <div id="featured-trips">
        <FeaturedTrips />
      </div>

      <WhyTravel />

      <ClientReviews />

      {/* Final CTA */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <Image
          src="/images/everest-1.jpg"
          alt="The north face of Everest at sunset"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-forest-950/70" />
        <div className="container-site relative text-center">
          <Reveal>
            <h2 className="mx-auto max-w-2xl font-sans text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              Your Himalayan story starts with a conversation
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-sans text-lg leading-relaxed text-white/90">
              Tell us when you want to travel and what you would like to see. We will reply with a tailored itinerary
              within one working day.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact"
                className="btn bg-gradient-to-r from-sky-700 to-teal-700 text-white shadow-md shadow-sky-950/25 hover:from-sky-800 hover:to-teal-800 hover:shadow-lg"
              >
                Plan Your Trip <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}