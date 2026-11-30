"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";
import { setBendConfig, useMetalBend } from "metal-fx";
import DownloadResumeBadge from "./DownloadResumeBadge";
import HeroDots from "./HeroDots";

const MetalFx = dynamic(() => import("metal-fx").then((mod) => mod.MetalFx), { ssr: false });

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ilarion-kovalskyi/", icon: "/social-linkedin.svg" },
  { label: "Behance", href: "https://www.behance.net/larick90", icon: "/social-behance.svg" },
  { label: "GitHub", href: "https://github.com/larick90", icon: "/social-github.svg" },
];

export default function Hero() {
  const [resumeBadgeNode, setResumeBadgeNode] = useState<HTMLDivElement | null>(null);
  const resumeBadgeRef = useCallback((node: HTMLDivElement | null) => setResumeBadgeNode(node), []);
  const resumeBadgeObjRef = useMemo(() => ({ current: resumeBadgeNode }), [resumeBadgeNode]);
  useMetalBend(resumeBadgeObjRef);

  useEffect(() => {
    setBendConfig({
      reach: 32, // bending starts when the cursor is within 32px of the badge
      liquidReach: 16, // the ring line itself bends within 16px
      strength: 1.44,
      maxDisp: 19.2,
      gain: 1.2,
      pressGain: 0.96,
      pullGain: 0.9,
      liquid: 19.2,
    });
  }, []);

  return (
    <section className="relative flex w-full flex-1 items-center overflow-hidden bg-dark">
      <HeroDots />
      <div className="relative mx-auto flex h-full w-full max-w-360 items-center justify-between px-20 py-16">
        <div className="absolute -left-25 top-25 size-100">
          <Image src="/hero-glow.svg" alt="" fill className="max-w-none" />
        </div>

        <div className="relative flex w-190 flex-col items-start gap-8">
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-2 rounded-full bg-brand-accent/12 py-1.5 pl-3 pr-4">
              <Image src="/hero-badge-dot.svg" alt="" width={8} height={8} className="size-2" />
              <p className="text-label-sm text-brand-accent">Available for new projects</p>
            </div>
            <h1 className="text-display-hero text-primary">
              <span className="block">Crafting digital</span>
              <span className="block">
                products with{" "}
                <span className="bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
                  cinematic scale
                </span>
              </span>
            </h1>
          </div>

          <p className="max-w-145 text-body-lg text-muted">
            I architect high-fidelity user experiences and scalable design systems for
            forward-thinking technology companies.
          </p>

          <div className="flex items-center gap-4">
            <MetalFx variant="button" preset="chromatic" strength={0.6}>
              <a href="#work" className="rounded-full bg-transparent px-7 py-3.5 text-[15px] font-semibold text-primary">
                Explore Projects
              </a>
            </MetalFx>
            <a
              href="#reviews"
              className="btn"
            >
              People Say About Me
            </a>
          </div>
        </div>

        <div className="relative flex h-full w-100 shrink-0 items-center justify-center">
          <DownloadResumeBadge ref={resumeBadgeRef} />
        </div>
      </div>

      <div className="absolute right-6 top-1/2 flex -translate-y-1/2 flex-col items-center gap-6">
        {socialLinks.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="group flex size-9 items-center justify-center rounded-full bg-glass"
          >
            <Image src={icon} alt="" width={16} height={16} className="size-4 opacity-50 transition-opacity group-hover:opacity-100" />
          </a>
        ))}
      </div>
    </section>
  );
}
