"use client";

import { useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import type { Bilingual, Lang, T } from "./types";

const STORAGE_KEY = "crn:lang";
const CHANGE_EVENT = "crn:lang-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getClientSnapshot(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {}
  return "ar";
}

function getServerSnapshot(): Lang {
  return "ar";
}

export function useLang(): { lang: Lang; setLang: (l: Lang) => void; t: T } {
  const lang = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const setLang = useCallback((next: Lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const t = useMemo<T>(
    () => (obj: Bilingual | string) => {
      if (!obj) return "";
      if (typeof obj === "string") return obj;
      return obj[lang] ?? obj.en ?? "";
    },
    [lang],
  );

  return { lang, setLang, t };
}
