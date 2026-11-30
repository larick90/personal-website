import Image from "next/image";

const navLinks = [
  { label: "Work", href: "#work", mobile: false },
  { label: "About", href: "#about", mobile: false },
  { label: "Contact", href: "#contact", mobile: true },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-[var(--header-height)] w-full items-center justify-between px-5 md:px-10 lg:px-20 bg-dark border-b border-subtle backdrop-blur-[10px]">
      {/* Full page load on purpose: always reopens the home page at the first screen */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" aria-label="Ilarion Kovalskyi — home" className="flex items-center gap-2">
        <Image src="/header-logo.svg" alt="" width={24} height={18} className="h-[18px] w-6" />
        <span className="text-label-lg text-primary">Ilarion Kovalskyi</span>
      </a>
      <nav className="flex items-center gap-5 text-label text-secondary md:gap-8">
        {navLinks.map(({ label, href, mobile }) => (
          <a
            key={label}
            href={href}
            className={`transition-colors hover:text-primary ${mobile ? "" : "max-md:hidden"}`}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
