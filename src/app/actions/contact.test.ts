import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({ headers: async () => new Headers({ "cf-connecting-ip": "203.0.113.1" }) }));

function form(extra: Record<string, string> = {}) {
  const data = new FormData();
  const values = { topic: "hi", name: "Ana", email: "ana@example.com", message: "Hello, nice portfolio!", ...extra };
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

const idle = { status: "idle" } as const;
const send = vi.fn(async () => new Response("{}", { status: 200 }));

async function loadAction() {
  vi.resetModules();
  return (await import("./contact")).sendContact;
}

beforeEach(() => {
  send.mockClear();
  vi.stubGlobal("fetch", send);
  vi.stubEnv("RESEND_API_KEY", "test-key");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("sendContact", () => {
  it("drops a filled honeypot but answers as sent", async () => {
    const sendContact = await loadAction();
    expect(await sendContact(idle, form({ contact_extra: "spam" }))).toEqual({ status: "sent" });
    expect(send).not.toHaveBeenCalled();
  });

  it("stops at the visitor limit and returns what was typed", async () => {
    const sendContact = await loadAction();
    for (let i = 0; i < 3; i++) expect(await sendContact(idle, form())).toEqual({ status: "sent" });
    expect(await sendContact(idle, form())).toMatchObject({ status: "limited", values: { message: "Hello, nice portfolio!" } });
    expect(send).toHaveBeenCalledTimes(3);
  });

  it("does not spend attempts on invalid fields", async () => {
    const sendContact = await loadAction();
    for (let i = 0; i < 5; i++) await sendContact(idle, form({ email: "invalid" }));
    expect(await sendContact(idle, form())).toEqual({ status: "sent" });
  });
});
