"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/cms/schemas";
import { sanityWriteClient } from "@/sanity/lib/client";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(key);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return true;
  }
  if (!token) {
    return false;
  }
  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret,
          response: token,
          remoteip: ip,
        }),
      }
    );
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export interface ContactActionState {
  ok: boolean;
  message: string;
}

export async function submitContactForm(
  rawData: unknown
): Promise<ContactActionState> {
  const parsed = contactFormSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ||
        "Please check your form entries and try again.",
    };
  }

  // Honeypot check
  if (parsed.data.website && parsed.data.website.length > 0) {
    return { ok: true, message: "Thank you for your message." };
  }

  const hdrs = await headers();
  const forwarded = hdrs.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0]?.trim() || "unknown" : "unknown";

  if (!checkRateLimit(ip)) {
    return {
      ok: false,
      message: "Too many messages sent recently. Please try again in 10 minutes.",
    };
  }

  const turnstileValid = await verifyTurnstile(parsed.data.turnstileToken, ip);
  if (!turnstileValid) {
    return {
      ok: false,
      message: "Spam verification failed. Please complete the Turnstile check.",
    };
  }

  const { name, email, subject, message } = parsed.data;
  const recipient =
    process.env.CONTACT_RECIPIENT_EMAIL || "ashenafibizukork@gmail.com";

  // 1. Send email via Resend if configured
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const resend = new Resend(resendKey);
      const { error } = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [recipient],
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      });
      if (error) {
        return {
          ok: false,
          message: "Could not deliver email right now. Please email directly.",
        };
      }
    } catch {
      return {
        ok: false,
        message: "Email service error. Please copy the email address instead.",
      };
    }
  }

  // 2. Log private message in Sanity if write token is configured
  if (sanityWriteClient) {
    try {
      await sanityWriteClient.create({
        _type: "contactMessage",
        name,
        email,
        subject,
        message,
        receivedAt: new Date().toISOString(),
      });
    } catch {
      // Non-fatal if email already succeeded
    }
  }

  return {
    ok: true,
    message: resendKey
      ? "Message sent! I will reply to your email shortly."
      : "Message validated locally. Add RESEND_API_KEY in .env.local to send live emails.",
  };
}
