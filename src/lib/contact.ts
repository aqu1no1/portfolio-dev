export const contactTopics = ["job", "freelance", "hi"] as const;

export type ContactTopic = (typeof contactTopics)[number];

export type ContactInput = { topic: ContactTopic; name: string; email: string; message: string };

export type ContactField = "name" | "email" | "message";

export type ContactErrors = Partial<Record<ContactField, true>>;

export type ContactResult =
  | { status: "idle" }
  | { status: "sent" }
  | { status: "invalid"; errors: ContactErrors; values: ContactInput }
  | { status: "limited"; values: ContactInput }
  | { status: "unconfigured"; mailto: string }
  | { status: "error" };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const HONEYPOT_FIELD = "contact_extra";
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 5000;

const topicSubject: Record<ContactTopic, string> = {
  job: "Job opportunity",
  freelance: "Freelance project",
  hi: "Just saying hi",
};

function text(value: FormDataEntryValue | null, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function parseContact(form: FormData): { input: ContactInput; errors: ContactErrors } {
  const rawTopic = text(form.get("topic"), 20);
  const topic = (contactTopics as readonly string[]).includes(rawTopic) ? (rawTopic as ContactTopic) : "hi";
  const input = {
    topic,
    name: text(form.get("name"), 120),
    email: text(form.get("email"), 200),
    message: text(form.get("message"), MESSAGE_MAX),
  };
  const errors: ContactErrors = {};
  if (!input.name) errors.name = true;
  if (!EMAIL.test(input.email)) errors.email = true;
  if (input.message.length < MESSAGE_MIN) errors.message = true;
  return { input, errors };
}

export function contactSubject(input: ContactInput) {
  return `[aquino.dev] ${topicSubject[input.topic]} — ${input.name}`;
}

export function contactMailto(to: string, input: ContactInput) {
  const body = `${input.message}\n\n${input.name} <${input.email}>`;
  return `mailto:${to}?subject=${encodeURIComponent(contactSubject(input))}&body=${encodeURIComponent(body)}`;
}
