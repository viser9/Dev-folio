import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";
import SocialLinks from "@/components/SocialLinks";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dev Folio",
  description: "A developer portfolio built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground flex flex-col`}
      >
        <header className="border-b border-black/10 dark:border-white/10">
          <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
            <Link href="/" className="font-semibold tracking-tight">
              Dev Folio
            </Link>
            <nav className="flex items-center gap-5 text-sm">
              <Link
                href="/about"
                className="hover:underline underline-offset-4"
              >
                About
              </Link>
              <Link
                href="/projects"
                className="hover:underline underline-offset-4"
              >
                Projects
              </Link>
              <ThemeToggle />
            </nav>
          </div>
        </header>
        <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12">
          {children}
        </main>
        <footer className="mt-16 border-t border-black/10 dark:border-white/10">
          <div className="max-w-5xl mx-auto px-6 py-8 text-sm flex items-center justify-between gap-5 text-black/70 dark:text-white/70">
            <span>© {new Date().getFullYear()} Dev Folio</span>
            <SocialLinks />
          </div>
        </footer>
      </body>
    </html>
  );
}
