"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { trackingAllowed } from "@/lib/tracking";

const isPanel = (path: string) => /^\/(admin|login)(\/|$)/.test(path);

/** The public header, footer and mobile bar: left out on the admin and its login page. */
export function PublicOnly({ children }: { children: ReactNode }) {
  return isPanel(usePathname()) ? null : <>{children}</>;
}

/** The page frame: the admin gets the whole screen, public pages sit below the fixed header. */
export function MainFrame({ children }: { children: ReactNode }) {
  const panel = isPanel(usePathname());
  return (
    <main id="main" className={panel ? undefined : "pt-16"}>
      {children}
    </main>
  );
}

/** Analytics scripts run only for real visitors, never for the signed-in admin. */
export function TrackingGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);
  useEffect(() => setAllowed(trackingAllowed(pathname)), [pathname]);
  return allowed ? <>{children}</> : null;
}
