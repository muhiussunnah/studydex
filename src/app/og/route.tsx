import { ImageResponse } from "next/og";

export const runtime = "nodejs";

/**
 * Dynamic Open Graph image (1200×630) generated at request/build time via
 * next/og. Pass ?title= and ?eyebrow= to customize per page (used by the blog).
 */
export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title =
    (searchParams.get("title") || "Index your memory. Master anything.").slice(0, 120);
  const eyebrow = (searchParams.get("eyebrow") || "StudyDex").slice(0, 48);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0b",
          backgroundImage:
            "radial-gradient(900px 500px at 80% -10%, rgba(251,144,5,0.22), transparent)",
          padding: "72px",
          color: "#f4f4f3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#fb9005",
              color: "#1a1205",
              fontSize: 34,
              fontWeight: 800,
            }}
          >
            S
          </div>
          <span style={{ fontSize: 34, fontWeight: 600 }}>StudyDex</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span
            style={{
              fontSize: 24,
              color: "#fb9005",
              letterSpacing: 3,
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            {eyebrow}
          </span>
          <span
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.05,
              maxWidth: 960,
              letterSpacing: -1,
            }}
          >
            {title}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#a1a19a",
          }}
        >
          <span>studydex.io</span>
          <span>Flashcards · Spaced repetition · AI</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
