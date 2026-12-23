import { Check, Layers, Server, Smartphone } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface ServiceScope {
  index: string;
  eyebrow: string;
  title: string;
  summary: string;
  tone: "anchor" | "card" | "band";
  bullets: string[];
  icon: typeof Server;
}

const SCOPES: ServiceScope[] = [
  {
    index: "01 / 03",
    eyebrow: "Backend · ERP",
    title: "Role-Based ERP & APIs",
    summary:
      "Modular NestJS and Node.js services built for real factory floors, schools, and multi-department operations.",
    tone: "anchor",
    icon: Server,
    bullets: [
      "Modular REST & Graph APIs",
      "JWT RBAC & session guards",
      "Prisma ORM + MySQL schemas",
      "Redis caching & Socket.IO sync",
    ],
  },
  {
    index: "02 / 03",
    eyebrow: "Web · Full-Stack",
    title: "Next.js Web Systems",
    summary:
      "Accessible TypeScript and React 19 interfaces that balance high editorial polish with clean server data boundaries.",
    tone: "card",
    icon: Layers,
    bullets: [
      "Next.js App Router & RSC",
      "Tailwind CSS design systems",
      "Redux Toolkit / RTK Query",
      "Headless CMS & form security",
    ],
  },
  {
    index: "03 / 03",
    eyebrow: "Mobile · Flutter",
    title: "Flutter Companion Apps",
    summary:
      "Cross-platform iOS & Android apps engineered for field inspections, inventory checks, and role-scoped sync.",
    tone: "band",
    icon: Smartphone,
    bullets: [
      "Flutter & Dart (Android / iOS)",
      "Firebase Auth & Firestore rules",
      "Material 3 responsive workflows",
      "Resilient offline-first sync",
    ],
  },
];

const SECONDARY_NOTES = [
  {
    label: "Schema-First Delivery",
    detail: "Clear entity boundaries before UI polish.",
  },
  {
    label: "AI Product Integration",
    detail: "Prompt pipelines that raise creative output measurably.",
  },
  {
    label: "700+ DSA Foundation",
    detail: "Strong algorithmic rigor for scalable data structures.",
  },
];

/**
 * Editorial 3-column capabilities showcase anchored by an inverted forest-obsidian lead card.
 */
export function ServicesRow() {
  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-3">
        {SCOPES.map((scope, idx) => {
          const Icon = scope.icon;
          const isAnchor = scope.tone === "anchor";
          return (
            <Reveal
              key={scope.index}
              delay={idx * 0.06}
              className={cn(
                "flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8",
                isAnchor &&
                  "bg-anchor text-on-anchor border border-line-anchor",
                scope.tone === "card" &&
                  "bg-card text-ink border border-line card-surface",
                scope.tone === "band" &&
                  "bg-band text-ink border border-line"
              )}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-2xl border",
                      isAnchor
                        ? "border-line-anchor bg-canvas/5 text-emerald"
                        : "border-line bg-subtle text-emerald"
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      "font-mono text-xs tabular-nums",
                      isAnchor ? "text-muted-anchor" : "text-muted"
                    )}
                  >
                    {scope.index}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald">
                    {scope.eyebrow}
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-tight sm:text-[26px]">
                    {scope.title}
                  </h3>
                  <p
                    className={cn(
                      "text-sm leading-relaxed",
                      isAnchor ? "text-muted-anchor" : "text-muted"
                    )}
                  >
                    {scope.summary}
                  </p>
                </div>
              </div>

              <ul
                className={cn(
                  "mt-8 space-y-2.5 border-t pt-6 text-sm",
                  isAnchor ? "border-line-anchor text-on-anchor/90" : "border-line text-ink/90"
                )}
              >
                {scope.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2.5">
                    <Check
                      className="h-4 w-4 shrink-0 text-emerald"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>

      {/* Subtle Secondary Engineering Rhythm Bar */}
      <div className="grid gap-4 sm:grid-cols-3">
        {SECONDARY_NOTES.map((note) => (
          <div
            key={note.label}
            className="rounded-2xl border border-line bg-card px-5 py-4 card-surface"
          >
            <p className="font-display text-sm font-bold text-ink">
              {note.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {note.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
