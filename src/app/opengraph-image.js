import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ClearForm — Understand any form, in your language";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          background:
            "linear-gradient(135deg, #4f46e5 0%, #6366f1 50%, #818cf8 100%)",
          padding: 80,
          fontFamily: "sans-serif",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            background: "rgba(255,255,255,0.15)",
            padding: "12px 20px",
            borderRadius: 16,
          }}
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          <span style={{ fontSize: 32, fontWeight: 700 }}>ClearForm</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            Understand any form,
          </div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
              color: "#fde68a",
            }}
          >
            in your language.
          </div>
          <div
            style={{
              fontSize: 28,
              opacity: 0.9,
              marginTop: 16,
              maxWidth: 900,
              lineHeight: 1.4,
            }}
          >
            Upload or photograph a government form and get a plain-language,
            step-by-step guide. 12+ languages.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
