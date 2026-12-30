import Link from "next/link";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  link?: string;
  linkLabel?: string;
  light?: boolean;
};

export default function SectionHeading({ eyebrow, title, subtitle, link, linkLabel, light = false }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className={`eyebrow ${light ? "text-ember-400" : ""}`}>{eyebrow}</p>
        )}
        <h2 className={`heading-lg ${light ? "!text-cream-50" : ""}`}>{title}</h2>
        {subtitle && (
          <p className={`mt-3 text-base leading-relaxed ${light ? "text-cream-100/75" : "text-mountain-900/70"}`}>
            {subtitle}
          </p>
        )}
      </div>
      {link && linkLabel && (
        <Link
          href={link}
          className={`shrink-0 text-sm font-semibold transition-colors ${
            light ? "text-cream-50 hover:text-ember-300" : "text-forest-700 hover:text-forest-900"
          }`}
        >
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}
