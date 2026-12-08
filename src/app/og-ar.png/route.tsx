import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/site";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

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
      <div
        style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-end", padding: 80, background: "#0f1b33", color: "#fff", fontFamily: "Noto Sans Arabic" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ fontSize: 40 }}>{shapeArabic(site.nameAr)}</div>
          <svg viewBox="0 0 40 40" width="88" height="88">
            <rect width="40" height="40" rx="10" fill="#1a2b4d" />
            <path d="M20 8 31 31h-5l-6-13.5L14 31H9Z" fill="#d6ab55" />
            <path d="M14.5 26h11" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </div>
        {/* explicit lines: wrapping would put the reversed words in the wrong order */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 28 }}>
          <div style={{ fontSize: 84, lineHeight: 1.25 }}>{shapeArabic("تأسيس الشركات")}</div>
          <div style={{ fontSize: 84, lineHeight: 1.25, marginTop: -28 }}>{shapeArabic("في السعودية")}</div>
          <div style={{ fontSize: 34, color: "#d6ab55" }}>{shapeArabic("ترخيص الاستثمار · استشارات الأعمال · العقارات")}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Noto Sans Arabic", data: font, weight: 700, style: "normal" }] },
  );
}
