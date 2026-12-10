import type { Metadata } from "next";
import { SiteHeader, SiteFooter, DocumentLang } from "@/components/SiteChrome";
import "./globals.css";

export const metadata: Metadata = {
  title: "KOC Trivia",
  description:
    "Trivia about Kuwait Oil Company – history, marine HSE, maintenance & technical, and general knowledge.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="ltr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <DocumentLang />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
