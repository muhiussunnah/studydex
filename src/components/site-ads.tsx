"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { deviceClass, unitMatchesPath } from "@/lib/ad-placements";
import { trackingAllowed } from "@/lib/tracking";

export type PublicAdUnit = {
  id: string;
  placement: string;
  width: number;
  height: number;
  device: string;
  pages: string;
  page_filter: string | null;
  loading: string;
  /** Script specs: only sent for sitewide_script units. */
  scripts?: Array<{ src?: string; inline?: string; attrs?: Record<string, string | boolean> }>;
};

/** True once mounted, for visitors who should see ads (not the signed-in admin). */
function useAdsAllowed() {
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);
  useEffect(() => setAllowed(trackingAllowed(pathname)), [pathname]);
  return allowed;
}

function Frame({ unit }: { unit: PublicAdUnit }) {
  return (
    <div className={`sd-ad ${deviceClass(unit.device)}`}>
      <iframe
        title="Advertisement"
        src={`/ads/u/${unit.id}`}
        width={unit.width}
        height={unit.height}
        loading={unit.loading === "eager" && unit.device === "all" ? "eager" : "lazy"}
        referrerPolicy="no-referrer-when-downgrade"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        scrolling="no"
      />
    </div>
  );
}

/** Header strip / footer strip: chosen per path in the browser, so cached pages stay static. */
export function SiteAdStrip({ units, placement }: { units: PublicAdUnit[]; placement: string }) {
  const pathname = usePathname();
  const allowed = useAdsAllowed();
  if (!allowed) return null;
  const list = units.filter((u) => u.placement === placement && unitMatchesPath(u, pathname));
  if (!list.length) return null;
  return (
    <div className="container-page">
      {list.map((u) => (
        <Frame key={u.id} unit={u} />
      ))}
    </div>
  );
}

export function SiteStickyAd({ units }: { units: PublicAdUnit[] }) {
  const pathname = usePathname();
  const allowed = useAdsAllowed();
  const [closed, setClosed] = useState(false);
  if (!allowed || closed) return null;
  const unit = units.find((u) => u.placement === "sticky_bottom" && unitMatchesPath(u, pathname));
  if (!unit) return null;
  return (
    <div className={`sd-ad-sticky ${deviceClass(unit.device)}`}>
      <button type="button" aria-label="Close ad" onClick={() => setClosed(true)}>
        <X className="size-3.5" aria-hidden="true" />
      </button>
      <Frame unit={{ ...unit, device: "all" }} />
    </div>
  );
}

/** Sitewide scripts (Social Bar). Each loads once per page view, never for the signed-in admin. */
export function SiteAdScripts({ units }: { units: PublicAdUnit[] }) {
  const pathname = usePathname();
  const allowed = useAdsAllowed();

  useEffect(() => {
    if (!allowed) return;
    const w = window as unknown as { __sdAdScripts?: Set<string> };
    w.__sdAdScripts ??= new Set();
    const loaded = w.__sdAdScripts;
    const mobile = window.matchMedia("(max-width: 767.98px)").matches;
    for (const unit of units) {
      if (unit.placement !== "sitewide_script" || loaded.has(unit.id)) continue;
      if (!unitMatchesPath(unit, pathname)) continue;
      if ((unit.device === "desktop" && mobile) || (unit.device === "mobile" && !mobile)) continue;
      loaded.add(unit.id);
      for (const spec of unit.scripts ?? []) {
        const el = document.createElement("script");
        for (const [k, v] of Object.entries(spec.attrs ?? {})) {
          if (v === true) el.setAttribute(k, "");
          else if (v) el.setAttribute(k, String(v));
        }
        el.setAttribute("data-cfasync", "false");
        if (spec.src) {
          el.src = spec.src;
          el.async = true;
        } else if (spec.inline) {
          el.text = spec.inline;
        }
        document.body.appendChild(el);
      }
    }
  }, [allowed, pathname, units]);

  return null;
}
