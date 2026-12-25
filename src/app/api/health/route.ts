import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/** Lightweight liveness endpoint for uptime monitors and deploy smoke tests. */
export function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "studydex",
      timestamp: new Date().toISOString(),
      uptime: Math.round(process.uptime()),
    },
    {
      headers: { "Cache-Control": "no-store" },
    },
  );
}
