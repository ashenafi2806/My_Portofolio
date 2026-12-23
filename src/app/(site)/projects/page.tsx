import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Reveal } from "@/components/motion/reveal";
import { ProjectsBrowser } from "@/components/sections/projects-browser";
import { getProjects } from "@/lib/cms/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies across enterprise ERP systems, NestJS/Node backends, Flutter mobile apps, and Next.js web applications.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  const sorted = [...projects].sort((a, b) => a.order - b.order);

  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-fade",
        "nav-back": "nav-fade",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-fade",
        "nav-back": "nav-fade",
        default: "none",
      }}
      default="none"
    >
      <div>
        <section className="bg-canvas pb-12 pt-10 sm:pb-16 sm:pt-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <Reveal>
              <div className="max-w-3xl space-y-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
                  01 / Projects Archive
                </p>
                <h1 className="font-display text-4xl font-bold tracking-[-0.045em] leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
                  All systems &amp;{" "}
                  <span className="font-serif font-normal italic text-muted">
                    applications.
                  </span>
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  Filter across role-based ERPs, real-time backends, Flutter mobile
                  apps, and AI-powered web products.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line bg-band py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <ProjectsBrowser projects={sorted} />
          </div>
        </section>
      </div>
    </ViewTransition>
  );
}
