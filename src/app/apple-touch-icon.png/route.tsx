import { ImageResponse } from "next/og";

export const dynamic = "force-static";
const size = { width: 180, height: 180 };

// Same mark as the logo, full-bleed: iOS rounds the corners itself.
// Served as /apple-touch-icon.png, the path iOS also probes by default.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0f1b33" }}>
        <svg viewBox="6 6 28 28" width="120" height="120">
          <path d="M20 8 31 31h-5l-6-13.5L14 31H9Z" fill="#d6ab55" />
          <path d="M14.5 26h11" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
