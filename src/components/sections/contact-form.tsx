"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import Script from "next/script";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { submitContactForm } from "@/actions/contact";
import { contactFormSchema, type ContactFormValues } from "@/lib/cms/schemas";

declare global {
  interface Window {
    turnstile?: {
      getResponse: () => string;
      reset: () => void;
    };
  }
}

export function ContactForm() {
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
      turnstileToken: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus({ type: "idle", text: "" });
    const token =
      typeof window !== "undefined" && window.turnstile
        ? window.turnstile.getResponse() || ""
        : "";

    const result = await submitContactForm({
      ...values,
      turnstileToken: token,
    });

    if (result.ok) {
      setStatus({ type: "success", text: result.message });
      reset();
      if (typeof window !== "undefined" && window.turnstile) {
        window.turnstile.reset();
      }
    } else {
      setStatus({ type: "error", text: result.message });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border border-line bg-card p-6 sm:p-8"
      noValidate
    >
      {turnstileSiteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
        />
      )}

      <h2 className="text-xl font-bold text-ink">Send a Message</h2>

      {/* Honeypot hidden field */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block font-mono text-xs uppercase text-muted"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Jane Doe"
            className="w-full rounded-lg border border-line bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-emerald focus:outline-none"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-xs text-red-500">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs uppercase text-muted"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="recruiter@company.com"
            className="w-full rounded-lg border border-line bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-emerald focus:outline-none"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-subject"
          className="block font-mono text-xs uppercase text-muted"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="Full-Stack Software Engineer Role"
          className="w-full rounded-lg border border-line bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-emerald focus:outline-none"
          {...register("subject")}
        />
        {errors.subject && (
          <p className="text-xs text-red-500">{errors.subject.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block font-mono text-xs uppercase text-muted"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell me about the team, role, or project..."
          className="w-full rounded-lg border border-line bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-emerald focus:outline-none"
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs text-red-500">{errors.message.message}</p>
        )}
      </div>

      {turnstileSiteKey && (
        <div
          className="cf-turnstile"
          data-sitekey={turnstileSiteKey}
          data-theme="dark"
        />
      )}

      {status.type === "success" && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald/40 bg-emerald-tint px-4 py-3 text-xs text-emerald">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{status.text}</span>
        </div>
      )}

      {status.type === "error" && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-400">
          {status.text}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald px-5 py-3 text-xs font-semibold text-on-emerald transition hover:bg-emerald-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
