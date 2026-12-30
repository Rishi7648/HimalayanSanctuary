import type { ComponentType } from "react";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { getSettings, getTripOptions } from "@/lib/queries";
import InquiryFormBase from "@/components/forms/InquiryForm";
import Breadcrumbs from "@/components/ui/Breadcrumbs";

// InquiryForm's props are untyped after the JS→TS migration (default `[]` infers as `never[]`);
// alias it with an explicit props type. JSX and runtime behavior unchanged.
const InquiryForm = InquiryFormBase as unknown as ComponentType<{
  trips: Array<{ slug: string; title: string; priceUsd: number }>;
  defaultTripSlug?: string;
  compact?: boolean;
}>;

export const metadata = {
  title: "Contact & Trip Inquiry",
  description:
    "Contact Himalayan Sanctuary Adventure to plan a trekking, climbing or cultural journey in Nepal, Tibet or Bhutan.",
  alternates: { canonical: "/contact" },
};
export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const [settings, options] = await Promise.all([getSettings(), getTripOptions()]);

  return (
    <>
      <section className="bg-forest-950 py-14 text-cream-50">
        <div className="container-site">
          <Breadcrumbs light items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <h1 className="mt-5 font-display text-4xl font-light sm:text-5xl">Plan your Himalayan journey</h1>
          <p className="mt-3 max-w-2xl text-cream-100/75">
            Tell us about the trip you have in mind. We reply to every inquiry within one working day.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <h2 className="heading-lg">Contact details</h2>
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest-50 text-forest-700">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-mountain-900/50">Office</p>
                  <p className="mt-1 text-sm text-forest-950">{settings.address}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest-50 text-forest-700">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-mountain-900/50">Phone</p>
                  <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm text-forest-950 hover:text-forest-700">
                    {settings.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest-50 text-forest-700">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-mountain-900/50">Email</p>
                  <a href={`mailto:${settings.email}`} className="mt-1 block text-sm text-forest-950 hover:text-forest-700">
                    {settings.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest-50 text-forest-700">
                  <Clock size={18} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-mountain-900/50">Hours</p>
                  <p className="mt-1 text-sm text-forest-950">Sunday–Friday, 9:00–18:00 NPT</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest-50 text-forest-700">
                  <MessageCircle size={18} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-mountain-900/50">WhatsApp</p>
                  <a
                    href={`https://wa.me/${(settings.whatsapp || "").replace(/[^0-9]/g, "")}?text=${encodeURIComponent(settings.whatsappMessage)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 block text-sm text-forest-950 hover:text-forest-700"
                  >
                    {settings.whatsapp}
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-10 overflow-hidden rounded-xl border border-forest-900/10">
              <iframe
                title="Himalayan Sanctuary Adventure office location, Thamel, Kathmandu"
                src="https://www.openstreetmap.org/export/embed.html?bbox=85.3000%2C27.7050%2C85.3200%2C27.7180&layer=mapnik&marker=27.7115%2C85.3100"
                className="h-64 w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="rounded-xl border border-forest-900/10 bg-white p-5 shadow-card sm:p-8">
            <h2 className="font-display text-2xl text-forest-950">Send an inquiry</h2>
            <p className="mt-2 text-sm text-mountain-900/65">
              Fields marked with <span className="text-ember-600">*</span> are required.
            </p>
            <div className="mt-6">
              <InquiryForm trips={options.trips} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
