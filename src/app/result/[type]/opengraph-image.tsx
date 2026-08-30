import { ImageResponse } from "next/og";
import { results } from "@/data/results";
import type { MbtiType } from "@/types/result";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function isMbtiType(value: string): value is MbtiType {
  return value in results;
}

export default async function Image({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const content = isMbtiType(type) ? results[type] : results.INFP;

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
          backgroundColor: content.themeColor,
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, letterSpacing: 4, opacity: 0.85 }}>
          마이타입
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 40, letterSpacing: 8, opacity: 0.85 }}>
            {content.type}
          </div>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 700, marginTop: 12 }}>
            {content.nickname}
          </div>
          <div style={{ display: "flex", fontSize: 34, marginTop: 20, opacity: 0.9, maxWidth: 980 }}>
            {content.summary}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
