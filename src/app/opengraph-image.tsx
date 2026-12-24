import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.siteName} — ${profile.name}, Full Stack Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#000000",
          backgroundImage: "radial-gradient(circle at 85% 20%, rgba(88,166,255,0.25), transparent 45%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, fontFamily: "monospace" }}>
          Aquino<span style={{ color: "#58a6ff", marginLeft: 12 }}>DEV</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
            {profile.name}
            <span style={{ color: "#58a6ff" }}>.</span>
          </div>
          <div style={{ display: "flex", fontSize: 38, color: "#b4b4b4" }}>
            Full stack developer · from the database to the screen.
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26, fontFamily: "monospace", color: "#8a8a8a" }}>
          TypeScript · React · NestJS · PostgreSQL
        </div>
      </div>
    ),
    size,
  );
}
