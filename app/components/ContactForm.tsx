"use client";

import { useActionState } from "react";
import { sendContact } from "../actions/contact";
import { INQUIRY_TYPES, type ContactState } from "../actions/contact-shared";

const field =
  "w-full rounded-xl border border-subtle bg-glass px-4 py-3 text-body text-primary md:text-body-sm placeholder:text-muted outline-none transition-colors focus:border-brand-primary";
const label = "flex flex-col gap-2 text-label text-secondary";

export default function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const v = state.values ?? {};

  if (state.status === "success") {
    return (
      <div className="flex w-full flex-col items-start gap-3 rounded-[28px] border border-[#1f1f23] bg-card-dark p-6 md:p-10">
        <p className="text-h4 text-primary">Thanks — message sent!</p>
        <p className="text-body text-muted">I&rsquo;ll get back to you within a couple of days.</p>
      </div>
    );
  }

  return (
    <form
      action={action}
      className="flex w-full flex-col gap-5 rounded-[28px] border border-[#1f1f23] bg-card-dark p-6 shadow-[0px_4px_12px_0px_rgba(0,0,0,0.15)] md:p-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className={label}>
          Full name*
          <input name="name" required autoComplete="name" placeholder="Full name" defaultValue={v.name} className={field} />
        </label>
        <label className={label}>
          Email*
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            defaultValue={v.email}
            className={field}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className={label}>
          Company
          <input name="company" autoComplete="organization" placeholder="Company name" defaultValue={v.company} className={field} />
        </label>
        <label className={label}>
          Reaching out about*
          <span className="relative">
            <select
              name="inquiry"
              required
              defaultValue={v.inquiry ?? ""}
              className={`${field} cursor-pointer appearance-none pr-11 invalid:text-muted`}
            >
              <option value="" disabled>
                Select…
              </option>
              {INQUIRY_TYPES.map((t) => (
                <option key={t} value={t} className="bg-card-dark">
                  {t}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-secondary"
            >
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </label>
      </div>

      <label className={label}>
        How did you hear about me?
        <input name="source" placeholder="LinkedIn, Behance, referral etc." defaultValue={v.source} className={field} />
      </label>

      <label className={label}>
        How can I help?*
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Tell me about your product, role or project…"
          defaultValue={v.message}
          className={`${field} resize-y`}
        />
      </label>

      {/* Honeypot — hidden from people, filled by bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="flex flex-col items-center">
        <button type="submit" disabled={pending} className="btn">
          {pending ? "Sending…" : "Send message"}
        </button>
        <p aria-live="polite" className="mt-3 text-center text-body-sm text-red-400 empty:mt-0">
          {state.status === "error" ? state.message : ""}
        </p>
      </div>
    </form>
  );
}
