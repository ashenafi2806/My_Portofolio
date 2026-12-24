"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Script from "next/script";
import { useTheme } from "next-themes";
import { useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { submitContactForm } from "@/actions/contact";
import { trackEvent } from "@/lib/analytics";
import { contactFormSchema, type ContactFormValues } from "@/lib/cms/schemas";

declare global {
  interface Window {
    turnstile?: {
      getResponse: () => string;
      reset: () => void;
    };
  }
}

const emptySubscribe = () => () => {};

export function ContactForm() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const turnstileTheme =
    mounted && resolvedTheme === "light" ? "light" : "dark";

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
      trackEvent("contact_submit", { status: "success" });
      setStatus({ type: "success", text: result.message });
      reset();
      if (typeof window !== "undefined" && window.turnstile) {
        window.turnstile.reset();
      }
    } else {
      trackEvent("contact_submit", { status: "error" });
      setStatus({ type: "error", text: result.message });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      aria-busy={isSubmitting}
      className="card-surface space-y-5 rounded-2xl border border-line bg-card p-6 sm:p-8"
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
            Who are you
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your name"
            className="focus-ring w-full rounded-lg border border-line bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-emerald"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-xs text-red-600 dark:text-red-400">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs uppercase text-muted"
          >
            Your email
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@company.com"
            className="focus-ring w-full rounded-lg border border-line bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-emerald"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-red-600 dark:text-red-400">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-subject"
          className="block font-mono text-xs uppercase text-muted"
        >
          The role or project
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="e.g. Full-Stack Engineer role / ERP project"
          className="focus-ring w-full rounded-lg border border-line bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-emerald"
          {...register("subject")}
        />
        {errors.subject && (
          <p className="text-xs text-red-600 dark:text-red-400">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block font-mono text-xs uppercase text-muted"
        >
          The brief
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Who it serves, what should feel better, and when you'd like to start..."
          className="focus-ring w-full rounded-lg border border-line bg-subtle px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-emerald"
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs text-red-600 dark:text-red-400">
            {errors.message.message}
          </p>
        )}
      </div>

      {turnstileSiteKey && (
        <div
          className="cf-turnstile"
          data-sitekey={turnstileSiteKey}
          data-theme={turnstileTheme}
        />
      )}

      <AnimatePresence mode="wait">
        {isSubmitting && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="flex items-center gap-2 rounded-lg border border-line bg-subtle px-4 py-3 text-sm text-muted"
          >
            <Loader2
              className="h-4 w-4 shrink-0 animate-spin text-emerald"
              aria-hidden="true"
            />
            <span>Sending your message...</span>
          </motion.div>
        )}

        {!isSubmitting && status.type === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald/40 bg-emerald-tint px-4 py-3 text-sm text-emerald"
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{status.text}</span>
            </span>
            <button
              type="button"
              onClick={() => setStatus({ type: "idle", text: "" })}
              className="focus-ring cursor-pointer rounded px-2 py-0.5 font-mono text-xs font-semibold underline underline-offset-2"
            >
              Dismiss
            </button>
          </motion.div>
        )}

        {!isSubmitting && status.type === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <span>{status.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={isSubmitting}
        className="focus-ring inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald px-5 py-3 text-sm font-semibold text-on-emerald transition hover:bg-emerald-hover disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
