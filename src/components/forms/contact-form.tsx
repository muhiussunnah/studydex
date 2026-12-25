"use client";

import { useActionState, useEffect, useRef } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { contactAction, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Honeypot } from "./honeypot";
import { cn } from "@/lib/utils";

const initial: FormState = { status: "idle" };

const fieldBase =
  "w-full rounded-[--radius] border border-border bg-surface-1 px-4 py-3 text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-[color:var(--ring)]";

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="text-sm text-red-500 dark:text-red-400">
      {msg}
    </p>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(contactAction, initial);
  const formRef = useRef<HTMLFormElement>(null);
  const mountedAt = useRef<number>(0);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="flex items-center gap-3 rounded-2xl border border-accent/30 bg-accent/10 p-6"
      >
        <CheckCircle2 className="h-6 w-6 shrink-0 text-link" aria-hidden="true" />
        <div>
          <p className="font-medium">Message sent</p>
          <p className="text-sm text-muted-foreground">{state.message}</p>
        </div>
      </div>
    );
  }

  const fe = state.fieldErrors ?? {};

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={() => {
        const el = formRef.current?.querySelector<HTMLInputElement>("[data-elapsed]");
        if (el && mountedAt.current) el.value = String(Date.now() - mountedAt.current);
      }}
      noValidate
      className="flex flex-col gap-5"
    >
      {state.status === "error" && !Object.values(fe).some(Boolean) && (
        <p className="rounded-[--radius] border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
          {state.message}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={fe.name ? true : undefined}
            aria-describedby={fe.name ? "err-name" : undefined}
            className={cn(fieldBase)}
          />
          <FieldError id="err-name" msg={fe.name} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            aria-invalid={fe.email ? true : undefined}
            aria-describedby={fe.email ? "err-email" : undefined}
            className={cn(fieldBase)}
          />
          <FieldError id="err-email" msg={fe.email} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="subject" className="text-sm font-medium">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          aria-invalid={fe.subject ? true : undefined}
          aria-describedby={fe.subject ? "err-subject" : undefined}
          className={cn(fieldBase)}
        />
        <FieldError id="err-subject" msg={fe.subject} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          aria-invalid={fe.message ? true : undefined}
          aria-describedby={fe.message ? "err-message" : undefined}
          className={cn(fieldBase, "resize-y")}
        />
        <FieldError id="err-message" msg={fe.message} />
      </div>

      <Honeypot />

      <Button type="submit" size="lg" disabled={pending} className="self-start">
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          "Send message"
        )}
      </Button>
    </form>
  );
}
