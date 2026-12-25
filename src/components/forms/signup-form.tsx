"use client";

import { useActionState, useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { signupAction, type FormState } from "@/app/actions";
import { buttonVariants } from "@/components/ui/button";
import { Honeypot } from "./honeypot";
import { cn } from "@/lib/utils";

const initial: FormState = { status: "idle" };

export function SignupForm({
  size = "md",
  className,
  cta = "Start free",
}: {
  size?: "md" | "lg";
  className?: string;
  cta?: string;
}) {
  const [state, formAction, pending] = useActionState(signupAction, initial);
  const formRef = useRef<HTMLFormElement>(null);
  const mountedAt = useRef<number>(0);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  if (state.status === "success") {
    return (
      <div
        className={cn(
          "flex items-center gap-3 rounded-[--radius] border border-accent/30 bg-accent/10 px-4 py-3 text-sm",
          className,
        )}
        role="status"
      >
        <CheckCircle2 className="h-5 w-5 shrink-0 text-link" aria-hidden="true" />
        <span className="font-medium">{state.message}</span>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={() => {
        const el = formRef.current?.querySelector<HTMLInputElement>("[data-elapsed]");
        if (el && mountedAt.current) el.value = String(Date.now() - mountedAt.current);
      }}
      noValidate
      className={cn("flex w-full flex-col gap-2", className)}
    >
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="signup-email" className="sr-only">
          Email address
        </label>
        <input
          id="signup-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="you@school.edu"
          aria-invalid={state.fieldErrors?.email ? true : undefined}
          aria-describedby={state.fieldErrors?.email ? "signup-error" : undefined}
          className={cn(
            "min-w-0 flex-1 rounded-[--radius] border border-border bg-surface-1 px-4 text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-[color:var(--ring)]",
            size === "lg" ? "h-12" : "h-11",
          )}
        />
        <Honeypot />
        <button
          type="submit"
          disabled={pending}
          className={buttonVariants({
            variant: "primary",
            size,
            className: "shrink-0",
          })}
        >
          {pending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <>
              {cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      {state.status === "error" && state.fieldErrors?.email ? (
        <p id="signup-error" className="px-1 text-sm text-red-500 dark:text-red-400">
          {state.fieldErrors.email}
        </p>
      ) : (
        <p className="px-1 text-xs text-muted-foreground">
          Free forever plan. No credit card. Cancel anytime.
        </p>
      )}
    </form>
  );
}
