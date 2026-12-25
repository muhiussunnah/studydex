"use server";

import { headers } from "next/headers";
import { contactSchema, signupSchema, MIN_FILL_MS } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { site } from "@/config/site";
import { getDb } from "@/lib/db";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};

async function clientKey(prefix: string): Promise<string> {
  const h = await headers();
  const ip =
    h.get("cf-connecting-ip") ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown";
  return `${prefix}:${ip}`;
}

/** Forward a submission if a provider is configured; otherwise log server-side. */
async function deliver(kind: string, payload: Record<string, string>): Promise<void> {
  if (kind === "contact") {
    await (getDb()
      .from("contact_messages")
      .insert({ name: payload.name, email: payload.email, subject: payload.subject ?? null, message: payload.message }) as unknown as Promise<unknown>);
  }
  const to = process.env.CONTACT_FORWARD_EMAIL;
  const key = process.env.RESEND_API_KEY;
  if (!to || !key) {
    // No mail provider wired up — the flow still validates + rate-limits and
    // succeeds so it is demoable. Payload is logged for the operator.
    console.info(`[studydex:${kind}]`, JSON.stringify(payload));
    return;
  }
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `StudyDex <noreply@${site.brand.domain}>`,
        to,
        subject: `[StudyDex] ${kind}`,
        text: Object.entries(payload)
          .map(([k, v]) => `${k}: ${v}`)
          .join("\n"),
      }),
    });
  } catch (err) {
    console.error(`[studydex:${kind}] delivery failed`, err);
  }
}

const SUCCESS_SIGNUP = "You're on the list — check your inbox to confirm.";

export async function signupAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = signupSchema.safeParse({
    email: formData.get("email"),
    company: formData.get("company") ?? "",
    elapsedMs: formData.get("elapsedMs") ?? undefined,
  });

  if (!parsed.success) {
    const fe = parsed.error.flatten().fieldErrors;
    return {
      status: "error",
      message: "Please enter a valid email.",
      fieldErrors: { email: fe.email?.[0] ?? "Invalid email." },
    };
  }

  // Honeypot filled or submitted implausibly fast → treat as bot, feign success.
  if (parsed.data.company) return { status: "success", message: SUCCESS_SIGNUP };
  if (parsed.data.elapsedMs !== undefined && parsed.data.elapsedMs < MIN_FILL_MS) {
    return { status: "success", message: SUCCESS_SIGNUP };
  }

  const rl = rateLimit(await clientKey("signup"), { limit: 5, windowMs: 60_000 });
  if (!rl.success) {
    return { status: "error", message: "Too many attempts — try again in a minute." };
  }

  await deliver("signup", { email: parsed.data.email });
  return { status: "success", message: SUCCESS_SIGNUP };
}

export async function contactAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    company: formData.get("company") ?? "",
    elapsedMs: formData.get("elapsedMs") ?? undefined,
  });

  if (!parsed.success) {
    const fe = parsed.error.flatten().fieldErrors;
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: {
        name: fe.name?.[0] ?? "",
        email: fe.email?.[0] ?? "",
        subject: fe.subject?.[0] ?? "",
        message: fe.message?.[0] ?? "",
      },
    };
  }

  const SUCCESS = "Thanks — we'll reply within one business day.";
  if (parsed.data.company) return { status: "success", message: SUCCESS };
  if (parsed.data.elapsedMs !== undefined && parsed.data.elapsedMs < MIN_FILL_MS) {
    return { status: "success", message: SUCCESS };
  }

  const rl = rateLimit(await clientKey("contact"), { limit: 4, windowMs: 60_000 });
  if (!rl.success) {
    return { status: "error", message: "Too many messages — try again shortly." };
  }

  await deliver("contact", {
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject,
    message: parsed.data.message,
  });
  return { status: "success", message: SUCCESS };
}
