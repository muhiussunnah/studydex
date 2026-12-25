"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { MenuLink } from "@/config/nav";
import { site } from "@/config/site";
import { Logo } from "@/components/ui/logo";
import { buttonVariants } from "@/components/ui/button";

export function MobileNav({ nav }: { nav: MenuLink[] }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!nodes || nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => {
      panelRef.current
        ?.querySelector<HTMLElement>('a[href], button:not([disabled])')
        ?.focus();
    }, 20);

    const trigger = triggerRef.current;
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pt-safe pb-safe fixed inset-0 z-[60] flex flex-col bg-background md:hidden"
          >
            <div className="container-page flex h-16 shrink-0 items-center justify-between">
              <Link href="/" onClick={() => setOpen(false)} aria-label="StudyDex home">
                <Logo />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Primary"
              className="container-page flex flex-1 flex-col gap-1 overflow-y-auto pt-4"
            >
              {nav.map((item) => (
                <Link
                  key={item.id}
                  href={item.url}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[56px] items-center justify-between border-b border-border py-3 font-display text-2xl font-medium transition-colors hover:text-link"
                >
                  {item.label}
                  {item.description && (
                    <span className="text-sm font-normal text-muted-foreground">
                      {item.description}
                    </span>
                  )}
                </Link>
              ))}

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href={site.cta.primary.href}
                  onClick={() => setOpen(false)}
                  className={buttonVariants({ variant: "primary", size: "lg", className: "w-full" })}
                >
                  {site.cta.primary.label}
                </Link>
                <Link
                  href={site.cta.secondary.href}
                  onClick={() => setOpen(false)}
                  className={buttonVariants({ variant: "outline", size: "lg", className: "w-full" })}
                >
                  {site.cta.secondary.label}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
