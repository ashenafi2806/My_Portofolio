import { GoogleAnalytics } from "@next/third-parties/google";
import { Suspense } from "react";
import { PortfolioChatbot } from "@/components/chat/portfolio-chatbot";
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
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

  return (
    <>
      <div id="top" className="flex min-h-screen flex-col bg-canvas text-ink">
        <Suspense fallback={<div className="h-20 bg-canvas" />}>
          <Navbar cvUrl={profile.cvUrl || "/about#cv"} />
        </Suspense>
        {/* Global command palette — Cmd/Ctrl+K from anywhere */}
        <CommandPalette email={profile.email} />
        <main className="w-full flex-1">{children}</main>
        <Footer
          email={profile.email}
          githubUrl={profile.githubUrl || "https://github.com"}
          linkedinUrl={profile.linkedinUrl || "https://linkedin.com"}
          leetcodeUrl={profile.leetcodeUrl || undefined}
          codeforcesUrl={profile.codeforcesUrl || undefined}
          cvUrl={profile.cvUrl || "/about#cv"}
        />
      </div>
      <PortfolioChatbot email={profile.email} />
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </>
  );
}
