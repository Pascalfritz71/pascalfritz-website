"use client";

import { useActionState, useEffect, useRef } from "react";
import Link from "next/link";
import { sendMessage, type ContactState, type Field } from "@/app/[lang]/contact/actions";
import type { Dictionary } from "@/i18n/dictionaries";

const initial: ContactState = { status: "idle" };

export function ContactForm({ t, privacyHref }: { t: Dictionary["contact"]; privacyHref: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const startedRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);

  // Time the form was opened, for the spam check in the server action
  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
  }, []);
  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const invalid = (f: Field) => state.fieldErrors?.includes(f) ?? false;
  const input =
    "mt-1.5 block w-full rounded-md border border-line-strong bg-paper px-3 py-2.5 text-body text-fg outline-none transition-colors focus:border-fg aria-[invalid=true]:border-cad";

  return (
    <form ref={formRef} action={action} noValidate className="space-y-5">
      <div>
        <label htmlFor="name" className="type-label !text-fg">{t.name}</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          defaultValue={state.values?.name}
          aria-invalid={invalid("name")}
          aria-describedby={invalid("name") ? "name-error" : undefined}
          className={input}
        />
        {invalid("name") && <p id="name-error" className="mt-1 text-small font-[600] text-cad">{t.errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="type-label !text-fg">{t.email}</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state.values?.email}
          aria-invalid={invalid("email")}
          aria-describedby={invalid("email") ? "email-error" : undefined}
          className={input}
        />
        {invalid("email") && <p id="email-error" className="mt-1 text-small font-[600] text-cad">{t.errors.email}</p>}
      </div>

      <div>
        <label htmlFor="message" className="type-label !text-fg">{t.message}</label>
        <textarea
          id="message"
          name="message"
          rows={7}
          required
          defaultValue={state.values?.message}
          aria-invalid={invalid("message")}
          aria-describedby={invalid("message") ? "message-error" : undefined}
          className={`${input} resize-y`}
        />
        {invalid("message") && (
          <p id="message-error" className="mt-1 text-small font-[600] text-cad">{t.errors.message}</p>
        )}
      </div>

      {/* Spam trap: invisible for people, bots fill it in */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="0" />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
        <button
          type="submit"
          disabled={pending}
          className="btn-primary px-5 py-3 disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? `${t.sending}…` : t.send}
        </button>
        <p className="text-small text-fg-soft">
          {t.privacyNote}{" "}
          <Link href={privacyHref} className="link">
            {t.privacyLink}
          </Link>
        </p>
      </div>

      <p
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className={`text-body outline-none ${state.status === "success" ? "border-l-[3px] border-accent pl-3" : ""} ${
          state.formError ? "border-l-[3px] border-accent pl-3 font-[600] text-cad" : ""
        }`}
      >
        {state.status === "success" && t.success}
        {state.formError && t.errors[state.formError]}
      </p>
    </form>
  );
}
