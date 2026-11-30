"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Testimonial = {
  quote: string;
  bullets?: string[];
  name: string;
  role: string;
  avatar: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Thank you very much, Ilarion! I've really enjoyed working with you and have appreciated your excellent, consistently prompt and high-quality work. Together with you, we've successfully further developed and created many new features (UX/UI) for our German platform, heinze.de. What's more, I've come to know you as an incredibly kind and likeable person. Thank you for your expertise and all the best for the future. You're such a great expert that I can only recommend you in the warmest terms. I look forward to your future professional development and hope to stay in touch in the future.",
    name: "Mathias Kutt",
    role: "Head of Product • Heinze GmbH",
    avatar: "/avatar-mathias.png",
  },
  {
    quote:
      "Today we want to thank Ilarion. Since 2022 he worked with us as a Senior UX/UI Designer and contributed a lot to our products with his experience. He designed complex workflows, helped build up our design systems and supported the migration of thousands of users to our new platform. We especially value his reliability, his clear communication and how he often brought his own suggestions to the table, going beyond the original brief. He always met deadlines. Working with him was consistently professional and pleasant. We are grateful for his contribution over the years and wish him all the best for his future path.",
    name: "Markus Kreimer",
    role: "IT-Lead • ibau GmbH",
    avatar: "/avatar-markus.png",
  },
  {
    quote:
      "I had the pleasure of working alongside Ilarion as a colleague, and I can speak firsthand to the quality and care he brought to his design work. He consistently produced thoughtful, polished designs, balancing user needs with practical constraints, and paid close attention to detail without losing sight of the bigger picture. Beyond the work itself, Ilarion was genuinely great to collaborate with: always approachable, easy to sync with, and generous with his time when others needed input on a project. I can wholeheartedly recommend Ilarion; any team would be lucky to benefit from his design skills and collaborative spirit.",
    name: "Lucas Rathke",
    role: "Product Manager Benelux • Infopro Digital",
    avatar: "/avatar-lucas.png",
  },
  {
    quote:
      "In our organization, I had never had the chance to collaborate with a dedicated UI/UX professional before. Ilarion was the first, and I was deeply impressed by his level of commitment and the depth of his thinking within data models that few people can follow at such a high level of abstraction. He was always generous with demos and Figma templates to proof-of-concept different possible solutions to the challenges we faced. Truly a great talent that helps elevate overall product quality.",
    name: "Cédric MEYER",
    role: "IT Team Manager • Vecteur Plus",
    avatar: "/avatar-cedric.png",
  },
  {
    quote: "Ilarion has been a fantastic designer working in our team. His communication, skills and approach has been invaluable to us.",
    bullets: [
      "Always meets deadlines",
      "Regularly provides suggestions and options over and above the briefs provided adding value and improving the end results",
      "Excellent communication skills",
      "Professional experienced UX designer",
    ],
    name: "Darryl King",
    role: "Founder, StoryTeller & Strategy • ireckon Digital",
    avatar: "/avatar-darryl.png",
  },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="flex w-[calc(100vw-56px)] max-w-140 shrink-0 snap-start flex-col items-start gap-7 rounded-2xl border border-light bg-light p-6 md:h-90 md:w-140 md:p-9">
      <div className="line-clamp-[9] text-body text-dark md:flex-1">
        <p>{testimonial.quote}</p>
        {testimonial.bullets && (
          <ul className="list-disc">
            {testimonial.bullets.map((bullet) => (
              <li key={bullet} className="ms-6">
                {bullet}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-auto flex w-full items-center gap-3">
        <Image
          src={testimonial.avatar}
          alt=""
          width={44}
          height={44}
          className="size-11 rounded-full object-cover"
        />
        <div className="flex flex-1 flex-col items-start gap-0.5">
          <p className="text-label text-dark">{testimonial.name}</p>
          <p className="text-caption text-muted">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Review() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ dragging: false, startX: 0, startScrollLeft: 0 });
  const [thumb, setThumb] = useState({ widthPct: 100, leftPct: 0 });

  const updateThumb = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const widthPct = (el.clientWidth / el.scrollWidth) * 100;
    const leftPct = maxScroll > 0 ? (el.scrollLeft / maxScroll) * (100 - widthPct) : 0;
    setThumb({ widthPct, leftPct });
  };

  useEffect(() => {
    updateThumb();
    window.addEventListener("resize", updateThumb);
    return () => window.removeEventListener("resize", updateThumb);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || e.pointerType !== "mouse") return;
    dragState.current = { dragging: true, startX: e.clientX, startScrollLeft: el.scrollLeft };
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    if (!el || !dragState.current.dragging) return;
    el.scrollLeft = dragState.current.startScrollLeft - (e.clientX - dragState.current.startX);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.dragging) return;
    dragState.current.dragging = false;
    scrollerRef.current?.releasePointerCapture(e.pointerId);
  };

  const onTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scrollerRef.current;
    const track = e.currentTarget;
    if (!el) return;
    const dragThumb = (clientX: number) => {
      const trackRect = track.getBoundingClientRect();
      const maxScroll = el.scrollWidth - el.clientWidth;
      const ratio = Math.min(Math.max((clientX - trackRect.left) / trackRect.width, 0), 1);
      el.scrollLeft = ratio * maxScroll;
    };
    dragThumb(e.clientX);
    track.setPointerCapture(e.pointerId);
    const onMove = (moveEvent: PointerEvent) => dragThumb(moveEvent.clientX);
    const onUp = () => {
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", onUp);
    };
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerup", onUp);
  };

  return (
    <section id="reviews" className="flex min-h-[calc(100svh-var(--header-height))] w-full flex-col items-start justify-center gap-10 bg-light px-5 py-16 md:gap-14 md:px-10 lg:px-20 lg:py-30">
      <h2 className="self-center bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-h3 text-transparent md:text-h2">
        WHAT PEOPLE SAY
      </h2>
      <div
        ref={scrollerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onScroll={updateThumb}
        className="flex w-full cursor-grab select-none items-stretch gap-4 overflow-x-auto max-md:snap-x max-md:snap-mandatory md:gap-6 active:cursor-grabbing [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
      >
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} testimonial={testimonial} />
        ))}
      </div>
      <div
        onPointerDown={onTrackPointerDown}
        className="group relative flex h-3 w-full cursor-pointer items-center"
      >
        <div className="h-0.75 w-full rounded-full bg-black/10 transition-all duration-200 group-hover:h-1.5" />
        <div
          className="absolute h-0.75 rounded-full bg-black/30 transition-all duration-200 group-hover:h-1.5 group-hover:bg-brand-primary"
          style={{ width: `${thumb.widthPct}%`, left: `${thumb.leftPct}%` }}
        />
      </div>
    </section>
  );
}
