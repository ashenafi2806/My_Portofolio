import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { isSanityConfigured } from "@/sanity/env";
import { StudioClient } from "./studio-client";

export const metadata: Metadata = {
  title: "Portfolio Studio",
  referrer: "same-origin",
  robots: "noindex",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

async function StudioGate() {
  await connection();

  if (!isSanityConfigured) {
    return (
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-12">
        <div className="space-y-4 rounded-2xl border border-line bg-card p-8">
          <span className="inline-block rounded-md border border-emerald/40 bg-emerald-tint px-3 py-1 font-mono text-xs font-medium text-emerald">
            SANITY STUDIO SETUP
          </span>
          <h1 className="text-2xl font-bold text-ink">
            Connect your free Sanity project
          </h1>
          <p className="text-sm leading-relaxed text-muted">
            Your portfolio is currently running on built-in CV seed data. To
            activate the live Sanity CMS admin panel here at{" "}
            <code className="font-mono text-ink">/studio</code>:
          </p>
          <ol className="list-decimal space-y-2 pl-5 text-sm text-muted">
            <li>
              Create a free project at{" "}
              <span className="font-mono text-ink">sanity.io/manage</span> (no
              credit card needed).
            </li>
            <li>
              Copy your Project ID into{" "}
              <code className="font-mono text-ink">.env.local</code> as{" "}
              <code className="font-mono text-ink">
                NEXT_PUBLIC_SANITY_PROJECT_ID=&quot;your_id&quot;
              </code>
              .
            </li>
            <li>
              Add{" "}
              <code className="font-mono text-ink">http://localhost:3000</code>{" "}
              (and your Vercel URL) to CORS origins in Sanity Manage with{" "}
              <em>Allow credentials</em> enabled.
            </li>
            <li>Restart the dev server and reload this page.</li>
          </ol>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex rounded-lg bg-emerald px-4 py-2 text-xs font-semibold text-on-emerald"
            >
              ← Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <StudioClient />;
}

export default function StudioPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-canvas font-mono text-xs text-muted">
          Loading Studio...
        </div>
      }
    >
      <StudioGate />
    </Suspense>
  );
}
