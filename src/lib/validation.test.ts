import { describe, expect, it } from "vitest";
import { contactSchema, signupSchema } from "./validation";

describe("signupSchema", () => {
  it("accepts a valid email and normalizes case", () => {
    const result = signupSchema.safeParse({ email: "Student@School.EDU" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.email).toBe("student@school.edu");
  });
  it("rejects an invalid email", () => {
    expect(signupSchema.safeParse({ email: "nope" }).success).toBe(false);
  });
  it("allows an empty honeypot but rejects a filled one", () => {
    expect(signupSchema.safeParse({ email: "a@b.com", company: "" }).success).toBe(true);
    expect(signupSchema.safeParse({ email: "a@b.com", company: "bot" }).success).toBe(false);
  });
});

describe("contactSchema", () => {
  it("requires a message of reasonable length", () => {
    const base = { name: "Ada", email: "ada@x.com", subject: "Hi" };
    expect(contactSchema.safeParse({ ...base, message: "too short" }).success).toBe(false);
    expect(
      contactSchema.safeParse({ ...base, message: "This is a long enough message." })
        .success,
    ).toBe(true);
  });
});
