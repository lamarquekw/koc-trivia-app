import type { Metadata, Viewport } from "next";
import { Rubik } from "next/font/google";
import { SiteHeader, SiteFooter, DocumentLang } from "@/components/SiteChrome";
import "./globals.css";

// Rounded, friendly typeface that covers both English and Arabic.
const rubik = Rubik({ subsets: ["latin", "arabic"], variable: "--font-rubik", display: "swap" });

export const metadata: Metadata = {
  title: "KOC Trivia",
  description:
    "Trivia about Kuwait Oil Company – history, marine HSE, maintenance & technical, and general knowledge.",
};

export const viewport: Viewport = { themeColor: "#0060a9" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="ltr" className={`${rubik.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <DocumentLang />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
