"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "./questions";

// Tiny localStorage-backed stores shared across tabs and components.

function createStore<T>(key: string, fallback: T) {
  const listeners = new Set<() => void>();
  let cache: { raw: string | null; value: T } | null = null;

  const read = (): T => {
    const raw = localStorage.getItem(key);
    if (!cache || cache.raw !== raw) {
      let value = fallback;
      try {
        if (raw) value = JSON.parse(raw) as T;
      } catch {}
      cache = { raw, value };
    }
    return cache.value;
  };

  const subscribe = (cb: () => void) => {
    listeners.add(cb);
    const onStorage = (e: StorageEvent) => e.key === key && cb();
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(cb);
      window.removeEventListener("storage", onStorage);
    };
  };

  const write = (value: T) => {
    localStorage.setItem(key, JSON.stringify(value));
    listeners.forEach((l) => l());
  };

  const useValue = () => useSyncExternalStore(subscribe, read, () => fallback);

  return { read, write, useValue };
}

// ---- language ----
const langStore = createStore<Lang>("koc-trivia:lang", "en");
export const useLang = langStore.useValue;
export const setLang = (l: Lang) => langStore.write(l);

// ---- score ----
export type Results = Record<string, { correct: boolean; choice: number }>;
const EMPTY: Results = {};
const scoreStore = createStore<Results>("koc-trivia:results", EMPTY);
export const useResults = scoreStore.useValue;
export const recordResult = (id: string, choice: number, correct: boolean) =>
  scoreStore.write({ ...scoreStore.read(), [id]: { correct, choice } });
export const resetResults = () => scoreStore.write({});

// ---- practice sessions ----
// A session is a fixed list of questions. Unanswered questions are picked
// first, so a user never sees a repeat until they have answered everything.
export type Session = { ids: string[]; seed: string };
const sessionStore = createStore<Session | null>("koc-trivia:session", null);
export const useSession = sessionStore.useValue;

export function startSession(allIds: string[], size: number): Session {
  const done = scoreStore.read();
  const shuffled = [...allIds].sort(() => Math.random() - 0.5);
  const fresh = shuffled.filter((id) => !done[id]);
  const old = shuffled.filter((id) => done[id]);
  const session = { ids: [...fresh, ...old].slice(0, size), seed: Math.random().toString(36).slice(2) };
  sessionStore.write(session);
  return session;
}

/** A random question this user hasn't answered yet, or null when all are done. */
export function randomUnanswered(allIds: string[], exclude?: string) {
  const done = scoreStore.read();
  const left = allIds.filter((id) => !done[id] && id !== exclude);
  return left.length ? left[Math.floor(Math.random() * left.length)] : null;
}
