"use client";

import { useActionState, useEffect, useState } from "react";
import { useLanguage } from "@/content/LanguageProvider";
import type { DictionaryKey } from "@/content/dictionary";
import { sendContact } from "@/app/actions/contact";
import { contactTopics, MESSAGE_MIN, type ContactResult, type ContactTopic } from "@/lib/contact";
import { SendIcon } from "@/components/ui/icons";

const topicLabels: Record<ContactTopic, { en: string; pt: string }> = {
  job: { en: "Job opportunity", pt: "Oportunidade de emprego" },
  freelance: { en: "Freelance project", pt: "Projeto freelance" },
  hi: { en: "Just saying hi", pt: "Só dar um oi" },
};

const fieldErrors: Record<"name" | "email" | "message", DictionaryKey> = {
  name: "errName",
  email: "errEmail",
  message: "errMessage",
};

const input =
  "w-full rounded-xl border border-line-strong bg-black px-4 py-3 text-[15px] text-ink outline-none transition-colors focus:border-accent aria-invalid:border-[#f87171]";

export function ContactForm() {
  const { t, l } = useLanguage();
  const [topic, setTopic] = useState<ContactTopic>("job");
  const [state, action, pending] = useActionState<ContactResult, FormData>(sendContact, { status: "idle" });
  const errors = !pending && state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" ? state.values : undefined;

  useEffect(() => {
    if (state.status === "unconfigured") window.location.href = state.mailto;
  }, [state]);

  const feedback =
    state.status === "sent" ? t.formSent : state.status === "error" ? t.formError : state.status === "unconfigured" ? t.formMailto : null;

  return (
    <form
      key={state.status === "invalid" ? JSON.stringify(values) : state.status}
      action={action}
      noValidate
      className="mt-6 flex w-full max-w-[705px] flex-col gap-5 rounded-[20px] border border-line-strong bg-surface p-8 text-left"
    >
      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="mb-3 p-0 font-mono text-xs text-muted">{t.formTopic}</legend>
        <input type="hidden" name="topic" value={topic} />
        <div className="flex flex-wrap gap-2">
          {contactTopics.map((id) => {
            const active = id === topic;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setTopic(id)}
                className={`min-h-[38px] cursor-pointer rounded-full border px-4 text-[13px] transition-colors ${
                  active ? "border-accent bg-accent text-black" : "border-line-strong bg-transparent text-text hover:border-muted"
                }`}
              >
                {l(topicLabels[id])}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-[13px] text-text">
          {t.formName}
          <input name="name" defaultValue={values?.name} autoComplete="name" required aria-invalid={errors.name} className={input} />
          {errors.name && <span className="text-xs text-[#f87171]">{t[fieldErrors.name]}</span>}
        </label>
        <label className="flex flex-col gap-2 text-[13px] text-text">
          {t.formEmail}
          <input name="email" type="email" defaultValue={values?.email} autoComplete="email" required aria-invalid={errors.email} className={input} />
          {errors.email && <span className="text-xs text-[#f87171]">{t[fieldErrors.email]}</span>}
        </label>
      </div>
      <label className="flex flex-col gap-2 text-[13px] text-text">
        {t.formMessage}
        <textarea name="message" defaultValue={values?.message} rows={5} required minLength={MESSAGE_MIN} aria-invalid={errors.message} className={`${input} resize-y`} />
        {errors.message && <span className="text-xs text-[#f87171]">{t[fieldErrors.message]}</span>}
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <span aria-live="polite" className={`text-xs ${state.status === "error" ? "text-[#f87171]" : feedback ? "text-live" : "text-faint"}`}>
          {feedback ?? t.formNote}
        </span>
        <button
          type="submit"
          disabled={pending}
          className="btn btn-primary inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-accent px-[22px] text-[15px] font-semibold text-black disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? t.formSending : t.formSend}
          <SendIcon />
        </button>
      </div>
    </form>
  );
}
