"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { GameView } from "@/lib/game-types";
import { AVATARS } from "@/lib/live-options";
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
  const [avatar, setAvatar] = useState(() => AVATARS[Math.floor(Math.random() * AVATARS.length)]);
  const [teams, setTeams] = useState<string[]>([]);
  const [team, setTeam] = useState<string | null>(null);

  // Once the PIN is complete, look up the game's teams (if it is played in teams).
  useEffect(() => {
    if (pin.length !== 6) return;
    let live = true;
    api<GameView>(pin, {})
      .then((g) => live && setTeams(g.teamNames))
      .catch(() => live && setTeams([]));
    return () => {
      live = false;
    };
  }, [pin]);
  const needTeam = pin.length === 6 && teams.length > 0;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { playerId } = await api<{ playerId: string }>(pin, {}, { action: "join", name, avatar, team: team ?? undefined });
      localStorage.setItem(playerKeyFor(pin), playerId);
      router.push(`/play/${pin}`);
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="card mx-auto mt-10 max-w-sm animate-rise p-7">
      <p className="text-center text-5xl" aria-hidden>
        📱
      </p>
      <h1 className="mt-2 text-center font-display text-3xl font-bold text-koc-navy">{t("joinGame", lang)}</h1>
      <label className="mt-6 block text-sm font-medium text-muted" htmlFor="pin">
        {t("pinLabel", lang)}
      </label>
      <input
        id="pin"
        inputMode="numeric"
        autoComplete="off"
        dir="ltr"
        value={pin}
        onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
        className="field mt-1.5 bg-koc-mist text-center text-3xl font-bold tracking-[0.3em] text-koc-navy"
        placeholder="000000"
        autoFocus={pin.length !== 6}
        required
        pattern="\d{6}"
      />
      <label className="mt-4 block text-sm font-medium text-muted" htmlFor="name">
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
        className="field mt-1.5 bg-koc-mist text-lg"
        required
        minLength={2}
      />
      <p className="mt-4 text-sm font-medium text-muted">{t("chooseAvatar", lang)}</p>
      <div className="mt-1.5 grid grid-cols-5 gap-1.5" role="radiogroup" aria-label={t("chooseAvatar", lang)}>
        {AVATARS.map((a) => (
          <button
            key={a}
            type="button"
            role="radio"
            aria-checked={avatar === a}
            onClick={() => setAvatar(a)}
            className={`flex aspect-square items-center justify-center rounded-2xl text-2xl transition ${
              avatar === a ? "scale-105 bg-koc-mist ring-2 ring-koc-bright" : "hover:bg-koc-mist"
            }`}
          >
            {a}
          </button>
        ))}
      </div>

      {needTeam && (
        <>
          <p className="mt-4 text-sm font-medium text-muted">👥 {t("chooseTeam", lang)}</p>
          <div className="mt-1.5 grid grid-cols-2 gap-2" role="radiogroup" aria-label={t("chooseTeam", lang)}>
            {teams.map((tm) => (
              <button
                key={tm}
                type="button"
                role="radio"
                aria-checked={team === tm}
                onClick={() => setTeam(tm)}
                className={`truncate rounded-2xl px-3 py-2.5 font-semibold transition ${
                  team === tm ? "bg-koc text-white shadow-soft" : "bg-koc-mist text-koc hover:brightness-95 dark:hover:brightness-125"
                }`}
              >
                {tm}
              </button>
            ))}
          </div>
        </>
      )}

      <button
        type="submit"
        disabled={busy || pin.length !== 6 || name.trim().length < 2 || (needTeam && !team)}
        className="btn-primary mt-6 w-full py-3.5 text-lg"
      >
        {t("enter", lang)}
      </button>
      {error && <p className="mt-3 rounded-2xl bg-bad-bg px-4 py-2.5 text-sm text-bad">{error}</p>}
    </form>
  );
}
