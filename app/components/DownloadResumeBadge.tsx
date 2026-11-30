"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import type { Ref } from "react";

const MetalFx = dynamic(() => import("metal-fx").then((mod) => mod.MetalFx), { ssr: false });

export default function DownloadResumeBadge({ ref }: { ref?: Ref<HTMLDivElement> }) {
  return (
    <MetalFx ref={ref} variant="circle" preset="chromatic" disableGlow>
      <a
        href="https://drive.google.com/file/d/1p6JLu9q3PkKn1jH2f6La5HapPW8qqD4_/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="flex size-36 flex-col short:size-24 items-center justify-center gap-1 rounded-full bg-black md:size-60 md:gap-2"
      >
        <span className="text-center text-label text-primary">
          <span className="block">Download</span>
          <span className="block">Resume</span>
        </span>
        <Image src="/resume-badge-arrow.svg" alt="" width={32} height={32} className="size-6 md:size-8" />
      </a>
    </MetalFx>
  );
}
