import type { Pair } from "@/i18n/lang";

/** Project categories — kept apart from data.ts so client components don't bundle the projects JSON. */
export type CatSlug = "kuchnie" | "szafy" | "lazienki" | "salon" | "wnetrza";
export const catLabel: Record<CatSlug, Pair> = {
  kuchnie: ["Kuchnie", "Kitchens"],
  szafy: ["Szafy i garderoby", "Wardrobes"],
  lazienki: ["Łazienki", "Bathrooms"],
  salon: ["Salon i witryny", "Living & display"],
  wnetrza: ["Wnętrza kompleksowe", "Complete interiors"],
};
export const CATS = Object.keys(catLabel) as CatSlug[];
