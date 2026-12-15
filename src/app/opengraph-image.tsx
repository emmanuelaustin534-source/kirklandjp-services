import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} - ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Dynamic Open Graph image: black and gold, generated at build time. No photo needed. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "radial-gradient(circle at 50% 35%, #2a2214 0%, #0b0b0d 55%, #050505 100%)",
          color: "#F5F1E8",
          fontFamily: "Georgia, serif",
          textAlign: "center",
          padding: "0 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 12, color: "#C9A55C", textTransform: "uppercase" }}>
          {site.name}
        </div>
        <div style={{ display: "flex", width: 160, height: 2, background: "#C9A55C", margin: "36px 0" }} />
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.1, maxWidth: 980 }}>{site.tagline}</div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 36, color: "#A8A29E" }}>
          Airport transfers and private chauffeur across California
        </div>
      </div>
    ),
    size,
  );
}
