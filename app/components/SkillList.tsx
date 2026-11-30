"use client";

import { useState } from "react";

// On phones the list is clamped to 4 rows (chip 34px × 4 + gap 8px × 3 = 160px) with a "View all" toggle.
export default function SkillList({ skills }: { skills: string[] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex w-full flex-col items-start gap-4">
      <div
        id="skill-list"
        className={`flex flex-wrap items-start gap-2 ${expanded ? "" : "max-md:max-h-40 max-md:overflow-hidden"}`}
      >
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-black/5 bg-[#e8eaf0] px-4 py-2 text-caption text-dark"
          >
            {skill}
          </span>
        ))}
      </div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="skill-list"
        onClick={() => setExpanded((v) => !v)}
        className="text-label text-brand-primary md:hidden"
      >
        {expanded ? "Show less" : `View all (${skills.length})`}
      </button>
    </div>
  );
}
