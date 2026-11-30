import Image from "next/image";

const logos = [
  { name: "EBP", src: "/EBP.png", width: 66, height: 40 },
  { name: "VPL", src: "/VPL.png", width: 82, height: 40 },
  { name: "ibau", src: "/ibau.png", width: 40, height: 40 },
  { name: "Heinze", src: "/heinze.png", width: 107, height: 32 },
  { name: "WebScoper", src: "/WebScoper.png", width: 122, height: 32 },
  { name: "Keto", src: "/Keto.png", width: 48, height: 48 },
  { name: "Wallet", src: "/Wallet.png", width: 134, height: 16 },
  { name: "Sunny Advertising", src: "/sunny-advertising.png", width: 76, height: 44 },
  { name: "XSS", src: "/XSS.png", width: 188, height: 40 },
  { name: "SMoney", src: "/SMoney.png", width: 115, height: 40 },
  { name: "RA", src: "/RA.png", width: 182, height: 32 },
  { name: "EE", src: "/EE.png", width: 64, height: 40 },
  { name: "12See", src: "/12See.png", width: 93, height: 32 },
  { name: "JP", src: "/JP.png", width: 88, height: 40 },
  { name: "SWAG", src: "/SWAG.png", width: 122, height: 48 },
  { name: "LU", src: "/LU.png", width: 48, height: 48 },
];

function Logo({ logo }: { logo: (typeof logos)[number] }) {
  return (
    <Image
      src={logo.src}
      alt={logo.name}
      width={logo.width}
      height={logo.height}
      className="shrink-0 grayscale transition-all duration-300 hover:grayscale-0"
    />
  );
}

export default function Ticker() {
  return (
    <section className="w-full overflow-hidden border-y border-subtle bg-dark py-5 md:py-8">
      <div className="flex w-max animate-[marquee_60s_linear_infinite] items-center gap-12 motion-reduce:animate-none md:gap-20">
        {[...logos, ...logos].map((logo, i) => (
          <Logo key={`${logo.name}-${i}`} logo={logo} />
        ))}
      </div>
    </section>
  );
}
