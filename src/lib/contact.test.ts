import { describe, expect, it } from "vitest";
import { contactMailto, contactSubject, parseContact } from "./contact";

function form(values: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

describe("parseContact", () => {
  it("accepts a valid message and trims the fields", () => {
    const { input, errors } = parseContact(
      form({ topic: "job", name: "  Ana ", email: "ana@example.com ", message: "Hello, let's talk about a role." }),
    );
    expect(errors).toEqual({});
    expect(input).toEqual({ topic: "job", name: "Ana", email: "ana@example.com", message: "Hello, let's talk about a role." });
  });

  it("flags empty name, bad e-mail and short message", () => {
    const { errors } = parseContact(form({ topic: "hi", name: " ", email: "not-an-email", message: "hi" }));
    expect(errors).toEqual({ name: true, email: true, message: true });
  });

  it("falls back to 'hi' for an unknown topic", () => {
    expect(parseContact(form({ topic: "spam" })).input.topic).toBe("hi");
  });
});

describe("contactMailto", () => {
  it("builds an encoded mailto link with subject and signature", () => {
    const input = { topic: "freelance" as const, name: "Ana", email: "ana@example.com", message: "Oi & tudo bem?" };
    expect(contactSubject(input)).toBe("[Aquino DEV] Freelance project — Ana");
    const url = contactMailto("me@example.com", input);
    expect(url.startsWith("mailto:me@example.com?subject=")).toBe(true);
    expect(decodeURIComponent(url.split("&body=")[1])).toBe("Oi & tudo bem?\n\nAna <ana@example.com>");
  });
});
