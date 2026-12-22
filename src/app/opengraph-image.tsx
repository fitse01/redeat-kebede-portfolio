import { ImageResponse } from "next/og";

export const alt = "Redeat Kebede — Full-Stack Developer. Software that helps.";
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
          padding: 72,
          background: "radial-gradient(circle at 85% 0%, rgba(43,179,154,0.45), transparent 55%), #0F1F1C",
          color: "#F8F5EF",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, color: "#2BB39A", fontFamily: "monospace" }}>{"‹R/›"}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontStyle: "italic", fontFamily: "serif" }}>Redeat Kebede</div>
          <div style={{ fontSize: 40, color: "#AFC2BC", marginTop: 12 }}>Full-Stack Developer · Virginia, USA</div>
          <div style={{ fontSize: 34, color: "#F2A93B", marginTop: 28 }}>
            I build software that helps people.
          </div>
        </div>
        <div style={{ display: "flex", height: 4, width: "100%", background: "linear-gradient(90deg, #2BB39A, #F2A93B)" }} />
      </div>
    ),
    size,
  );
}
