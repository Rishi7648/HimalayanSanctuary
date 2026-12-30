import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-display text-7xl font-semibold leading-none text-forest-800 sm:text-8xl">404</p>
      <h1 className="heading-lg mt-5">This page could not be found.</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-mountain-900/70">
        The page you are looking for does not exist or is not available yet.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-primary text-sm">Return home</Link>
        <Link href="/trips" className="btn-outline text-sm">Explore trips</Link>
      </div>
    </section>
  );
}
