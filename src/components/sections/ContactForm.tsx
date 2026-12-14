"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { sendContact, type ContactField, type ContactState } from "@/app/actions/contact";
import type { Dictionary } from "@/content/types";
import type { Locale } from "@/lib/i18n";

const initial: ContactState = { status: "idle" };

const field =
  "w-full border-0 border-b border-white/25 bg-transparent px-0 py-3 text-[17px] text-paper placeholder:text-white/30 transition-colors focus:border-orange focus:outline-none focus:ring-0 aria-[invalid=true]:border-orange";

export function ContactForm({ dict, lang, email }: { dict: Dictionary["contact"]["form"]; lang: Locale; email: string }) {
  const [state, action, pending] = useActionState(sendContact, initial);
  const started = useRef<HTMLInputElement>(null);
  const status = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (started.current) started.current.value = String(Date.now());
  }, []);

  useEffect(() => {
    if (state.status !== "idle") status.current?.focus();
  }, [state]);

  const invalid = (k: ContactField) => state.status === "error" && !!state.fields?.[k];

  const message =
    state.status === "success"
      ? dict.success
      : state.code === "invalid"
        ? null
        : state.code === "notConfigured"
          ? dict.notConfigured
          : state.code === "rateLimited"
            ? dict.rateLimited
            : state.code === "failed"
              ? dict.error
              : null;

  if (state.status === "success") {
    return (
      <p ref={status} tabIndex={-1} role="status" className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-tight outline-none">
        {dict.success}
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        // Submit in a transition so the fields keep their values if the server returns an error.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="grid gap-8"
    >
      <input type="hidden" name="locale" value={lang} />
      <input ref={started} type="hidden" name="startedAt" defaultValue="" />
      {/* Honeypot: hidden from people and screen readers, bots fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="label text-mute">
            {dict.name}
          </label>
          <input
            id="cf-name"
            name="name"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            aria-invalid={invalid("name")}
            aria-describedby={invalid("name") ? "cf-name-error" : undefined}
            className={field}
          />
          {invalid("name") && (
            <p id="cf-name-error" className="mt-2 text-sm text-orange">
              {dict.errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="cf-company" className="label text-mute">
            {dict.company} <span className="normal-case">({dict.companyOptional})</span>
          </label>
          <input id="cf-company" name="company" maxLength={120} autoComplete="organization" className={field} />
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <label htmlFor="cf-email" className="label text-mute">
            {dict.email}
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            inputMode="email"
            aria-invalid={invalid("email")}
            aria-describedby={invalid("email") ? "cf-email-error" : undefined}
            className={field}
          />
          {invalid("email") && (
            <p id="cf-email-error" className="mt-2 text-sm text-orange">
              {dict.errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="cf-service" className="label text-mute">
            {dict.service}
          </label>
          <select
            id="cf-service"
            name="service"
            required
            defaultValue=""
            aria-invalid={invalid("service")}
            aria-describedby={invalid("service") ? "cf-service-error" : undefined}
            className={`${field} appearance-none bg-[length:12px] bg-[right_4px_center] bg-no-repeat [background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='white' stroke-width='1.5'/%3E%3C/svg%3E")]`}
          >
            <option value="" disabled className="bg-ink">
              {dict.servicePlaceholder}
            </option>
            {dict.serviceOptions.map((o) => (
              <option key={o.value} value={o.value} className="bg-ink">
                {o.label}
              </option>
            ))}
          </select>
          {invalid("service") && (
            <p id="cf-service-error" className="mt-2 text-sm text-orange">
              {dict.errors.service}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className="label text-mute">
          {dict.message}
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          placeholder={dict.messagePlaceholder}
          aria-invalid={invalid("message")}
          aria-describedby={invalid("message") ? "cf-message-error" : undefined}
          className={`${field} resize-y`}
          data-lenis-prevent
        />
        {invalid("message") && (
          <p id="cf-message-error" className="mt-2 text-sm text-orange">
            {dict.errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" disabled={pending} className="pill pill-orange min-h-12 px-6 text-[15px] disabled:opacity-60">
          {pending ? dict.sending : dict.submit}
          <span aria-hidden="true">→</span>
        </button>
        <p ref={status} tabIndex={-1} role="status" aria-live="polite" className="text-sm text-peach outline-none">
          {message}
          {message && state.code !== "rateLimited" && (
            <>
              {" "}
              <a href={`mailto:${email}`} className="underline">
                {email}
              </a>
            </>
          )}
        </p>
      </div>
    </form>
  );
}
