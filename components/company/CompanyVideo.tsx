"use client";

import { useEffect, useRef } from "react";

export function CompanyVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.autoplay = false;
      video.pause();
      video.controls = true;
    }
  }, []);

  return (
    <section
      aria-label="Showreel of Insightfull work"
      className="px-[clamp(20px,3.7vw,64px)] pt-8 pb-12"
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/videos/showreel-poster.jpg"
        width={1276}
        height={720}
        className="block aspect-[1276/720] h-auto w-full bg-[#2c2a2e] object-cover"
      >
        <source src="/videos/showreel.mp4" type="video/mp4" />
      </video>
    </section>
  );
}
