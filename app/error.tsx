"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="section flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="heading-lg">Something went wrong</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-mountain-900/70">
        An unexpected error occurred. Please try again, or contact us if the problem continues.
      </p>
      <div className="mt-8 flex gap-3">
        <button type="button" onClick={() => window.location.reload()} className="btn-primary text-sm">Try again</button>
        <Link href="/" className="btn-outline text-sm">Return home</Link>
      </div>
    </section>
  );
}
