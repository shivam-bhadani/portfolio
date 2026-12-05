import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const monoSemiBold = await readFile(
  join(process.cwd(), "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-600-normal.woff"),
);

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1b1b1b",
          color: "#ffffff",
          fontFamily: "Plex Mono",
          fontSize: 124,
          fontWeight: 600,
          paddingBottom: 12,
        }}
      >
        s
      </div>
    ),
    { ...size, fonts: [{ name: "Plex Mono", data: monoSemiBold, weight: 600, style: "normal" }] },
  );
}
