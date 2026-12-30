"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import type { TripImage } from "@prisma/client";

type ImageGalleryProps = {
  images?: TripImage[];
  alt?: string;
};

export default function ImageGallery({ images = [], alt = "" }: ImageGalleryProps) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const list = images.length ? images : [];
  const current = list[active];

  if (!current) return null;

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="absolute inset-0 z-10 w-full cursor-zoom-in"
          aria-label="Open image gallery"
        />
        <Image
          src={current.url}
          alt={current.alt || alt}
          fill
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
          priority
        />
        <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-forest-950/60 px-3 py-1 text-xs text-cream-50 backdrop-blur-sm">
          <Expand size={12} /> {active + 1} / {list.length}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-2">
        {list.map((img, i) => (
          <button
            key={img.id || i}
            type="button"
            onClick={() => setActive(i)}
            className={`relative aspect-[4/3] overflow-hidden rounded-md transition ${
              i === active ? "ring-2 ring-forest-700 ring-offset-2 ring-offset-cream-50" : "opacity-75 hover:opacity-100"
            }`}
            aria-label={`Show image ${i + 1}`}
          >
            <Image src={img.url} alt={img.alt || ""} fill sizes="120px" className="object-cover" />
          </button>
        ))}
      </div>

      {lightbox && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-950/90 p-4" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={() => setLightbox(false)}
            aria-label="Close gallery"
          >
            <X size={20} />
          </button>
          <button
            type="button"
            className="absolute left-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
            onClick={() => setActive((active - 1 + list.length) % list.length)}
            aria-label="Previous image"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="relative aspect-[16/10] w-full max-w-5xl">
            <Image src={current.url} alt={current.alt || ""} fill sizes="100vw" className="object-contain" />
          </div>
          <button
            type="button"
            className="absolute right-3 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
            onClick={() => setActive((active + 1) % list.length)}
            aria-label="Next image"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
