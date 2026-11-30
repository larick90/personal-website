import Image from "next/image";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-[var(--header-height)] w-full items-center justify-between px-5 md:px-10 lg:px-20 bg-dark border-b border-subtle backdrop-blur-[10px]">
      <div className="flex items-center gap-2">
        <Image src="/header-logo.svg" alt="" width={24} height={18} className="h-[18px] w-6" />
        <p className="text-label-lg text-primary">Ilarion Kovalskyi</p>
      </div>
      <nav className="flex items-center gap-5 text-label text-secondary md:gap-8">
        {navLinks.map(({ label, href }) => (
          <a key={label} href={href} className="hover:text-primary transition-colors">
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
