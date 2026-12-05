"use client";

import { createContext, useContext } from "react";
import type { Lang } from "./format";

export type { Lang };

/** A bilingual string. Copy lives next to the UI that renders it. */
export type TX = { bn: string; en: string };

export function tx(value: TX, lang: Lang): string {
  return value[lang];
}

export const LangContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
}>({ lang: "bn", setLang: () => {} });

export function useLang() {
  return useContext(LangContext);
}

/** `const t = useT(); t({ bn: "...", en: "..." })` */
export function useT() {
  const { lang } = useLang();
  return (value: TX) => value[lang];
}
