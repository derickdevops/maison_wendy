import { ImageResponse } from "next/og";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#19382f",
        color: "#ffffff",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "serif",
        fontSize: 40,
      }}
    >
      m
    </div>,
    size,
  );
}
