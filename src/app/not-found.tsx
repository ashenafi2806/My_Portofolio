import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="rounded-md border border-line bg-card px-3 py-1 font-mono text-xs text-emerald">
        404 · PAGE NOT FOUND
      </span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink">
        This route doesn&apos;t exist.
      </h1>
      <p className="mt-2 text-sm text-muted">
        The case study or page you are looking for may have moved or been
        renamed.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-lg bg-emerald px-4 py-2.5 text-xs font-semibold text-on-emerald transition hover:bg-emerald-hover"
        >
          Back to Home
        </Link>
        <Link
          href="/projects"
          className="rounded-lg border border-line bg-card px-4 py-2.5 text-xs font-medium text-ink transition hover:border-emerald"
        >
          Browse Projects
        </Link>
      </div>
    </div>
  );
}
