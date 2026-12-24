"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
  label?: string;
  trackingSource?: string;
  className?: string;
}

export function CopyEmailButton({
  email,
  label = "Copy Email",
  trackingSource = "button",
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    trackEvent("copy_email", { source: trackingSource });
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "focus-ring inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-line bg-card px-4 py-2.5 text-sm font-medium text-ink transition hover:border-emerald",
        className
      )}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
          <span className="text-emerald">Copied!</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
