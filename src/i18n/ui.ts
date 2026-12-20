import { getRelativeLocaleUrl } from "astro:i18n";
import { en } from "./en";
import { tr } from "./tr";

export type DeepString<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly DeepString<U>[]
    : { [K in keyof T]: DeepString<T[K]> };

export const dictionaries = { en, tr } as const;
export type Lang = keyof typeof dictionaries;

export function getLocalePaths() {
  return [{ params: { locale: undefined } }, { params: { locale: "tr" } }];
}

export function getDict(lang: Lang) {
  return dictionaries[lang] ?? dictionaries.en;
}

export function getLocalizedUrls(pathname: string) {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  let routePath =
    base && (pathname === base || pathname.startsWith(`${base}/`))
      ? pathname.slice(base.length)
      : pathname;
  routePath = routePath.replace(/^\/tr(\/|$)/, "/").replace(/^\/+/, "");

  return {
    enUrl: getRelativeLocaleUrl("en", routePath),
    trUrl: getRelativeLocaleUrl("tr", routePath),
  };
}
