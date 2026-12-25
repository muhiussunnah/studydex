import Link from "next/link";
import { site } from "@/config/site";
import { buttonVariants } from "@/components/ui/button";

/**
 * Mobile-only action bar (<768px). Intentionally NOT a call/directions bar —
 * this is a web app, so the two actions are Start free + Log in.
 */
export function BottomBar() {
  return (
    <div className="sd-bottombar pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 backdrop-blur-lg md:hidden">
      <div className="container-page flex items-center gap-3 py-2">
        <Link
          href={site.cta.primary.href}
          className={buttonVariants({ variant: "primary", size: "md", className: "h-11 flex-1" })}
        >
          {site.cta.primary.label}
        </Link>
        <Link
          href={site.cta.secondary.href}
          className={buttonVariants({ variant: "outline", size: "md", className: "h-11 flex-1" })}
        >
          {site.cta.secondary.label}
        </Link>
      </div>
    </div>
  );
}
