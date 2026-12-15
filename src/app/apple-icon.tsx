import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 38, background: "#0A1628", border: "8px solid #FDB813", color: "#FFFFFF", fontFamily: "Arial", fontWeight: 800, position: "relative" }}>
      <div style={{ display: "flex", alignItems: "center", fontSize: 68, letterSpacing: -8 }}><span style={{ color: "#FFFFFF" }}>S</span><span style={{ color: "#FDB813", marginLeft: 2 }}>M</span></div>
      <div style={{ position: "absolute", right: 28, bottom: 24, width: 14, height: 14, borderRadius: 9999, background: "#E63946" }} />
    </div>,
    { ...size },
  );
}
