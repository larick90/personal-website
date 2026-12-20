import Image from "next/image";
import Showreel from "./Showreel";

const projects = [
  {
    name: "Tender AI",
    years: "2022 — 2026",
    description: "An AI ecosystem for public-tender intelligence",
    tags: ["Product Design", "UX/UI", "Web", "SaaS"],
    image: "/project-tenderai.png",
    href: "https://www.behance.net/gallery/255366407/AI-Ecosystem-for-Public-Tender-Intelligence",
    glow: "/project-glow-blue.svg",
    crop: { width: "192.09%", height: "214.05%", left: "-92.06%", top: "-35.24%" },
  },
  {
    name: "Accumulate wallet",
    years: "2022",
    description:
      "Accumulate Wallet lets people secure, manage, and transact with ACME — the native token of a blockchain organized around identity rather than raw addresses.",
    tags: ["Product Design", "UX/UI"],
    image: "/project-accumulate.png",
    href: "https://www.behance.net/gallery/255093201/Accumulate-Crypto-Wallet-Staking-Identity-Platform",
    glow: "/project-glow-purple.svg",
  },
  {
    name: "WebScoper",
    years: "2026",
    description:
      "A specialized workspace for defining and preparing web projects, then connecting them to development workflows.",
    tags: ["UX/UI", "Web"],
    image: "/project-webscoper.png",
    href: "https://webscoper-design-system.vercel.app/?path=/docs/introduction--docs",
    glow: "/project-glow-blue.svg",
  },
  {
    name: "KetoBalance",
    years: "2021",
    description:
      "A nutrition tracking app for people following a keto diet — calorie and macro tracking, personalized meal plans, a recipe library, activity tracking, community.",
    tags: ["Mobile", "UX/UI", "Product Design"],
    image: "/project-ketobalance.png",
    href: "https://www.behance.net/gallery/254277257/KetoBalance-Nutrition-Tracker-App-Redesign",
    glow: "/project-glow-green.svg",
  },
];

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.name} — open project`}
      className="flex flex-col overflow-hidden rounded-[28px] border border-[#1f1f23] bg-card-dark shadow-[0px_4px_12px_0px_rgba(0,0,0,0.15)] outline-none transition-colors hover:border-subtle focus-visible:ring-2 focus-visible:ring-brand-primary"
    >
      <div className="relative aspect-[1248/840] w-full overflow-hidden">
        {project.crop ? (
          <Image
            src={project.image}
            alt=""
            width={2800}
            height={2100}
            className="absolute max-w-none object-cover"
            style={project.crop}
          />
        ) : (
          <Image src={project.image} alt="" fill className="object-cover" />
        )}
        <div className="absolute inset-0 bg-[rgba(5,5,5,0.15)]" />
        <div className="absolute -right-12.5 -top-12.5 size-50">
          <Image src={project.glow} alt="" fill className="max-w-none" />
        </div>
      </div>
      <div className="flex flex-1 flex-col items-start gap-4 p-6 lg:p-8">
        <div className="flex w-full items-center justify-between gap-4">
          <p className="text-h5 text-primary">{project.name}</p>
          <p className="shrink-0 text-label text-muted">{project.years}</p>
        </div>
        <p className="flex-1 text-[15px] leading-[1.5] text-muted">{project.description}</p>
        <div className="flex flex-wrap items-start gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-subtle bg-glass px-3 py-1.5 text-caption text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

export default function Work() {
  return (
    <section id="work" className="flex w-full flex-col items-start gap-10 bg-dark px-5 py-16 md:gap-14 md:px-10 lg:px-20 lg:py-30">
      <h2 className="self-center bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-h3 text-transparent md:text-h2">
        FEATURED PROJECTS
      </h2>
      <Showreel />
      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
