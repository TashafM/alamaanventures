import { ImageResponse } from "next/og";
import { ogPhoto, site } from "@/site";
import { serviceSlugs } from "@/i18n";
import en from "@/dictionaries/en";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

const services = serviceSlugs.map((s) => en.services[s].title);

// English share card, served as /og.png: a real file name so static hosts send image/png.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0f1b33", color: "#fff" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG by Satori, not a page */}
        <img src={ogPhoto} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.3) 100%)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: 72 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <svg viewBox="0 0 40 40" width="80" height="80">
              <rect width="40" height="40" rx="10" fill="#0f1b33" />
              <path d="M20 8 31 31h-5l-6-13.5L14 31H9Z" fill="#d6ab55" />
              <path d="M14.5 26h11" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            <div style={{ fontSize: 38 }}>{site.name}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
            <div style={{ fontSize: 72, lineHeight: 1.05, letterSpacing: -2, maxWidth: 820 }}>Your business partner in Saudi Arabia</div>
            <div style={{ display: "flex", gap: 14 }}>
              {services.map((s) => (
                <div key={s} style={{ display: "flex", fontSize: 28, color: "#d6ab55", border: "2px solid rgba(214,171,85,0.6)", borderRadius: 999, padding: "10px 26px", background: "rgba(15,27,51,0.6)" }}>
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
