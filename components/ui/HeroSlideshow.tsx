"use client";

import { Inter } from "next/font/google";
import { useEffect, useRef } from "react";

const heroFont = Inter({ subsets: ["latin"], display: "swap" });

export default function HeroSlideshow() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Some mobile browsers need muted set directly before they allow autoplay
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const play = () => video.play().catch(() => {});
    play();
    // If autoplay is blocked (e.g. battery saver), start on the first touch
    document.addEventListener("touchstart", play, { once: true, passive: true });
    return () => document.removeEventListener("touchstart", play);
  }, []);

  return (
    <div className={`${heroFont.className} absolute inset-0 overflow-hidden`}>
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/images/hero/hero1.jpg"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/images/hero/hero-mobile.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-x-0 bottom-0 z-10 pb-14 sm:pb-20 lg:pb-24">
        <div className="container-site">
          <div className="max-w-3xl text-left text-white antialiased [text-shadow:0_1px_3px_rgba(0,0,0,0.7),0_2px_16px_rgba(0,0,0,0.45)]">
            <h1 className="text-balance text-[26px] font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Find your way into the Himalaya.
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base font-medium leading-relaxed text-white sm:mt-5 sm:text-xl">
              From sunrise above the clouds to villages rich with culture—your Himalayan adventure starts here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}