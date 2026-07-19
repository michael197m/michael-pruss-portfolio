import { ImageResponse } from "next/og";

export const alt = "Michael Pruss — Senior Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f2eee5", color: "#20211f", padding: "68px 76px", fontFamily: "Georgia, serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "Arial, sans-serif", fontSize: 20, letterSpacing: 2, textTransform: "uppercase" }}>
        <span>Michael Pruss</span><span style={{ color: "#c45b32" }}>Senior Software Engineer</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 70 }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 78, lineHeight: 1.02, letterSpacing: -3, maxWidth: 800 }}>
          <span>Systems that stay</span><span style={{ color: "#c45b32", fontStyle: "italic" }}>composed under pressure.</span>
        </div>
        <div style={{ width: 190, height: 190, border: "1px solid #c45b32", borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 80, height: 80, border: "1px solid #20211f", borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>MP</div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Arial, sans-serif", fontSize: 18, color: "#69675f" }}>
        <span>Backend · Distributed systems · Reliability</span><span>Ottawa, Canada</span>
      </div>
    </div>,
    size,
  );
}
