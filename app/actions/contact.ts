"use server";

// Sends the contact form to my inbox via Resend (https://resend.com).
// Env vars:
//   RESEND_API_KEY    — API key from resend.com
//   CONTACT_TO_EMAIL  — where the messages land
//   CONTACT_FROM_EMAIL (optional) — verified sender; defaults to Resend's test sender,
//                       which can only deliver to the Resend account owner's email.

import { INQUIRY_TYPES, type ContactState } from "./contact-shared";

const FIELDS = ["name", "email", "company", "inquiry", "source", "message"] as const;
const LIMITS: Record<(typeof FIELDS)[number], number> = {
  name: 120,
  email: 200,
  company: 160,
  inquiry: 60,
  source: 200,
  message: 5000,
};

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = Object.fromEntries(
    FIELDS.map((f) => [f, String(formData.get(f) ?? "").trim().slice(0, LIMITS[f])]),
  ) as Record<(typeof FIELDS)[number], string>;

  // Bots fill the hidden field; pretend it worked.
  if (formData.get("website")) return { status: "success" };

  if (!values.name || !values.email || !values.inquiry || !values.message) {
    return { status: "error", message: "Please fill in all required fields.", values };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return { status: "error", message: "Please enter a valid email address.", values };
  }
  if (!INQUIRY_TYPES.includes(values.inquiry as (typeof INQUIRY_TYPES)[number])) {
    return { status: "error", message: "Please choose what you’re reaching out about.", values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return { status: "error", message: "The form isn’t configured yet. Please reach out on LinkedIn.", values };
  }

  const rows: [string, string][] = [
    ["Name", values.name],
    ["Email", values.email],
    ["Company", values.company || "—"],
    ["Reaching out about", values.inquiry],
    ["Heard about me via", values.source || "—"],
  ];
  const html = `
    <h2>New message from your website</h2>
    <table cellpadding="6">${rows
      .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escape(v)}</td></tr>`)
      .join("")}</table>
    <p style="white-space:pre-wrap">${escape(values.message)}</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${values.message}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: values.email,
        subject: `${values.inquiry} — ${values.name}`,
        html,
        text,
      }),
    });
    if (!res.ok) {
      console.error("Contact form: Resend error", res.status, await res.text());
      return { status: "error", message: "Something went wrong. Please try again.", values };
    }
  } catch (err) {
    console.error("Contact form: request failed", err);
    return { status: "error", message: "Something went wrong. Please try again.", values };
  }

  return { status: "success" };
}
