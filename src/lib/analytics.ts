"use client";

import { sendGAEvent } from "@next/third-parties/google";

export interface AnalyticsEventMap {
  copy_email: { source: string };
  cv_download: { source: string };
  project_open: { slug: string; category: string; source: string };
  project_filter: { category: string };
  architecture_tab: { domain: string };
  contact_submit: { status: "success" | "error" };
  cta_click: { label: string; destination: string; source: string };
  chatbot_open: { source: string };
  chatbot_prompt: { kind: "quick_chip" | "custom" };
  chatbot_action_click: { target: string };
}

export type AnalyticsEventName = keyof AnalyticsEventMap;

/**
 * Sends a strongly typed, PII-free interaction event to Google Analytics 4.
 */
export function trackEvent<K extends AnalyticsEventName>(
  eventName: K,
  params: AnalyticsEventMap[K]
): void {
  if (typeof window === "undefined") return;
  try {
    sendGAEvent("event", eventName, params);
  } catch {
    // Analytics should never interrupt UI interactions
  }
}
