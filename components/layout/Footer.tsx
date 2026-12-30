import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";

const footerFont = Inter({ subsets: ["latin"], display: "swap" });

const contacts: { label: string; icon: LucideIcon; items: { text: string; href?: string }[] }[] = [
  { label: "Office", icon: MapPin, items: [{ text: "POBox 21467, Nayabazaar, Kathmandu" }] },
  { label: "Phone", icon: Phone, items: [{ text: "+977 14386219", href: "tel:+97714386219" }] },
  {
    label: "WhatsApp / Viber",
    icon: MessageCircle,
    items: [
      { text: "+977 9843138264", href: "https://wa.me/9779843138264" },
      { text: "+977 9862569043", href: "https://wa.me/9779862569043" },
    ],
  },
  {
    label: "Email",
    icon: Mail,
    items: [
      { text: "info@himalayasanctuary.com", href: "mailto:info@himalayasanctuary.com" },
      { text: "bishnu_2011@hotmail.com", href: "mailto:bishnu_2011@hotmail.com" },
    ],
  },
];

const quickLinks = [
  { label: "About Us", href: "/page-not-available" },
  { label: "Client’s Reviews", href: "/page-not-available" },
  { label: "Travel Blog", href: "/page-not-available" },
  { label: "Frequently Asked Questions", href: "/page-not-available" },
  { label: "Terms and Conditions", href: "/page-not-available" },
  { label: "Contact Us", href: "/page-not-available" },
];

const logoGroups = [
  {
    title: "We are associated with",
    boxWidth: "w-16",
    logos: [1, 2, 3, 4, 5].map((n) => ({
      src: `/images/footer/association${n}.jpg`,
      alt: "Association logo",
      width: 80,
      height: 80,
    })),
  },
  {
    title: "We are trusted by",
    boxWidth: "w-32",
    logos: [
      { src: "/images/footer/trusted1.jpg.jpg", alt: "Tripadvisor", width: 201, height: 75 },
      { src: "/images/footer/trusted2.jpg.jpg", alt: "TourRadar", width: 157, height: 38 },
      { src: "/images/footer/trusted3.jpg.jpg", alt: "Google customer reviews", width: 143, height: 38 },
    ],
  },
  {
    title: "We accept",
    boxWidth: "w-24",
    logos: [
      { src: "/images/footer/accept1.jpg.png", alt: "American Express", width: 738, height: 414 },
      { src: "/images/footer/accept2.jpg.png", alt: "Mastercard", width: 576, height: 347 },
    ],
  },
];

const headingClass = "text-base font-bold uppercase tracking-wider text-gray-900";
const linkClass =
  "rounded-sm transition-colors hover:text-sky-700 hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600";

export default function Footer() {
  return (
    <footer
      className={`${footerFont.className} bg-gradient-to-b from-sky-100 via-sky-50 to-teal-50 text-gray-700 antialiased`}
    >
      {/* Himalayan ridge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-14 w-full bg-cream-50 sm:h-24"
      >
        <path
          className="fill-sky-200"
          d="M0 120V80L140 45L230 70L390 15L500 65L610 40L760 5L900 70L1020 35L1150 75L1290 25L1440 70V120Z"
        />
        <path
          className="fill-sky-100"
          d="M0 120V100L170 70L300 95L450 55L590 100L720 65L860 105L1010 70L1180 105L1320 75L1440 95V120Z"
        />
      </svg>

      <div className="container-site -mt-3 grid gap-12 pt-0 pb-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20 lg:pt-0 lg:pb-16">
        <section>
          <h2 className={headingClass}>Contact Us</h2>
          <p className="mt-5 text-2xl font-bold tracking-tight text-gray-900">
            Himalayan Sanctuary Adventure P. Ltd.
          </p>
          <div className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {contacts.map(({ label, icon: Icon, items }) => (
              <div key={label} className="flex gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-sky-700 shadow-sm">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-600">{label}</h3>
                  <ul className="mt-1 space-y-1 text-[17px] leading-7 text-gray-900">
                    {items.map((item) => (
                      <li key={item.text} className="break-words [overflow-wrap:anywhere]">
                        {item.href ? (
                          <a href={item.href} className={linkClass}>
                            {item.text}
                          </a>
                        ) : (
                          item.text
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <nav aria-label="Quick links">
          <h2 className={headingClass}>Quick Links</h2>
          <ul className="mt-5 grid gap-x-8 gap-y-3.5 text-[17px] text-gray-900 sm:grid-cols-2 lg:grid-cols-1">
            {quickLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-sky-100 bg-white">
        <div className="container-site grid gap-8 py-9 text-center lg:grid-cols-[1.3fr_1.3fr_0.7fr]">
          {logoGroups.map((group) => (
            <section key={group.title}>
              <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-700">{group.title}</h2>
              <ul className="flex flex-wrap justify-center gap-3">
                {group.logos.map((logo) => (
                  <li
                    key={logo.src}
                    className={`grid h-16 place-items-center rounded-xl border border-gray-200 p-2 ${group.boxWidth}`}
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={logo.width}
                      height={logo.height}
                      unoptimized
                      className="h-full w-full object-contain"
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <div className="border-t border-sky-100">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-base text-gray-700 sm:flex-row">
          <p>© {new Date().getFullYear()} Himalayan Sanctuary Adventure. All rights reserved.</p>
          <Link href="/blog" className={linkClass}>
            Kathmandu Travel Guide
          </Link>
        </div>
      </div>
    </footer>
  );
}