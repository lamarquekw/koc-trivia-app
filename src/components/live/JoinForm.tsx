"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { t } from "@/lib/i18n";
import { useLang } from "@/lib/store";
import { api, playerKeyFor } from "@/lib/live-client";

export function JoinForm() {
  const lang = useLang();
  const router = useRouter();
  const params = useSearchParams();
  const [pin, setPin] = useState((params.get("pin") ?? "").replace(/\D/g, "").slice(0, 6));
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { playerId } = await api<{ playerId: string }>(pin, {}, { action: "join", name });
      localStorage.setItem(playerKeyFor(pin), playerId);
      router.push(`/play/${pin}`);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto mt-10 max-w-sm bg-koc p-6 text-white shadow-lg">
      <h1 className="text-center font-display text-3xl">{t("joinGame", lang)}</h1>
      <label className="mt-6 block text-sm" htmlFor="pin">
        {t("pinLabel", lang)}
      </label>
      <input
        id="pin"
        inputMode="numeric"
        autoComplete="off"
        dir="ltr"
        value={pin}
        onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
        className="mt-1 w-full bg-white px-3 py-3 text-center text-3xl font-bold tracking-[0.3em] text-ink outline-none"
        placeholder="000000"
        autoFocus={pin.length !== 6}
        required
        pattern="\d{6}"
      />
      <label className="mt-4 block text-sm" htmlFor="name">
        {t("nickname", lang)}
      </label>
      <input
        id="name"
        autoComplete="nickname"
        value={name}
        maxLength={20}
        // Arrived by scanning the QR code: PIN is filled in, go straight to the name.
        autoFocus={pin.length === 6}
        onChange={(e) => setName(e.target.value)}
        className="mt-1 w-full bg-white px-3 py-3 text-lg text-ink outline-none"
        required
        minLength={2}
      />
      <button
        type="submit"
        disabled={busy || pin.length !== 6 || name.trim().length < 2}
        className="mt-6 w-full bg-koc-dark py-3 text-lg font-bold hover:bg-[#033f6d] disabled:opacity-50"
      >
        {t("enter", lang)}
      </button>
      {error && <p className="mt-3 bg-white px-3 py-2 text-sm text-bad">{error}</p>}
    </form>
  );
}
