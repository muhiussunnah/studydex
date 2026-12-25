import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="accent-glow pointer-events-none absolute inset-x-0 top-0 h-72"
        aria-hidden="true"
      />
      <div
        className="bg-grid fade-mask-b pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />
      <div className="container-page relative py-14 sm:py-20">
        {crumbs && crumbs.length > 0 && <Breadcrumbs items={crumbs} />}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="text-display mt-3 max-w-3xl font-display font-semibold">
          {title}
        </h1>
        {description && (
          <p className="text-lead mt-5 max-w-2xl text-muted-foreground">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
