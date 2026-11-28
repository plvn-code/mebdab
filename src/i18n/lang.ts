/** Site languages: Polish (default — the company is in Poland) and English. The choice lives in a cookie. */
export type Lang = "pl" | "en";
export const LANGS: Lang[] = ["pl", "en"];
export const LANG_COOKIE = "md_lang";
export const isLang = (v: unknown): v is Lang => v === "pl" || v === "en";

/** Inline translation: tr("Kuchnie", "Kitchens"). Keeps both texts side by side in the code. */
export type Tr = (pl: string, en: string) => string;
export const makeTr =
  (lang: Lang): Tr =>
  (pl, en) =>
    lang === "en" ? en : pl;

/** A [pl, en] pair from the data files. */
export type Pair = [string, string];
export const pick = (p: Pair, lang: Lang) => (lang === "en" ? p[1] : p[0]);
