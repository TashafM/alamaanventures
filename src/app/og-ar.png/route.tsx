import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { ogPhoto, site } from "@/site";
import { serviceSlugs } from "@/i18n";
import ar from "@/dictionaries/ar";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

const services = serviceSlugs.map((s) => ar.services[s].title);

// Satori neither reorders RTL text nor measures joined Arabic glyphs correctly, so the text is pre-shaped into
// Arabic Presentation Forms-B and reversed for left-to-right drawing.
// ponytail: covers the basic Arabic letters used in our copy only (no diacritics or Persian/Urdu letters); use a real shaper if the OG copy grows.
// Letter → [isolated form, number of forms]. 4 = joins both sides, 2 = joins only to the preceding letter.
const FORMS: Record<string, [number, number]> = {
  "ء": [0xfe80, 1], "آ": [0xfe81, 2], "أ": [0xfe83, 2], "ؤ": [0xfe85, 2], "إ": [0xfe87, 2], "ئ": [0xfe89, 4],
  "ا": [0xfe8d, 2], "ب": [0xfe8f, 4], "ة": [0xfe93, 2], "ت": [0xfe95, 4], "ث": [0xfe99, 4], "ج": [0xfe9d, 4],
  "ح": [0xfea1, 4], "خ": [0xfea5, 4], "د": [0xfea9, 2], "ذ": [0xfeab, 2], "ر": [0xfead, 2], "ز": [0xfeaf, 2],
  "س": [0xfeb1, 4], "ش": [0xfeb5, 4], "ص": [0xfeb9, 4], "ض": [0xfebd, 4], "ط": [0xfec1, 4], "ظ": [0xfec5, 4],
  "ع": [0xfec9, 4], "غ": [0xfecd, 4], "ف": [0xfed1, 4], "ق": [0xfed5, 4], "ك": [0xfed9, 4], "ل": [0xfedd, 4],
  "م": [0xfee1, 4], "ن": [0xfee5, 4], "ه": [0xfee9, 4], "و": [0xfeed, 2], "ى": [0xfeef, 2], "ي": [0xfef1, 4],
};
// Lam + alef ligatures (isolated form; final = +1).
const LAM_ALEF: Record<string, number> = { "آ": 0xfef5, "أ": 0xfef7, "إ": 0xfef9, "ا": 0xfefb };

function shapeArabic(text: string) {
  const out: string[] = [];
  const chars = [...text];
  const dual = (c?: string) => !!c && FORMS[c]?.[1] === 4;
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    const prev = chars[i - 1];
    if (c === "ل" && LAM_ALEF[chars[i + 1]]) {
      out.push(String.fromCodePoint(LAM_ALEF[chars[i + 1]] + (dual(prev) ? 1 : 0)));
      i++;
      continue;
    }
    const f = FORMS[c];
    if (!f || f[1] === 1) {
      out.push(c);
      continue;
    }
    const joinsPrev = dual(prev);
    const joinsNext = f[1] === 4 && !!FORMS[chars[i + 1]] && FORMS[chars[i + 1]][1] > 1;
    out.push(String.fromCodePoint(f[0] + (joinsPrev && joinsNext ? 3 : joinsNext ? 2 : joinsPrev ? 1 : 0)));
  }
  return out.reverse().join("");
}

// Arabic share card, served as /og-ar.png. The bundled OG font has no Arabic, so Noto Sans Arabic Bold (OFL) is loaded from src/fonts: it has every presentation-form glyph (Almarai lacks a quarter of them).
export async function GET() {
  const font = await readFile(join(process.cwd(), "src/fonts/NotoSansArabic-Bold.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0f1b33", color: "#fff", fontFamily: "Noto Sans Arabic" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG by Satori, not a page */}
        <img src={ogPhoto} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(270deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.3) 100%)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-end", width: "100%", padding: 72 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div style={{ fontSize: 38 }}>{shapeArabic(site.nameAr)}</div>
            <svg viewBox="0 0 40 40" width="80" height="80">
              <rect width="40" height="40" rx="10" fill="#0f1b33" />
              <path d="M20 8 31 31h-5l-6-13.5L14 31H9Z" fill="#d6ab55" />
              <path d="M14.5 26h11" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </div>
          {/* explicit lines: wrapping would put the reversed words in the wrong order */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 30 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
              <div style={{ fontSize: 76, lineHeight: 1.3 }}>{shapeArabic("شريك أعمالك")}</div>
              <div style={{ fontSize: 76, lineHeight: 1.3 }}>{shapeArabic("في السعودية")}</div>
            </div>
            {/* row-reverse: the first service sits on the right */}
            <div style={{ display: "flex", flexDirection: "row-reverse", gap: 14 }}>
              {services.map((s) => (
                <div key={s} style={{ display: "flex", fontSize: 28, color: "#d6ab55", border: "2px solid rgba(214,171,85,0.6)", borderRadius: 999, padding: "8px 26px 12px", background: "rgba(15,27,51,0.6)" }}>
                  {shapeArabic(s)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Noto Sans Arabic", data: font, weight: 700, style: "normal" }] },
  );
}
