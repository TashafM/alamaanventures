import { ImageResponse } from "next/og";
import { site } from "@/site";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

// ponytail: one English card for both languages (the bundled OG font has no Arabic glyphs); add an Arabic font file if an /ar card is wanted.
// Served as /og.png: a real file name so static hosts send image/png.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0f1b33", color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg viewBox="0 0 40 40" width="88" height="88">
            <rect width="40" height="40" rx="10" fill="#1a2b4d" />
            <path d="M20 8 31 31h-5l-6-13.5L14 31H9Z" fill="#d6ab55" />
            <path d="M14.5 26h11" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 40, fontWeight: 700 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 950 }}>Company formation in Saudi Arabia</div>
          <div style={{ fontSize: 32, color: "#d6ab55" }}>MISA licensing · Business consultancy · Real estate</div>
        </div>
      </div>
    ),
    size,
  );
}
