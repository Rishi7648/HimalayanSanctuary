"use client";

import Link from "next/link";
import Image from "next/image";
import { Inter } from "next/font/google";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import type { NavData, SiteSettings } from "@/types";

const navFont = Inter({ subsets: ["latin"], display: "swap" });

const REGISTRATION_NO = "140989/2072/073";
const PREVIEW_NOT_FOUND_HREF = "/page-not-available";
const WHATSAPP_URL = "https://wa.me/9779843138264";
const WHATSAPP_LABEL = "+977 9843138264";
const CERTIFICATE_IMAGE = "/images/navbar/certificate-of-excellence.jpg";
const CERTIFICATE_URL =
  "https://www.tripadvisor.com/Attraction_Review-g293890-d11825080-Reviews-Himalayan_Sanctuary_Adventure-Kathmandu_Kathmandu_Valley_Bagmati_Zone_Central_Re.html";

const COUNTRIES = [
  { label: "Nepal", slug: "nepal" },
  { label: "Bhutan", slug: "bhutan" },
  { label: "Tibet", slug: "tibet" },
];

type MenuLink = { label: string; href: string };
type NavItem = { label: string; href?: string; links?: MenuLink[] };

type NavbarProps = {
  nav: NavData;
  settings: SiteSettings;
};

export default function Navbar({ nav, settings }: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const pathname = usePathname();
  // Only the home page has a dark hero behind the header
  const isHome = pathname === "/";
  const transparent = isHome && atTop;
  const linkColor = transparent ? "text-white hover:text-white/75" : "text-gray-700 hover:text-forest-700";

  const closeMenus = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const countryLinks = (slug: string, label: string): MenuLink[] => {
    const destination = nav.destinations.find((d) => d.slug === slug);
    return [
      { label: `All of ${label}`, href: `/destinations/${slug}` },
      ...(destination?.regions.map((r) => ({ label: r.name, href: `/trips?region=${r.slug}` })) ?? []),
      // Activity pages stay reachable from the Nepal menu
      ...(slug === "nepal"
        ? [
            { label: "Trekking & Hiking", href: "/trips?activity=trekking-hiking" },
            { label: "Climbing & Expeditions", href: "/trips?activity=climbing-expeditions" },
            { label: "Tours & Activities", href: "/trips?activity=cultural-tours" },
          ]
        : []),
    ];
  };

  const navItems: NavItem[] = [
    { label: "Home", href: "/" },
    {
      label: "About Us",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Reviews", href: "/reviews" },
        { label: "Contact", href: "/contact" },
      ],
    },
    ...COUNTRIES.map((c) => ({ label: c.label, links: countryLinks(c.slug, c.label) })),
    { label: "Travel Blog", href: "/blog" },
  ];

  // Scrolling down squeezes the header, scrolling up brings it back
  useEffect(() => {
    let lastY = window.scrollY;
    let compact = false;
    let lockedUntil = 0;

    const onScroll = () => {
      const y = window.scrollY;
      setAtTop(y <= 20);

      // Ignore the scroll shift caused by the header changing height
      if (y > 20 && Date.now() < lockedUntil) {
        lastY = y;
        return;
      }

      let next: boolean;
      if (y <= 20) next = false;
      else if (y > 120 && y - lastY > 8) next = true;
      else if (lastY - y > 8) next = false;
      else return;

      lastY = y;
      if (next !== compact) {
        compact = next;
        lockedUntil = Date.now() + 350;
        setScrolled(next);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    closeMenus();
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenus();
    const onPointer = (e: PointerEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest("[data-nav-menu]")) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className={`${navFont.className} ${isHome ? "fixed inset-x-0" : "sticky"} top-0 z-50 antialiased`}>
      <div
        className={`border-b transition-colors duration-300 ${
          transparent
            ? "border-transparent bg-gradient-to-b from-black/50 to-transparent"
            : `bg-white ${scrolled ? "border-gray-200 shadow-sm" : "border-transparent"}`
        }`}
      >
        <div
          className={`container-site flex items-center justify-between gap-6 transition-[height] duration-300 ${
            scrolled ? "h-16 xl:h-[84px] xl:justify-start xl:gap-10" : "h-16 xl:h-[92px]"
          }`}
        >
          <Link href="/" className="shrink-0" aria-label="Himalayan Sanctuary Adventure, home">
            <Image
              src={transparent ? "/images/navbar/whitelogo.jpg" : "/images/navbar/logo.jpg"}
              alt="Himalayan Sanctuary Adventure"
              width={270}
              height={90}
              priority
              className={`w-auto max-w-none object-contain transition-[height] duration-300 ${scrolled ? "h-11 xl:h-16" : "h-12 xl:h-[72px]"}`}
            />
          </Link>

          {/* Desktop nav */}
          <nav
            className={`hidden items-center gap-7 2xl:flex ${scrolled ? "self-center" : "self-end pb-3"}`}
            aria-label="Main navigation"
          >
            {navItems.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  href={PREVIEW_NOT_FOUND_HREF}
                  className={`whitespace-nowrap py-2 text-[18px] font-semibold ${linkColor}`}
                >
                  {item.label}
                </Link>
              ) : (
                <div
                  key={item.label}
                  data-nav-menu
                  className="relative"
                >
                  <button
                    type="button"
                    className={`inline-flex items-center gap-1 whitespace-nowrap py-2 text-[18px] font-semibold ${linkColor}`}
                    aria-expanded={openMenu === item.label}
                    aria-controls={`nav-menu-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => setOpenMenu((current) => (current === item.label ? null : item.label))}
                  >
                    {item.label}
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${openMenu === item.label ? "rotate-180" : ""}`}
                    />
                  </button>

                  {openMenu === item.label && (
                    <ul
                      id={`nav-menu-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                      className="nav-dropdown-enter absolute left-0 top-full z-50 mt-2 max-h-[70vh] w-64 overflow-y-auto rounded-xl border border-gray-100 bg-white p-2 shadow-xl shadow-gray-900/15"
                    >
                      {item.links?.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={PREVIEW_NOT_FOUND_HREF}
                            onClick={closeMenus}
                            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-sky-50 hover:text-sky-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            )}
          </nav>

          {/* Full header: registration and certificate. Squeezed header: WhatsApp */}
          {scrolled ? (
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp ${WHATSAPP_LABEL}`}
              className="ml-auto inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-gray-700 hover:text-green-700"
            >
              <Image src="/images/navbar/whatsapp.jpg" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
              <span className="hidden sm:inline">{WHATSAPP_LABEL}</span>
            </a>
          ) : (
            <div
              className={`ml-auto hidden shrink-0 flex-col items-end gap-1 sm:flex xl:ml-0 xl:self-center ${
                transparent ? "text-white" : "text-gray-700"
              }`}
            >
              <span className="hidden text-sm xl:block">{REGISTRATION_NO}</span>
              <a
                href={CERTIFICATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm hover:text-forest-700"
              >
                <Image
                  src={CERTIFICATE_IMAGE}
                  alt="Certificate of Excellence"
                  width={200}
                  height={40}
                  className="h-8 w-auto rounded"
                />
              </a>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`grid h-10 w-10 place-items-center rounded-md border 2xl:hidden ${
              transparent ? "border-white/60 text-white" : "border-gray-300 text-gray-700"
            }`}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] 2xl:hidden">
          <div className="absolute inset-0 bg-forest-950/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-white p-6 shadow-lift">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-lg font-semibold text-forest-950">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-md border border-gray-300"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
              {navItems.map((item) =>
                item.href ? (
                  <Link
                    key={item.label}
                    href={PREVIEW_NOT_FOUND_HREF}
                    onClick={closeMenus}
                    className="text-[18px] font-semibold text-gray-700"
                  >
                    {item.label}
                  </Link>
                ) : (
                    <details key={item.label} className="group rounded-xl border border-gray-200 bg-gray-50">
                      <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-4 py-3 text-[18px] font-semibold text-gray-700 marker:content-none">
                        {item.label}
                        <ChevronDown size={18} className="transition-transform duration-200 group-open:rotate-180" />
                      </summary>
                      <div className="nav-dropdown-enter flex flex-col gap-1 px-3 pb-3">
                      {item.links?.map((link) => (
                          <Link
                            key={link.href}
                            href={PREVIEW_NOT_FOUND_HREF}
                            onClick={closeMenus}
                            className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-white hover:text-sky-800"
                          >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </details>
                )
              )}
            </nav>
            <div className="mt-auto space-y-1 pt-8 text-xs text-gray-600">
              <p>{settings.phone}</p>
              <p>{settings.email}</p>
              <p>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  WhatsApp: {WHATSAPP_LABEL}
                </a>
              </p>
              <p>Reg. no. {REGISTRATION_NO}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}