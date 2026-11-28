import type { Pair } from "@/i18n/lang";

/** Company facts — from mebdab.pl (kontakt / o firmie) and Instagram @mebdab.meble bio. */
export const site = {
  name: "MEB DĄB",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.mebdab.pl",
  since: 1989,
  email: "mebdab@mebdab.pl",
  instagram: "https://www.instagram.com/mebdab.meble/",
  igHandle: "@mebdab.meble",
  ncsPdf: "/docs/paleta-ncs.pdf",
  showroom: {
    label: ["Salon firmowy", "Showroom"] as Pair,
    street: "ul. Bartycka 24/26, pawilon 12A",
    city: "Warszawa",
    cityShort: "Warszawa",
    hours: ["Pon. – Pt. 8:00 – 16:00", "Mon – Fri 8:00 – 16:00"] as Pair,
    phone: "668 289 057",
    map: "https://www.google.com/maps/search/?api=1&query=Bartycka+24%2F26+Warszawa",
  },
  factory: {
    label: ["Zakład produkcyjny i lakiernia", "Factory & paint shop"] as Pair,
    street: "ul. Dąbrowskiej 95",
    city: "Radomsko",
    cityShort: "Radomsko",
    map: "https://www.google.com/maps/search/?api=1&query=D%C4%85browskiej+95+Radomsko",
  },
  people: [
    { name: "Tomasz Popiołek", role: ["Właściciel · produkcja mebli", "Owner · furniture production"] as Pair, phone: "602 472 396", dept: "meble" },
    { name: "Beata Popiołek", role: ["Właścicielka · produkcja mebli", "Owner · furniture production"] as Pair, phone: "600 376 512", dept: "meble" },
    { name: "Hubert Popiołek", role: ["Lakiernia · fronty", "Paint shop · fronts"] as Pair, phone: "602 505 451", dept: "lakiernia" },
    { name: "Adrian Popiołek", role: ["Lakiernia · fronty", "Paint shop · fronts"] as Pair, phone: "604 271 206", dept: "lakiernia" },
  ],
} as const;

export const tel = (p: string) => "tel:+48" + p.replace(/\D/g, "");
export const years = () => new Date().getFullYear() - site.since;
