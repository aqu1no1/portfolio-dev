"use server";

import { headers } from "next/headers";
import { profile } from "@/data/profile";
import { contactMailto, contactSubject, HONEYPOT_FIELD, parseContact, type ContactResult } from "@/lib/contact";
import { allowContact } from "@/lib/contact-limit";

export async function sendContact(_prev: ContactResult, form: FormData): Promise<ContactResult> {
  if (form.get(HONEYPOT_FIELD)) return { status: "sent" };

  const { input, errors } = parseContact(form);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors, values: input };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || profile.email;
  if (!apiKey) return { status: "unconfigured", mailto: contactMailto(to, input) };

  const visitor = (await headers()).get("cf-connecting-ip") ?? "unknown";
  if (!allowContact(visitor)) return { status: "limited", values: input };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "aquino.dev <onboarding@resend.dev>",
        to: [to],
        reply_to: input.email,
        subject: contactSubject(input),
        text: `${input.message}\n\n— ${input.name} <${input.email}>`,
      }),
    });
    if (!res.ok) {
      console.error(`Resend: HTTP ${res.status}`, await res.text());
      return { status: "error" };
    }
    return { status: "sent" };
  } catch (error) {
    console.error("Resend:", error);
    return { status: "error" };
  }
}
