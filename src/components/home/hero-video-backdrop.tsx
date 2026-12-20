"use client";

import { useEffect, useRef } from "react";

export function HeroVideoBackdrop() {
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const desktopVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 768px)");

    const syncPlayback = () => {
      const mobileVideo = mobileVideoRef.current;
      const desktopVideo = desktopVideoRef.current;

      if (motionQuery.matches) {
        mobileVideo?.pause();
        desktopVideo?.pause();
        return;
      }

      const active = desktopQuery.matches ? desktopVideo : mobileVideo;
      const inactive = desktopQuery.matches ? mobileVideo : desktopVideo;

      inactive?.pause();

      if (active) {
        if (active.readyState === 0) {
          active.load();
        }
        void active.play().catch(() => {
          /* Autoplay fallback: poster remains visible */
        });
      }
    };

    const startAfterLoad = () => {
      if (document.readyState === "complete") {
        syncPlayback();
      } else {
        window.addEventListener("load", syncPlayback, { once: true });
      }
    };

    startAfterLoad();

    motionQuery.addEventListener("change", syncPlayback);
    desktopQuery.addEventListener("change", syncPlayback);

    return () => {
      window.removeEventListener("load", syncPlayback);
      motionQuery.removeEventListener("change", syncPlayback);
      desktopQuery.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Mobile poster (immediate LCP & reduced-motion fallback below md) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/media/hero-poster-royal-mobile.webp"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-bottom md:hidden"
      />

      {/* Desktop poster (immediate LCP & reduced-motion fallback md and up) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/media/hero-poster-royal.webp"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 hidden h-full w-full object-cover object-center md:block"
      />

      {/* Mobile video (below md / 768px) — preload="none" so hidden one never downloads */}
      <video
        ref={mobileVideoRef}
        muted
        loop
        playsInline
        preload="none"
        poster="/media/hero-poster-royal-mobile.webp"
        className="absolute inset-0 h-full w-full object-cover object-bottom md:hidden"
      >
        <source
          src="/media/aanjaneya-hero-royal-mobile.webm"
          type="video/webm"
        />
        <source
          src="/media/aanjaneya-hero-royal-mobile.mp4"
          type="video/mp4"
        />
        <source src="/media/aanjaneya-hero-royal.mp4" type="video/mp4" />
      </video>

      {/* Desktop video (md and up) — preload="none" so hidden one never downloads */}
      <video
        ref={desktopVideoRef}
        muted
        loop
        playsInline
        preload="none"
        poster="/media/hero-poster-royal.webp"
        className="absolute inset-0 hidden h-full w-full object-cover object-center md:block"
      >
        <source src="/media/aanjaneya-hero-royal.webm" type="video/webm" />
        <source src="/media/aanjaneya-hero-royal.mp4" type="video/mp4" />
      </video>

      {/* Mobile: top-to-bottom dark scrim so top text is crisp & lower-half visual shines */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/92 via-[#070B14]/55 to-transparent md:hidden" />

      {/* Desktop: left-to-right dark gradient so left-aligned copy stays crisp while right visual shines */}
      <div className="absolute inset-0 hidden bg-gradient-to-r from-[#070B14]/88 via-[#070B14]/52 to-[#070B14]/15 md:block" />
      <div className="absolute inset-0 hidden bg-gradient-to-t from-[#070B14]/85 via-transparent to-[#070B14]/35 md:block" />
    </div>
  );
}
