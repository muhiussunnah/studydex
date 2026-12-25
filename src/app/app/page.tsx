import type { Metadata } from "next";
import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SignupForm } from "@/components/forms/signup-form";

// The product app itself is not built yet — this is an honest auth-gate stub.
export const metadata: Metadata = buildMetadata({
  title: "Your Study Space",
  description: "Sign in or create a free StudyDex account.",
  path: "/app",
  noIndex: true,
});

export default function AppGatePage() {
  return (
    <section className="section">
      <div className="container-page flex min-h-[60vh] items-center justify-center">
        <div className="card-surface w-full max-w-md p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-link">
            <Sparkles className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="text-h2 mt-6 font-display">Your study space is almost ready.</h1>
          <p className="mt-3 text-muted-foreground">
            The StudyDex app is in active development. Drop your email to claim your
            spot — we&rsquo;ll let you in the moment it opens.
          </p>
          <div className="mt-6 text-left">
            <SignupForm size="lg" cta="Get early access" />
          </div>
          <p className="mt-6 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Already have an account?{" "}
            <Link href="/app/login" className="font-medium text-link underline-offset-4 hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
