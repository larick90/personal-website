import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Link preview image (Open Graph / Twitter), generated at build time.

export const alt = "Ilarion Kovalskyi — Senior Product Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BLUE = "#0098ff";
const PURPLE = "#9768fb";
const GREEN = "#4bd962";

const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="18" viewBox="0 0 24 18"><defs><linearGradient id="g" x1="0" y1="9" x2="24" y2="9" gradientUnits="userSpaceOnUse"><stop stop-color="${BLUE}"/><stop offset="1" stop-color="${PURPLE}"/></linearGradient></defs><path d="M4.69824 18H0V0H4.69824V18ZM12.9111 8.00098L18.0801 0H23.7412L17.8457 8.56543L24 18H18.3613L12.9111 9.25977V18H8.21289V0H12.9111V8.00098Z" fill="url(#g)"/></svg>`;

export default async function Image() {
  const font = (w: number) => readFile(join(process.cwd(), `app/_og-fonts/Outfit-${w}.ttf`));
  const [regular, medium, black] = await Promise.all([font(400), font(500), font(900)]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#0a0a0a",
          backgroundImage: "radial-gradient(circle at 1.5px 1.5px, rgba(255,255,255,0.1) 1.5px, transparent 0)",
          backgroundSize: "28px 28px",
          fontFamily: "Outfit",
          color: "#ffffff",
          position: "relative",
        }}
      >
        {/* Brand glow */}
        <div
          style={{
            position: "absolute",
            left: -160,
            top: 120,
            width: 560,
            height: 560,
            borderRadius: 9999,
            backgroundImage: `radial-gradient(circle, rgba(0,152,255,0.28), rgba(0,152,255,0) 70%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -120,
            bottom: -200,
            width: 620,
            height: 620,
            borderRadius: 9999,
            backgroundImage: `radial-gradient(circle, rgba(151,104,251,0.26), rgba(151,104,251,0) 70%)`,
          }}
        />

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <img src={`data:image/svg+xml,${encodeURIComponent(logo)}`} width={48} height={36} />
            <div style={{ fontSize: 32, fontWeight: 500, letterSpacing: 0.5 }}>Ilarion Kovalskyi</div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 22px 10px 18px",
              borderRadius: 9999,
              backgroundColor: "rgba(75,217,98,0.12)",
              color: GREEN,
              fontSize: 22,
              fontWeight: 500,
              letterSpacing: 0.5,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 9999, backgroundColor: GREEN }} />
            Available for new projects
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", fontSize: 112, fontWeight: 900, lineHeight: 1.02, letterSpacing: -3.5 }}>
          <div>Senior</div>
          <div
            style={{
              backgroundImage: `linear-gradient(90deg, ${BLUE}, ${PURPLE})`,
              backgroundClip: "text",
              color: "transparent",
              // background-clip:text only paints inside the box — pad it so descenders (g) aren't cut
              padding: "0 12px 20px 0",
              margin: "0 -12px -20px 0",
            }}
          >
            Product Designer
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 28, color: "#a0a0a0" }}>
          <div>11+ years · SaaS, B2B & AI products</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "18px 34px",
              borderRadius: 9999,
              backgroundImage: `linear-gradient(90deg, ${BLUE}, ${PURPLE})`,
              color: "#ffffff",
              fontWeight: 500,
              fontSize: 28,
            }}
          >
            View portfolio →
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Outfit", data: regular, weight: 400, style: "normal" },
        { name: "Outfit", data: medium, weight: 500, style: "normal" },
        { name: "Outfit", data: black, weight: 900, style: "normal" },
      ],
    },
  );
}
