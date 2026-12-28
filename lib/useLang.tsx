"use client";

import { createContext, useContext, type ReactNode } from "react";
import { page } from "./asset";
import { localise, pick, type Lang } from "./lang";

const LangContext = createContext<Lang>("ms");

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** `t(malay, english)` gives the text for the page's language; `href(path)` a link that stays in it. */
export function useLang() {
  const lang = useContext(LangContext);
  return {
    lang,
    t: <T,>(ms: T, en: T) => pick(lang, ms, en),
    href: (path: string) => page(localise(lang, path)),
  };
}
