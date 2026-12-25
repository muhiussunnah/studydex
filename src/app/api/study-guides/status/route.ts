import { NextResponse } from "next/server";
import { DEFAULT_SCHEDULE, rampStatus } from "@/lib/schedule";
import { getLiveGuides, totalGuidesOnDisk } from "@/lib/study-guides";

export const dynamic = "force-dynamic";

/**
 * Publish-ramp status: how many guides exist, how many are live right now, and
 * where the 100/day (+10%) drip stands today. Read-only, no secrets.
 */
export function GET() {
  const onDisk = totalGuidesOnDisk();
  const live = getLiveGuides().length;
  const status = rampStatus(onDisk, DEFAULT_SCHEDULE);

  return NextResponse.json(
    {
      guidesOnDisk: onDisk,
      guidesLive: live,
      guidesPending: Math.max(0, onDisk - live),
      ramp: status,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
