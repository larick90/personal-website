"use client";

import dynamic from "next/dynamic";
import DownloadResumeBadge from "./DownloadResumeBadge";

const MetalFx = dynamic(() => import("metal-fx").then((mod) => mod.MetalFx), { ssr: false });

export default function CTA() {
  return (
    <section className="w-full bg-dark">
      <div className="mx-auto flex w-full max-w-360 items-center justify-between px-20 py-30">
        <div className="flex w-180 flex-col items-start gap-8">
          <div className="flex flex-col items-start gap-4">
            <p className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-overline text-transparent">
              NEXT STEPS
            </p>
            <p className="text-display-lg text-primary">Let&rsquo;s create something meaningful</p>
          </div>
          <p className="max-w-145 text-body-lg text-muted">
            Looking for design leadership to elevate your product experience? I&rsquo;m
            currently booking Q4 roles and long-term consulting.
          </p>
          <MetalFx variant="button" preset="chromatic" strength={0.6}>
            <a href="#contact" className="rounded-full bg-transparent px-7 py-3.5 text-label text-primary">
              Contact Me
            </a>
          </MetalFx>
        </div>
        <div className="flex h-full w-75 shrink-0 items-center justify-center">
          <DownloadResumeBadge />
        </div>
      </div>
    </section>
  );
}
