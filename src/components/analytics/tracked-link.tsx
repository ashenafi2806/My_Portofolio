"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ComponentProps, ReactNode } from "react";
import {
  trackEvent,
  type AnalyticsEventMap,
  type AnalyticsEventName,
} from "@/lib/analytics";

interface TrackedPayload<K extends AnalyticsEventName = AnalyticsEventName> {
  eventName: K;
  eventParams: AnalyticsEventMap[K];
}

type TrackedLinkProps<K extends AnalyticsEventName> = ComponentProps<typeof Link> &
  TrackedPayload<K> & {
    children: ReactNode;
  };

export function TrackedLink<K extends AnalyticsEventName>({
  eventName,
  eventParams,
  onClick,
  children,
  ...rest
}: TrackedLinkProps<K>) {
  return (
    <Link
      {...rest}
      onClick={(e) => {
        trackEvent(eventName, eventParams);
        onClick?.(e);
      }}
    >
      {children}
    </Link>
  );
}

type TrackedExternalLinkProps<K extends AnalyticsEventName> =
  AnchorHTMLAttributes<HTMLAnchorElement> &
    TrackedPayload<K> & {
      children: ReactNode;
    };

export function TrackedExternalLink<K extends AnalyticsEventName>({
  eventName,
  eventParams,
  onClick,
  children,
  ...rest
}: TrackedExternalLinkProps<K>) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        trackEvent(eventName, eventParams);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
