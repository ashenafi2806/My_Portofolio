"use client";

import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Loader2,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  MAX_CHAT_HISTORY_MESSAGES,
  MAX_CHAT_MESSAGE_LENGTH,
  type ChatAction,
  type ChatMessage,
  type ChatResponse,
} from "@/lib/cms/schemas";
import { cn } from "@/lib/utils";

interface UiMessage extends ChatMessage {
  id: string;
  actions?: ChatAction[];
}

const INITIAL_MESSAGE: UiMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi — ask me anything about Ashenafi's ERP systems, Flutter mobile work, Next.js projects, experience, or availability.",
};

const MAX_CHARS = MAX_CHAT_MESSAGE_LENGTH;

function renderMessageContent(content: string) {
  const linkRegex = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = linkRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(content.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    const isInternal = href.startsWith("/");
    const isExternal = href.startsWith("https://") || href.startsWith("http://");

    if (isInternal) {
      nodes.push(
        <Link
          key={`inline-link-${keyIdx++}`}
          href={href}
          className="font-semibold text-emerald underline underline-offset-2 hover:text-emerald-hover"
        >
          {label}
        </Link>
      );
    } else if (isExternal) {
      nodes.push(
        <a
          key={`inline-link-${keyIdx++}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-emerald underline underline-offset-2 hover:text-emerald-hover"
        >
          {label}
        </a>
      );
    } else {
      nodes.push(match[0]);
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    nodes.push(content.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : content;
}

const QUICK_PROMPTS = [
  "Why hire him?",
  "Which ERP & backend systems did he build?",
  "How many years of experience with NestJS?",
  "How can I contact him or download his CV?",
];

export function PortfolioChatbot({ email }: { email: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UiMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedHref, setCopiedHref] = useState<string | null>(null);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(0);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) {
      node.scrollTop = node.scrollHeight;
    }
  }, [messages, loading, open]);

  async function sendQuestion(
    rawText: string,
    kind: "quick_chip" | "custom"
  ) {
    const text = rawText.trim();
    if (!text || loading) return;
    if (text.length > MAX_CHARS) {
      setError(`Please keep questions under ${MAX_CHARS} characters (${text.length}/${MAX_CHARS}).`);
      return;
    }

    trackEvent("chatbot_prompt", { kind });
    setError(null);

    msgCounterRef.current += 1;
    const userMsg: UiMessage = {
      id: `u-${msgCounterRef.current}`,
      role: "user",
      content: text,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    // Send only the recent turns (excluding static welcome greeting)
    const apiMessages: ChatMessage[] = nextHistory
      .filter((m) => m.id !== "welcome")
      .slice(-MAX_CHAT_HISTORY_MESSAGES)
      .map(({ role, content }) => ({ role, content }));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = (await res.json()) as Partial<ChatResponse> & {
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setError(data.error || "Could not get an answer right now.");
        return;
      }

      msgCounterRef.current += 1;
      const replyId = `a-${msgCounterRef.current}`;
      setMessages((prev) => [
        ...prev,
        {
          id: replyId,
          role: "assistant",
          content: data.reply || "",
          actions: data.actions,
        },
      ]);
    } catch {
      setError("Network error while reaching the assistant. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleCopyEmail(href: string) {
    const targetEmail = href.startsWith("copy:") ? href.slice(5) : email;
    try {
      await navigator.clipboard.writeText(targetEmail);
    } catch {
      // ignore clipboard restrictions
    }
    trackEvent("copy_email", { source: "chatbot" });
    trackEvent("chatbot_action_click", { target: "copy_email" });
    setCopiedHref(href);
    window.setTimeout(() => setCopiedHref(null), 2200);
  }

  function handleReset() {
    setMessages([INITIAL_MESSAGE]);
    setError(null);
    setInput("");
  }

  const showQuickPrompts = messages.length === 1 && !loading;
  const trimmedLength = input.trim().length;
  const isOverLimit = trimmedLength > MAX_CHARS;
  const isNearLimit = input.length >= 420 && !isOverLimit;

  return (
    <>
      {/* Floating Launcher Pill */}
      {!open && (
        <button
          ref={launcherRef}
          type="button"
          onClick={() => {
            setOpen(true);
            trackEvent("chatbot_open", { source: "floating_button" });
          }}
          aria-label="Open portfolio AI assistant"
          className="focus-ring fixed bottom-5 right-5 z-45 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-line bg-ink px-4 py-3 text-xs font-semibold text-canvas shadow-lg transition hover:bg-emerald hover:text-on-emerald sm:bottom-6 sm:right-6 sm:px-5"
        >
          <span
            className="h-2 w-2 rounded-full bg-emerald"
            aria-hidden="true"
          />
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>Ask AI</span>
        </button>
      )}

      {/* Assistant Drawer */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Portfolio assistant chat"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed bottom-4 right-4 z-50 flex max-h-[min(560px,calc(100dvh-2rem))] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-2xl card-surface sm:bottom-6 sm:right-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-line bg-band px-5 py-4">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full bg-emerald"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-base font-bold tracking-tight text-ink">
                    Ask{" "}
                    <span className="font-serif font-normal italic text-emerald">
                      Ashenafi&apos;s
                    </span>{" "}
                    Assistant
                  </h2>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Grounded in live portfolio CMS
                </p>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset conversation"
                    title="Reset conversation"
                    className="focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-card hover:text-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    launcherRef.current?.focus();
                  }}
                  aria-label="Close assistant"
                  className="focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-card hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div
              ref={scrollRef}
              aria-live="polite"
              className="flex-1 space-y-4 overflow-y-auto px-5 py-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col gap-2",
                    msg.role === "user" ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line",
                      msg.role === "user"
                        ? "rounded-br-sm bg-anchor text-on-anchor"
                        : "rounded-bl-sm border border-line bg-band/70 text-ink"
                    )}
                  >
                    {renderMessageContent(msg.content)}
                  </div>

                  {msg.role === "assistant" &&
                    msg.actions &&
                    msg.actions.length > 0 && (
                      <div className="flex max-w-[92%] flex-wrap gap-1.5">
                        {msg.actions.map((action) => {
                          if (action.kind === "download") {
                            return (
                              <a
                                key={action.href}
                                href={action.href}
                                download="Ashenafi_Bizuwork_CV.pdf"
                                onClick={() => {
                                  trackEvent("cv_download", {
                                    source: "chatbot",
                                  });
                                  trackEvent("chatbot_action_click", {
                                    target: "cv_download",
                                  });
                                }}
                                className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-emerald hover:text-emerald"
                              >
                                <Download
                                  className="h-3 w-3 text-emerald"
                                  aria-hidden="true"
                                />
                                <span>{action.label}</span>
                              </a>
                            );
                          }

                          if (action.kind === "copy_email") {
                            const isCopied = copiedHref === action.href;
                            return (
                              <button
                                key={action.href}
                                type="button"
                                onClick={() => handleCopyEmail(action.href)}
                                className="focus-ring inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-emerald hover:text-emerald"
                              >
                                {isCopied ? (
                                  <>
                                    <Check
                                      className="h-3 w-3 text-emerald"
                                      aria-hidden="true"
                                    />
                                    <span className="text-emerald">Copied!</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy
                                      className="h-3 w-3 text-emerald"
                                      aria-hidden="true"
                                    />
                                    <span>{action.label}</span>
                                  </>
                                )}
                              </button>
                            );
                          }

                          if (action.kind === "external") {
                            return (
                              <a
                                key={action.href}
                                href={action.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => {
                                  trackEvent("chatbot_action_click", {
                                    target: action.href,
                                  });
                                }}
                                className="focus-ring inline-flex items-center gap-1 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-emerald hover:text-emerald"
                              >
                                <span>{action.label}</span>
                                <ArrowUpRight
                                  className="h-3 w-3 text-emerald"
                                  aria-hidden="true"
                                />
                              </a>
                            );
                          }

                          return (
                            <Link
                              key={action.href}
                              href={action.href}
                              onClick={() => {
                                trackEvent("chatbot_action_click", {
                                  target: action.href,
                                });
                                setOpen(false);
                              }}
                              className="focus-ring inline-flex items-center gap-1 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-emerald hover:text-emerald"
                            >
                              <span>{action.label}</span>
                              <ArrowUpRight
                                className="h-3 w-3 text-emerald"
                                aria-hidden="true"
                              />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                </div>
              ))}

              {/* Quick Prompts */}
              {showQuickPrompts && (
                <div className="space-y-2 pt-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Suggested questions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendQuestion(prompt, "quick_chip")}
                        className="focus-ring cursor-pointer rounded-2xl border border-line bg-subtle px-3 py-1.5 text-left text-xs font-medium text-ink transition hover:border-emerald hover:text-emerald"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Typing indicator */}
              {loading && (
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-line bg-band/70 px-4 py-2.5 text-xs text-muted">
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin text-emerald"
                    aria-hidden="true"
                  />
                  <span>Checking portfolio details…</span>
                </div>
              )}

              {error && (
                <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-500">
                  {error}
                </p>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input, "custom");
              }}
              className="space-y-1.5 border-t border-line bg-card px-4 py-3"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Ask about projects, stack, CV..."
                  aria-label="Ask a question about Ashenafi's portfolio"
                  aria-invalid={isOverLimit}
                  className={cn(
                    "focus-ring min-w-0 flex-1 rounded-full border bg-subtle px-4 py-2 text-sm text-ink placeholder:text-muted",
                    isOverLimit
                      ? "border-red-500/70 focus:border-red-500"
                      : "border-line focus:border-emerald"
                  )}
                />
                <button
                  type="submit"
                  disabled={loading || trimmedLength === 0 || isOverLimit}
                  aria-label="Send question"
                  className="focus-ring inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink text-canvas transition hover:bg-emerald hover:text-on-emerald disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="flex items-center justify-between px-2 font-mono text-[10px]">
                <span className={isOverLimit ? "text-red-500" : "text-muted"}>
                  {isOverLimit
                    ? `Shorten by ${trimmedLength - MAX_CHARS} character${trimmedLength - MAX_CHARS === 1 ? "" : "s"}`
                    : "Under 80-word factual answers"}
                </span>
                <span
                  aria-live="polite"
                  className={cn(
                    "tabular-nums",
                    isOverLimit
                      ? "font-semibold text-red-500"
                      : isNearLimit
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-muted"
                  )}
                >
                  {input.length} / {MAX_CHARS}
                </span>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
