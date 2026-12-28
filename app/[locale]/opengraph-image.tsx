import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { CSSProperties } from "react";
import { getDictionary, isLocale, localeDir, locales, type Locale } from "@/content/translations";

/** Open Graph image, generated per language at build time (static PNG). */
export const alt = "handy AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const fontDir = join(process.cwd(), "node_modules/@fontsource/heebo/files");

/**
 * The OG renderer (Satori) has no bidi support, so Hebrew would come out
 * mirrored. We lay each line out word by word: Hebrew words get their letters
 * reversed and the words are placed right-to-left. Numbers/Latin stay as-is.
 */
function Line({ text, dir, style }: { text: string; dir: "rtl" | "ltr"; style: CSSProperties }) {
  const words = text.split(" ").filter(Boolean);
  const isHebrew = (w: string) => /[֐-׿]/.test(w);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        flexDirection: dir === "rtl" ? "row-reverse" : "row",
        columnGap: "0.28em",
        ...style,
      }}
    >
      {words.map((w, i) => (
        <span key={i}>{dir === "rtl" && isHebrew(w) ? [...w].reverse().join("") : w}</span>
      ))}
    </div>
  );
}

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "he";
  const t = getDictionary(locale).meta;
  const dir = localeDir[locale];
  const align = dir === "rtl" ? "flex-end" : "flex-start";

  const [heBold, heRegular, latinBold, latinRegular] = await Promise.all([
    readFile(join(fontDir, "heebo-hebrew-800-normal.woff")),
    readFile(join(fontDir, "heebo-hebrew-400-normal.woff")),
    readFile(join(fontDir, "heebo-latin-800-normal.woff")),
    readFile(join(fontDir, "heebo-latin-400-normal.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: align,
          padding: "72px 80px",
          background: "linear-gradient(160deg, #e3f1ee 0%, #f6f7f5 55%)",
          color: "#11201e",
          fontFamily: "HeeboLatin, HeeboHebrew",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#0f766e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9v11h14V9" />
              <path d="m9.5 14 1.8 1.8L15 12" />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 800 }}>
            handy&nbsp;<span style={{ color: "#0f766e" }}>AI</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: align, gap: 8 }}>
          <Line text={t.ogTitle} dir={dir} style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.15, justifyContent: "flex-start" }} />
          <Line text={t.ogSubtitle} dir={dir} style={{ fontSize: 68, fontWeight: 800, color: "#0f766e", justifyContent: "flex-start" }} />
        </div>

        <div
          style={{
            display: "flex",
            padding: "14px 28px",
            borderRadius: 999,
            background: "#ffffff",
            border: "2px solid #d9e1de",
            fontSize: 32,
          }}
        >
          <Line text={t.ogPrice} dir={dir} style={{}} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "HeeboHebrew", data: heBold, weight: 800, style: "normal" },
        { name: "HeeboLatin", data: latinBold, weight: 800, style: "normal" },
        { name: "HeeboHebrew", data: heRegular, weight: 400, style: "normal" },
        { name: "HeeboLatin", data: latinRegular, weight: 400, style: "normal" },
      ],
    },
  );
}
