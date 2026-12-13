import { ImageResponse } from "next/og";
import { WrappedMark } from "../components/Art";
export const size = { width: 1200, height: 630 },
  alt = "Placement Wrapped 2026 · Your placement season, recapped";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "#baa4e9",
        color: "#222",
        padding: 64,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28 }}>
        <WrappedMark /> PLACEMENT WRAPPED / YEARBOOK SERIES
      </div>
      <div
        style={{
          fontSize: 100,
          lineHeight: 1,
          fontWeight: 700,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <span>Your placement</span>
        <span>season, wrapped.</span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "2px solid #222",
          paddingTop: 18,
          fontSize: 28,
        }}
      >
        <span>Your personal placement field notes</span>
        <b>VOL. 2026</b>
      </div>
    </div>,
    size,
  );
}
