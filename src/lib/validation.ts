import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Enter your email.")
  .email("Enter a valid email address.")
  .max(254);

/**
 * Honeypot: a field named `company` that is visually hidden. Humans leave it
 * empty; bots fill it. `.max(0)` accepts "" and rejects any content.
 * `elapsedMs`: milliseconds since the form mounted — submissions faster than a
 * human could type are treated as bots (checked in the server action).
 */
const antiBot = {
  company: z.string().max(0, "Rejected.").optional(),
  elapsedMs: z.coerce.number().min(0).optional(),
};

export const signupSchema = z.object({
  email: emailSchema,
  ...antiBot,
});

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Tell us your name.").max(120),
  email: emailSchema,
  subject: z.string().trim().min(1, "Add a subject.").max(160),
  message: z
    .string()
    .trim()
    .min(10, "A little more detail helps us help you.")
    .max(4000),
  ...antiBot,
});

export type SignupInput = z.infer<typeof signupSchema>;
export type ContactInput = z.infer<typeof contactSchema>;

/** Minimum realistic fill time; anything faster is treated as automated. */
export const MIN_FILL_MS = 1200;
