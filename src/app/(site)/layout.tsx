import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { CommandPalette } from "@/components/ui/command-palette";
import { getProfile } from "@/lib/cms/data";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getProfile();

  return (
    <div className="flex min-h-screen flex-col">
      <Suspense
        fallback={<div className="h-16 border-b border-line bg-canvas" />}
      >
        <Navbar cvUrl={profile.cvUrl || "/about#cv"} />
      </Suspense>
      {/* Global command palette — ⌘K / Ctrl+K from anywhere */}
      <CommandPalette email={profile.email} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {children}
      </main>
      <Footer
        email={profile.email}
        githubUrl={profile.githubUrl || "https://github.com"}
        linkedinUrl={profile.linkedinUrl || "https://linkedin.com"}
      />
    </div>
  );
}
