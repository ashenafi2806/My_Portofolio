import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { CustomCursor } from "@/components/motion/custom-cursor";
import { IntroCurtain } from "@/components/motion/intro-curtain";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ashenafi Bizuwork — Software Engineer (Full-Stack & Mobile)",
    template: "%s | Ashenafi Bizuwork",
  },
  description:
    "Full-Stack & Mobile Software Engineer building role-based ERP platforms, Next.js web applications, NestJS APIs, and Flutter mobile systems.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Ashenafi Bizuwork Portfolio",
    title: "Ashenafi Bizuwork — Software Engineer (Full-Stack & Mobile)",
    description:
      "Computer Science graduate (AAU) and A2SV-trained engineer specializing in TypeScript, Next.js, NestJS, and Flutter.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full bg-canvas text-ink antialiased"
      >
        <ThemeProvider>
          <IntroCurtain />
          <ScrollProgress />
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
