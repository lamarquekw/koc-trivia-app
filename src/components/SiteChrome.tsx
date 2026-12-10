"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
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

// ---- theme (light / dark), applied as a class on <html> ----
const THEME_KEY = "koc-trivia:theme";
const themeListeners = new Set<() => void>();
const subscribeTheme = (cb: () => void) => {
  themeListeners.add(cb);
  return () => themeListeners.delete(cb);
};
function setTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  themeListeners.forEach((l) => l());
}
function useDark() {
  return useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );
}

/** Runs before the page paints, so a dark-mode user never sees a white flash. */
export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

type InstallPrompt = Event & { prompt: () => Promise<void> };

/** "Install app" appears when the browser allows installing this site as an app. */
function InstallButton({ label }: { label: string }) {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPrompt(e as InstallPrompt);
    };
    const onInstalled = () => setPrompt(null);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);
  if (!prompt) return null;
  return (
    <button
      type="button"
      onClick={async () => {
        await prompt.prompt();
        setPrompt(null);
      }}
      className="hidden rounded-full px-3 py-2 font-semibold whitespace-nowrap text-koc ring-1 ring-koc-line hover:bg-koc-mist md:block"
    >
      ⬇️ {label}
    </button>
  );
}

export function SiteHeader() {
  const lang = useLang();
  return (
    <header className="sticky top-0 z-30 border-b border-koc-line/70 bg-surface/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        <Link href="/" className="flex items-center gap-3" aria-label={t("home", lang)}>
          <span className="block rounded-2xl bg-gradient-to-br from-koc-bright to-koc p-1.5 shadow-soft">
            <Image src={LOGO} alt="Kuwait Oil Company" width={40} height={40} unoptimized priority />
          </span>
          <span className="hidden font-display text-lg font-bold leading-tight whitespace-nowrap text-koc-navy min-[440px]:block">
            {t("appTitle", lang)}
          </span>
        </Link>

        <nav className="flex items-center gap-1.5 text-sm">
          <InstallButton label={t("install", lang)} />
          <Link href="/#live" className="hidden rounded-full px-3 py-2 font-medium text-ink hover:bg-koc-mist sm:block">
            {t("liveTitle", lang)}
          </Link>
          <Link href="/#questions" className="hidden rounded-full px-3 py-2 font-medium text-ink hover:bg-koc-mist sm:block">
            {t("practice", lang)}
          </Link>
          <ThemeToggle dark={t("darkMode", lang)} light={t("lightMode", lang)} />
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="rounded-full px-3 py-2 font-semibold whitespace-nowrap text-koc ring-1 ring-koc-line hover:bg-koc-mist"
            lang={lang === "en" ? "ar" : "en"}
          >
            {t("switchLang", lang)}
          </button>
          <Link href="/join" className="btn-primary px-4 py-2 text-sm whitespace-nowrap">
            {t("joinGame", lang)}
          </Link>
        </nav>
      </div>
    </header>
  );
}

function ThemeToggle({ dark, light }: { dark: string; light: string }) {
  const isDark = useDark();
  return (
    <button
      type="button"
      onClick={() => setTheme(!isDark)}
      aria-label={isDark ? light : dark}
      title={isDark ? light : dark}
      className="flex size-9 items-center justify-center rounded-full ring-1 ring-koc-line hover:bg-koc-mist"
    >
      <span aria-hidden>{isDark ? "☀️" : "🌙"}</span>
    </button>
  );
}

export function SiteFooter() {
  const lang = useLang();
  return (
    <footer className="mt-16 border-t border-koc-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-muted">
        <p className="max-w-2xl leading-6">{t("footerNote", lang)}</p>
        <p>© {t("copyright", lang)}</p>
      </div>
    </footer>
  );
}
