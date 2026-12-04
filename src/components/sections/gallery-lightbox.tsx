"use client";

import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

interface GalleryItem {
  url: string;
  caption?: string | null;
}

interface GalleryLightboxProps {
  title: string;
  items: GalleryItem[];
}

export function GalleryLightbox({ title, items }: GalleryLightboxProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const close = useCallback(() => setSelectedIndex(null), []);

  const prev = useCallback(() => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx - 1 + items.length) % items.length
    );
  }, [items.length]);

  const next = useCallback(() => {
    setSelectedIndex((idx) =>
      idx === null ? null : (idx + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, close, prev, next]);

  if (!items.length) return null;

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((shot, idx) => (
          <motion.button
            key={shot.url}
            type="button"
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={() => setSelectedIndex(idx)}
            className="group cursor-pointer overflow-hidden rounded-xl border border-line bg-card text-left transition hover:border-emerald"
          >
            <div className="relative aspect-16/10 w-full bg-subtle">
              <Image
                src={shot.url}
                alt={shot.caption || `${title} screen ${idx + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover object-top transition duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-line bg-canvas/85 px-2 py-1 font-mono text-xs text-ink opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Expand className="h-3 w-3 text-emerald" aria-hidden="true" />
                <span>Zoom</span>
              </span>
            </div>
            {shot.caption && (
              <div className="border-t border-line px-3.5 py-2.5 font-mono text-xs text-muted">
                {shot.caption}
              </div>
            )}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} screenshot preview`}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-line bg-card shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <span className="font-mono text-xs text-muted">
                  {selectedIndex + 1} / {items.length}
                  {activeItem.caption ? ` — ${activeItem.caption}` : ""}
                </span>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close screenshot preview"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-line bg-subtle text-ink transition hover:border-emerald"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-16/9 w-full bg-canvas">
                <Image
                  src={activeItem.url}
                  alt={activeItem.caption || title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>

              {items.length > 1 && (
                <div className="flex items-center justify-between border-t border-line px-4 py-2.5">
                  <button
                    type="button"
                    onClick={prev}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-line bg-subtle px-3 py-1.5 font-mono text-xs text-ink hover:border-emerald"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-line bg-subtle px-3 py-1.5 font-mono text-xs text-ink hover:border-emerald"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
