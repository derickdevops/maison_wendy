import { ImageResponse } from "next/og";
export const alt = "Maison Wendy - The Pleasure of Gathering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "#19382f",
        color: "white",
        padding: 90,
        justifyContent: "center",
      }}
    >
      <div style={{ fontSize: 23, marginBottom: 30 }}>
        THE PLEASURE OF GATHERING
      </div>
      <div style={{ fontSize: 100, fontFamily: "serif" }}>Maison Wendy</div>
      <div style={{ fontSize: 30, marginTop: 25 }}>
        Good food. Unhurried moments.
      </div>
    </div>,
    size,
  );
}
