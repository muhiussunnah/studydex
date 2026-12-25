"use client";

import { useEffect } from "react";
import { trackingAllowed } from "@/lib/tracking";

/** Counts one on-site view of an article (shown in the admin). Never for the signed-in admin. */
export function ViewBeacon({ path }: { path: string }) {
  useEffect(() => {
    if (!trackingAllowed(path)) return;
    fetch("/api/views", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: path }),
      keepalive: true,
    }).catch(() => {});
  }, [path]);
  return null;
}
