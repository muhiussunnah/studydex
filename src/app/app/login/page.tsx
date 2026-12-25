import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { buttonVariants } from "@/components/ui/button";

// Visual stub only — no authentication backend is wired up yet.
export const metadata: Metadata = buildMetadata({
  title: "Log in",
  description: "Log in to StudyDex.",
  path: "/app/login",
  noIndex: true,
});

const fieldBase =
  "w-full rounded-[--radius] border border-border bg-surface-1 px-4 py-3 text-foreground shadow-sm outline-none transition-colors focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-[color:var(--ring)]";

export default function LoginPage() {
  return (
    <section className="section">
      <div className="container-page flex min-h-[60vh] items-center justify-center">
        <div className="card-surface w-full max-w-sm p-8">
          <h1 className="text-h3 font-display">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Log in to pick up where you left off.
          </p>

          {/* Placeholder form — auth backend is not implemented yet. */}
          <form className="mt-6 flex flex-col gap-4" aria-describedby="login-note">
            <div className="flex flex-col gap-2">
              <label htmlFor="login-email" className="text-sm font-medium">
                Email
              </label>
              <input id="login-email" name="email" type="email" autoComplete="email" className={fieldBase} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="login-password" className="text-sm font-medium">
                Password
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                className={fieldBase}
              />
            </div>
            <button type="button" className={buttonVariants({ variant: "primary", size: "lg" })} disabled>
              Log in
            </button>
          </form>

          <p id="login-note" className="mt-4 text-center text-xs text-muted-foreground">
            Accounts open soon.{" "}
            <Link href="/app" className="text-link underline-offset-4 hover:underline">
              Get early access
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
