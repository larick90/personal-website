"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import type { Ref } from "react";

const MetalFx = dynamic(() => import("metal-fx").then((mod) => mod.MetalFx), { ssr: false });

export default function DownloadResumeBadge({ ref }: { ref?: Ref<HTMLDivElement> }) {
  return (
    <MetalFx ref={ref} variant="circle" preset="chromatic" disableGlow>
      <a
        href="https://docs.google.com/document/d/1TX_h0PYLWNQZutFeQA4dsTBnSpZpkp1-/edit?usp=sharing&ouid=108194861694208335230&rtpof=true&sd=true"
        target="_blank"
        rel="noopener noreferrer"
        className="flex size-60 flex-col items-center justify-center gap-2 rounded-full bg-black"
      >
        <span className="text-center text-label text-primary">
          <span className="block">Download</span>
          <span className="block">Resume</span>
        </span>
        <Image src="/resume-badge-arrow.svg" alt="" width={32} height={32} className="size-8" />
      </a>
    </MetalFx>
  );
}
