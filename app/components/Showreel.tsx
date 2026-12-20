"use client";

import { useEffect, useRef } from "react";

export default function Showreel() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto w-full max-w-320 overflow-hidden rounded-[28px] border border-[#1f1f23] bg-card-dark shadow-[0px_4px_12px_0px_rgba(0,0,0,0.15)]">
      <video
        ref={videoRef}
        src="/showreel.mp4"
        muted
        loop
        playsInline
        controls
        preload="metadata"
        aria-label="Ilarion Kovalskyi — showreel"
        className="aspect-video w-full bg-black object-cover"
      />
    </div>
  );
}
