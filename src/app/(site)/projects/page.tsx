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
      <div className="space-y-12">
        <Reveal>
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald">
              Projects Archive
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              All Systems &amp; Applications
            </h1>
            <p className="text-base leading-relaxed text-muted">
              Filter across role-based ERPs, real-time backends, Flutter mobile
              apps, and AI-powered web products.
            </p>
          </div>
        </Reveal>

        <ProjectsBrowser projects={projects} />
      </div>
    </ViewTransition>
  );
}
