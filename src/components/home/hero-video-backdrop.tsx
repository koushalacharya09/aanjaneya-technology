"use client";

import { useEffect, useRef, useState } from "react";

export function HeroVideoBackdrop() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldPlayVideo, setShouldPlayVideo] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const activate = () => {
      if (!motionQuery.matches) {
        setShouldPlayVideo(true);
      }
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setShouldPlayVideo(false);
      } else if (document.readyState === "complete") {
        setShouldPlayVideo(true);
      }
    };

    motionQuery.addEventListener("change", onMotionChange);

    if (document.readyState === "complete") {
      activate();
    } else {
      window.addEventListener("load", activate, { once: true });
    }

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("load", activate);
    };
  }, []);

  useEffect(() => {
    if (!shouldPlayVideo || !videoRef.current) return;
    const video = videoRef.current;
    video.load();
    void video.play().catch(() => {
      /* Autoplay fallback: poster remains visible */
    });
  }, [shouldPlayVideo]);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Static poster renders immediately for fast mobile LCP & reduced-motion fallback */}
      <img
        src="/media/hero-poster-royal.webp"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[70%_center] md:object-center"
      />

      {shouldPlayVideo ? (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="/media/hero-poster-royal.webp"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] md:object-center"
        >
          <source src="/media/aanjaneya-hero-royal.webm" type="video/webm" />
          <source src="/media/aanjaneya-hero-royal.mp4" type="video/mp4" />
        </video>
      ) : null}

      {/* Left-to-right dark gradient so left-aligned copy stays crisp while right visual shines */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/88 via-[#070B14]/52 to-[#070B14]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-transparent to-[#070B14]/35" />
    </div>
  );
}
