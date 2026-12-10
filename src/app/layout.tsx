import type { Metadata, Viewport } from "next";
import { Rubik } from "next/font/google";
import { SiteHeader, SiteFooter, DocumentLang, themeScript } from "@/components/SiteChrome";
import "./globals.css";

// Rounded, friendly typeface that covers both English and Arabic.
const rubik = Rubik({ subsets: ["latin", "arabic"], variable: "--font-rubik", display: "swap" });

export const metadata: Metadata = {
  title: "KOC Trivia",
  appleWebApp: { capable: true, title: "KOC Trivia", statusBarStyle: "default" },
  description:
    "Trivia about Kuwait Oil Company – history, marine HSE, maintenance & technical, and general knowledge.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0060a9" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1628" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the theme script may add the "dark" class before React loads.
    <html lang="en" dir="ltr" className={`${rubik.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <DocumentLang />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
