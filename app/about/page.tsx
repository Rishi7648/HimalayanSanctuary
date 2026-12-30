import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mountain, Leaf, ShieldCheck, Heart } from "lucide-react";
import { getSettings, getTeam } from "@/lib/queries";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Reveal from "@/components/ui/Reveal";

export const metadata = {
  title: "About Us",
  description:
    "Himalayan Sanctuary Adventure: a Kathmandu-based team of local guides creating trekking, climbing and cultural journeys across Nepal, Tibet and Bhutan.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [settings, team] = await Promise.all([getSettings(), getTeam()]);
  const stats = settings.stats || [];

  return (
    <>
      <section className="relative flex min-h-[55vh] items-end overflow-hidden">
        <Image src="/images/guide-5.jpg" alt="Trekking group with their Himalayan guide" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/30 to-transparent" />
        <div className="container-site relative pb-12 pt-28">
          <Breadcrumbs light items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
          <p className="eyebrow mt-6 !text-ember-400">Our story</p>
          <h1 className="max-w-3xl font-display text-4xl font-light leading-tight text-cream-50 sm:text-5xl">
            A sanctuary for travellers, and for the mountains we call home
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="heading-lg">Kathmandu-based, mountain-raised</h2>
            <div className="article-body mt-6">
              <p>
                Himalayan Sanctuary Adventure is a small travel company based in Kathmandu. We design and lead
                trekking, climbing and cultural journeys across Nepal, Tibet and Bhutan — routes we have walked
                ourselves, with guides who grew up along the trail.
              </p>
              <p>
                We deliberately keep our operation small. That means every trip is planned by someone who knows the
                region, every guide is fairly paid and properly insured, and every itinerary is paced for safe
                acclimatisation rather than packed schedules.
              </p>
              <p>
                Our name comes from the belief that the Himalaya should be treated as a sanctuary: visited with
                respect, supported by local communities and protected for the generations who will walk these valleys
                after us.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-xl">
              <Image src="/images/guide-6.jpg" alt="Guides and trekkers on a Himalayan trail" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -left-4 grid grid-cols-2 gap-3 rounded-xl bg-forest-900 p-5 text-cream-50 shadow-lift sm:-left-8">
              {stats.slice(0, 2).map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl">{s.value}</p>
                  <p className="text-[11px] leading-snug text-cream-100/70">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-cream-100 pt-24">
        <div className="container-site">
          <p className="eyebrow">What we stand for</p>
          <h2 className="heading-lg max-w-2xl">Our mission and values</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Mountain,
                title: "Local expertise",
                text: "Guides from the regions we visit, who know the trails, weather and culture from a lifetime of experience.",
              },
              {
                icon: ShieldCheck,
                title: "Safety before summits",
                text: "Acclimatisation days, trained first-aid responders and honest advice about which trip is right for you.",
              },
              {
                icon: Leaf,
                title: "Responsible tourism",
                text: "Fair wages, environmental care and support for the villages and monasteries that host our groups.",
              },
              {
                icon: Heart,
                title: "Travel with care",
                text: "Small groups, patient pacing and the flexibility to stop for a festival, a view or a cup of tea.",
              },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="h-full rounded-xl border border-forest-900/10 bg-white p-6">
                  <v.icon size={22} className="mb-4 text-forest-700" />
                  <h3 className="font-display text-xl text-forest-950">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mountain-900/70">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Responsible tourism */}
      <section className="section">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="aspect-[4/3] overflow-hidden rounded-xl">
              <Image src="/images/prayerflags-6.jpg" alt="Prayer flags above a Himalayan valley" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Responsible tourism</p>
            <h2 className="heading-lg">Travel that gives back</h2>
            <div className="article-body mt-6">
              <p>
                We believe tourism should benefit the places it visits. Our crews receive fair wages, proper insurance
                and the equipment they need to work safely. We use locally owned teahouses wherever possible and buy
                produce from the villages we pass through.
              </p>
              <p>
                We also ask our travellers to travel lightly: refill water bottles, avoid single-use plastics, respect
                sacred sites and dress modestly in monasteries. Small choices, multiplied across every group, keep
                these valleys welcoming for the people who live here.
              </p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                "Fair wages and insurance for all crew",
                "Locally owned lodges and produce",
                "Leave-no-trace camping on remote routes",
              ].map((t) => (
                <div key={t} className="rounded-lg bg-forest-50 p-3 text-xs font-medium text-forest-900">
                  {t}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-cream-100">
        <div className="container-site">
          <p className="eyebrow">Our team</p>
          <h2 className="heading-lg">The people behind your journey</h2>
          <p className="mt-3 max-w-2xl text-mountain-900/70">
            Guides, climbers and travel specialists who have spent their lives in these mountains.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.id} delay={(i % 3) * 80}>
                <article className="h-full rounded-xl border border-forest-900/10 bg-white p-6 shadow-card">
                  <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-forest-800 font-display text-lg text-cream-50">
                    {m.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <h3 className="font-display text-xl text-forest-950">{m.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ember-600">{m.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-mountain-900/75">{m.bio}</p>
                  <div className="mt-4 border-t border-forest-900/10 pt-3">
                    <p className="text-xs text-mountain-900/60">
                      {m.yearsExperience} years of experience
                      {m.certifications.length ? ` · ${m.certifications[0]}` : ""}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-site rounded-2xl bg-forest-950 p-8 text-center text-cream-50 sm:p-14">
          <Mountain size={28} className="mx-auto mb-4 text-ember-400" />
          <h2 className="font-display text-3xl font-light">Let&rsquo;s plan your journey together</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-cream-100/75">
            Speak with our team about dates, fitness, budgets and the regions that suit you best.
          </p>
          <Link href="/contact" className="btn-accent mt-7">
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
