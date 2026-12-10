"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { setLang, useLang } from "@/lib/store";
import { t } from "@/lib/i18n";

const LOGO = "https://www.kockw.com/sites/EN/SiteAssets/kockwTheme2020/img/kocLogo.svg";

/** Keeps <html lang/dir> in step with the chosen language. */
export function DocumentLang() {
  const lang = useLang();
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  return null;
}

export function SiteHeader() {
  const lang = useLang();
  return (
    <header className="border-b border-koc-line bg-white">
      <div className="mx-auto flex max-w-6xl items-start justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-3 py-2" aria-label={t("home", lang)}>
          <span className="block bg-koc p-1.5">
            <Image src={LOGO} alt="Kuwait Oil Company" width={64} height={64} unoptimized priority />
          </span>
          <span className="hidden font-display text-xl font-semibold text-koc sm:block">
            {t("appTitle", lang)}
          </span>
        </Link>

        <nav className="mt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="px-2 py-1 text-sm text-koc hover:underline"
            lang={lang === "en" ? "ar" : "en"}
          >
            {t("switchLang", lang)}
          </button>
          <div className="flex items-center rounded-b-md bg-koc text-sm text-white">
            <Link href="/" className="px-3 py-1.5 hover:bg-koc-dark">
              {t("home", lang)}
            </Link>
            <span className="h-4 w-px bg-white/60" aria-hidden />
            <Link href="/#questions" className="px-3 py-1.5 hover:bg-koc-dark">
              {t("questions", lang)}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const lang = useLang();
  return (
    <footer className="mt-12">
      <div className="mx-auto max-w-6xl border-t border-koc/40 px-4 py-6">
        <p className="max-w-2xl text-sm leading-6 text-ink">{t("footerNote", lang)}</p>
      </div>
      <div className="bg-koc text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
          <span className="font-display tracking-wide">{t("appTitle", lang)}</span>
          <span>© {t("copyright", lang)}</span>
        </div>
      </div>
    </footer>
  );
}
