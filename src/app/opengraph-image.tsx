import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "satustudio.id, jasa pembuatan website rapi dan ramah SEO";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "brand", "logo-512.png"),
  );
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#FFFFFF",
          color: "#141917",
          fontFamily: "sans-serif",
          borderBottom: "18px solid #3E6256",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <img
            src={logoSrc}
            alt="satustudio.id logo"
            width={72}
            height={72}
            style={{ width: "72px", height: "72px" }}
          />
          <span
            style={{
              fontSize: "34px",
              fontWeight: 600,
              letterSpacing: "-0.03em",
            }}
          >
            satustudio.id
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 600,
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
              maxWidth: "920px",
            }}
          >
            Website bisnis rapi, cepat, dan siap dicari di Google.
          </div>
          <div style={{ fontSize: "26px", color: "#4A524E", maxWidth: "800px" }}>
            Landing page, company profile, dan web kustom berbasis Next.js.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
