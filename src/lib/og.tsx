import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BrandMark } from "@/components/BrandMark";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const fontFile = (pkg: string, file: string) => readFile(join(process.cwd(), "node_modules/@fontsource", pkg, "files", file));

const [sansRegular, sansSemiBold, monoSemiBold] = await Promise.all([
  fontFile("ibm-plex-sans", "ibm-plex-sans-latin-400-normal.woff"),
  fontFile("ibm-plex-sans", "ibm-plex-sans-latin-600-normal.woff"),
  fontFile("ibm-plex-mono", "ibm-plex-mono-latin-600-normal.woff"),
]);

const ink = "#1b1b1b";
const muted = "#5f5f5f";
const rule = "#e4e4e4";
const paper = "#ffffff";
const brand = "#1f4fd1";

type OgCard = {
  label: string;
  kicker?: string;
  title: string;
  titleSize: number;
  subtitle?: string;
  footerLeft: string;
  footerRight: string;
};

export function renderOg({ label, kicker, title, titleSize, subtitle, footerLeft, footerRight }: OgCard) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "64px 72px",
          background: paper,
          color: ink,
          fontFamily: "Plex Sans",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 24,
            borderBottom: `2px solid ${ink}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <BrandMark color={brand} height={34} />
            <span style={{ fontFamily: "Plex Mono", fontSize: 32, fontWeight: 600 }}>shivam</span>
          </div>
          <span style={{ fontSize: 24, color: muted }}>{label}</span>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          {kicker ? <div style={{ fontSize: 24, color: muted, marginBottom: 20 }}>{kicker}</div> : null}
          <div
            style={{
              fontSize: titleSize,
              lineHeight: 1.18,
              fontWeight: 600,
              letterSpacing: -titleSize * 0.015,
              lineClamp: 3,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ marginTop: 20, fontSize: 28, lineHeight: 1.4, color: muted, maxWidth: 900 }}>{subtitle}</div>
          ) : null}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            paddingTop: 20,
            borderTop: `1px solid ${rule}`,
            fontSize: 24,
            color: muted,
          }}
        >
          <span>{footerLeft}</span>
          <span>{footerRight}</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Plex Sans", data: sansRegular, weight: 400, style: "normal" },
        { name: "Plex Sans", data: sansSemiBold, weight: 600, style: "normal" },
        { name: "Plex Mono", data: monoSemiBold, weight: 600, style: "normal" },
      ],
    },
  );
}
