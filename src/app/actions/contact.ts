"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";

export type ContactField = "name" | "email" | "service" | "message";

export interface ContactState {
  status: "idle" | "success" | "error";
  /** Error code; the form translates it, because server actions do not know the page language. */
  code?: "invalid" | "notConfigured" | "rateLimited" | "failed";
  fields?: Partial<Record<ContactField, true>>;
}

const services = ["websites", "seo", "ecommerce", "maintenance", "other"] as const;
const serviceNames: Record<(typeof services)[number], string> = {
  websites: "Company website",
  seo: "SEO improvement",
  ecommerce: "E-commerce",
  maintenance: "Maintenance and security",
  other: "Something else",
};

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().max(120).optional().default(""),
  email: z.email().trim().max(200),
  service: z.enum(services),
  message: z.string().trim().min(10).max(5000),
  locale: z.enum(["en", "fr"]).catch("en"),
});

/* ---------- spam protection ---------- */

// Best-effort rate limit per IP. On serverless it resets per instance, which is fine
// for a portfolio; combine with the honeypot and the timing check below.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 4;

function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function looksLikeSpam(message: string): boolean {
  const links = message.match(/https?:\/\//gi)?.length ?? 0;
  return links > 3;
}

/* ---------- action ---------- */

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const now = Date.now();

  // 1. Honeypot: real people never see or fill this field.
  if (String(formData.get("website") ?? "").length > 0) return { status: "success" };

  // 2. Timing: forms sent less than 3 seconds after loading are bots.
  const startedAt = Number(formData.get("startedAt"));
  if (!Number.isFinite(startedAt) || now - startedAt < 3000) return { status: "success" };

  // 3. Validation
  const parsed = schema.safeParse({
    name: formData.get("name"),
    company: formData.get("company") ?? "",
    email: formData.get("email"),
    service: formData.get("service"),
    message: formData.get("message"),
    locale: formData.get("locale"),
  });
  if (!parsed.success) {
    const fields: ContactState["fields"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (key === "name" || key === "email" || key === "service" || key === "message") fields[key] = true;
    }
    return { status: "error", code: "invalid", fields };
  }
  const data = parsed.data;
  if (looksLikeSpam(data.message)) return { status: "success" };

  // 4. Rate limit
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip, now)) return { status: "error", code: "rateLimited" };

  // 5. Send
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { status: "error", code: "notConfigured" };

  const resend = new Resend(apiKey);
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  // onboarding@resend.dev works without a domain, but only delivers to your Resend account email.
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  const text = [
    `New project request from your portfolio (${data.locale.toUpperCase()})`,
    "",
    `Name: ${data.name}`,
    `Company: ${data.company || "-"}`,
    `Email: ${data.email}`,
    `Service: ${serviceNames[data.service]}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `New project request: ${serviceNames[data.service]} · ${data.name}`,
      text,
    });
    if (error) {
      console.error("[contact] Resend error", error.name);
      return { status: "error", code: "failed" };
    }
  } catch (err) {
    console.error("[contact] send failed", err instanceof Error ? err.message : "unknown");
    return { status: "error", code: "failed" };
  }

  return { status: "success" };
}
