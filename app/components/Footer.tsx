import Image from "next/image";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ilarion-kovalskyi/", icon: "/social-linkedin.svg" },
  { label: "Behance", href: "https://www.behance.net/larick90", icon: "/social-behance.svg" },
  { label: "GitHub", href: "https://github.com/larick90", icon: "/social-github.svg" },
];

export default function Footer() {
  return (
    <footer className="flex w-full items-center justify-between border-t border-subtle bg-dark px-20 py-10">
      <div className="flex items-center gap-8">
        <p className="text-caption text-secondary">© 2026 Ilarion Kovalskyi. All rights reserved.</p>
        <p className="text-caption text-secondary">Senior Product Designer</p>
        <div className="flex items-center gap-6">
          {socialLinks.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group size-4"
            >
              <Image src={icon} alt="" width={16} height={16} className="size-4 opacity-50 transition-opacity group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </div>
      <a href="#top" className="flex items-center gap-2 text-label-sm text-primary">
        Back to top
        <Image src="/arrow-up.svg" alt="" width={14} height={14} className="size-3.5" />
      </a>
    </footer>
  );
}
