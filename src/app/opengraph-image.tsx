import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at top, rgba(99,102,241,0.18), transparent 60%), linear-gradient(135deg, #0f172a, #020617)",
          color: "white",
          fontFamily: '"Geist", "Inter", "Helvetica Neue", sans-serif',
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div
            style={{
              borderRadius: "12px",
              background:
                "linear-gradient(135deg, rgba(99,102,241,0.9), rgba(56,189,248,0.9))",
              padding: "12px 20px",
              textTransform: "uppercase",
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "0.3em",
            }}
          >
            Agentic
          </div>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 500,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            Operations OS
          </div>
        </div>
        <div
          style={{
            maxWidth: "960px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <h1
            style={{
              fontSize: "76px",
              lineHeight: 1.1,
              fontWeight: 700,
              marginBottom: "24px",
            }}
          >
            Orchestrate autonomous workflows with human-grade safeguards.
          </h1>
          <p
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              color: "rgba(255,255,255,0.72)",
              maxWidth: "820px",
            }}
          >
            Design, observe, and scale AI agents with adaptive automation,
            visual orchestration, and enterprise observability.
          </p>
        </div>
        <div
          style={{
            display: "flex",
            gap: "48px",
            fontSize: "22px",
            color: "rgba(255,255,255,0.65)",
          }}
        >
          <div>Launch in under an hour</div>
          <div>30+ native integrations</div>
          <div>Enterprise guardrails</div>
        </div>
      </div>
    ),
    size,
  );
}
