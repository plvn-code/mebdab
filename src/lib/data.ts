import projectsJson from "@/data/projects.json";
import mediaJson from "@/data/media.json";
import type { Pair } from "@/i18n/lang";

export type Img = { src: string; w: number; h: number; blur: string };
import type { CatSlug } from "./cats";
export { catLabel, CATS, type CatSlug } from "./cats";
export type Project = {
  slug: string;
  cats: CatSlug[];
  featured?: boolean;
  press?: boolean;
  title: Pair;
  lead: Pair;
  body: [string[], string[]];
  facts: [Pair, Pair][];
  imgs: Img[];
  video?: string;
};

export const projects = projectsJson as unknown as Project[];
export const media = mediaJson as unknown as Record<string, Img[]>;
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
const P = (slug: string) => getProject(slug)!;

/** Offer lines. Texts are based on mebdab.pl («Oferta», «O firmie») and the Instagram captions. */
export type Offer = {
  slug: string;
  cat?: CatSlug;
  title: Pair;
  short: Pair;
  intro: Pair;
  points: Pair[];
  cover: Img;
  /** landscape photo for the page header (cover is portrait-friendly for rails/menus) */
  hero: Img;
  alt: Img;
  related: string[];
};

export const offers: Offer[] = [
  {
    slug: "kuchnie",
    cat: "kuchnie",
    title: ["Kuchnie na wymiar", "Bespoke kitchens"],
    short: ["Wyspy, witryny, spiżarnie", "Islands, display cabinets, pantries"],
    intro: [
      "Projektujemy i wykonujemy kuchnie dopasowane do układu pomieszczenia, stylu wnętrza oraz codziennych potrzeb domowników. Dbamy o funkcjonalny rozkład szafek, wygodne przechowywanie i estetyczne wykończenie — a na koniec montujemy meble razem ze sprzętem AGD.",
      "We design and build kitchens fitted to the layout of the room, the style of the interior and the everyday needs of the household. We take care of a practical cabinet layout, easy storage and a beautiful finish — and we install the furniture together with the appliances.",
    ],
    points: [
      ["Wyspy kuchenne — także zaoblone i ryflowane", "Kitchen islands — rounded and fluted too"],
      ["Fronty lakierowane, fornir naturalny i dekory drewna", "Lacquered fronts, natural veneer and wood decors"],
      ["Witryny z podświetleniem i szkłem", "Lit glazed display cabinets"],
      ["Zabudowy wysokie i ukryte spiżarnie", "Tall units and hidden pantries"],
      ["Szuflady, cargo i systemy przechowywania", "Drawers, pull-outs and storage systems"],
      ["Montaż mebli i sprzętu AGD", "Installation of furniture and appliances"],
    ],
    cover: P("wyspa-z-forniru").imgs[0],
    hero: P("wyspa-z-forniru").imgs[0],
    alt: P("zielona-wyspa").imgs[0],
    related: ["wyspa-z-forniru", "zielona-wyspa", "kuchnia-targowa-2025", "forest-hub-popowo", "fronty-frezowane", "ryflowana-wyspa", "nowoczesnie-i-otulajaco", "prostota-z-witryna", "biel-drewno-spizarnia", "cieplo-i-czern", "lesny-dekor", "fornir-i-swiatlo"],
  },
  {
    slug: "szafy-i-garderoby",
    cat: "szafy",
    title: ["Szafy i garderoby", "Wardrobes & walk-ins"],
    short: ["Wnękowe, przesuwne, nietypowe", "Built-in, sliding, made for odd spaces"],
    intro: [
      "Tworzymy szafy wnękowe na wymiar, które pozwalają maksymalnie wykorzystać dostępną przestrzeń — w przedpokoju, sypialni czy pokoju dziecięcym. Wykonujemy też garderoby z półkami, drążkami, szufladami i systemami przechowywania na odzież, obuwie oraz dodatki.",
      "We build made-to-measure built-in wardrobes that make the most of every centimetre — in the hallway, bedroom or children's room. We also make walk-in closets with shelves, rails, drawers and storage systems for clothes, shoes and accessories.",
    ],
    points: [
      ["Szafy wnękowe i przesuwne", "Built-in and sliding wardrobes"],
      ["Fronty lakierowane, lustrzane, frezowane", "Lacquered, mirrored and profiled fronts"],
      ["Zaoblone boki i łuki", "Rounded sides and arches"],
      ["Zabudowy pod skosami i nietypowe wnęki", "Units under slopes and in unusual recesses"],
      ["Garderoby z indywidualnym układem wnętrza", "Walk-ins with a layout of your choice"],
      ["Pomoc w doborze materiałów i kolorów", "Help choosing materials and colours"],
    ],
    cover: P("szafy-lakierowane").imgs[0],
    hero: P("wyspa-z-forniru").imgs[7],
    alt: P("szafy-na-wymiar").imgs[0],
    related: ["szafy-lakierowane", "szafy-na-wymiar", "drewno-i-czern"],
  },
  {
    slug: "lazienki",
    cat: "lazienki",
    title: ["Meble łazienkowe", "Bathroom furniture"],
    short: ["Fornir, lakier, zaoblenia", "Veneer, lacquer, curves"],
    intro: [
      "Meble łazienkowe na wymiar z naturalnego forniru i lakierowanego MDF-u. Dopasowujemy szafki do umywalek, wnęk i instalacji — tak, by łazienka była spójna z resztą domu i odporna na codzienne użytkowanie.",
      "Made-to-measure bathroom furniture in natural veneer and lacquered MDF. We fit the units to the basins, recesses and plumbing — so the bathroom matches the rest of the home and stands up to daily use.",
    ],
    points: [
      ["Szafki podumywalkowe wiszące i stojące", "Wall-hung and floor-standing vanity units"],
      ["Zaoblenia z fornirowanego MDF-u", "Curves in veneered MDF"],
      ["Słupki i zabudowy wnęk", "Tall cabinets and recess built-ins"],
      ["Fronty lakierowane w kolorach NCS", "Lacquered fronts in NCS colours"],
    ],
    cover: P("dwie-lazienki").imgs[0],
    hero: P("ponadczasowe-mieszkanie").imgs[2],
    alt: P("ponadczasowe-mieszkanie").imgs[2],
    related: ["dwie-lazienki", "lazienka-drewno-czern", "ponadczasowe-mieszkanie", "cieplo-i-czern"],
  },
  {
    slug: "salon-i-witryny",
    cat: "salon",
    title: ["Salon, witryny i biuro", "Living, display & office"],
    short: ["Zabudowy RTV, regały, lamele", "Media walls, shelving, slats"],
    intro: [
      "Meble pokojowe na wymiar: zabudowy RTV, witryny, regały i biblioteki, lamele ścienne, konsole, maskownice grzejników oraz zabudowy biurowe — także do biur i lokali usługowych.",
      "Bespoke living-room furniture: media walls, display cabinets, shelving and libraries, wall slats, consoles, radiator covers and office built-ins — for homes, offices and commercial spaces.",
    ],
    points: [
      ["Zabudowy RTV z forniru i szkła", "Media walls in veneer and glass"],
      ["Witryny i biblioteki z podświetleniem", "Lit display cabinets and libraries"],
      ["Lamele i panele tapicerowane", "Wall slats and upholstered panels"],
      ["Konsole, maskownice grzejników", "Consoles and radiator covers"],
      ["Meble biurowe i do lokali usługowych", "Office and commercial furniture"],
    ],
    cover: P("rtv-fornir-szklo").imgs[0],
    hero: P("ponadczasowe-mieszkanie").imgs[5],
    alt: P("zielona-wyspa").imgs[1],
    related: ["rtv-fornir-szklo", "witryna-idealna", "zielona-wyspa", "drewno-i-czern", "lamele-konsola-biuro"],
  },
  {
    slug: "wnetrza-kompleksowe",
    cat: "wnetrza",
    title: ["Wnętrza kompleksowo", "Complete interiors"],
    short: ["Dom, mieszkanie, apartament", "Houses, apartments, rentals"],
    intro: [
      "Wykonujemy meble na wymiar do całych domów, mieszkań, apartamentów, biur oraz lokali usługowych. Pracujemy z klientami indywidualnymi i ze studiami architektonicznymi — przekładamy projekt na spójną zabudowę od kuchni, przez łazienki i garderoby, po szafy i salon.",
      "We make bespoke furniture for entire houses, apartments, offices and commercial spaces. We work with private clients and with architecture studios — turning a design into one coherent fit-out, from kitchen and bathrooms to wardrobes and the living room.",
    ],
    points: [
      ["Jedna pracownia — wszystkie pomieszczenia", "One workshop — every room"],
      ["Współpraca z architektami i projektantami", "Collaboration with architects and designers"],
      ["Realizacje publikowane w „Wnętrzach Domów”", "Projects featured in „Wnętrza Domów”"],
      ["Domy na wynajem i lokale usługowe", "Rental houses and commercial spaces"],
    ],
    cover: P("ponadczasowe-mieszkanie").imgs[0],
    hero: P("ponadczasowe-mieszkanie").imgs[0],
    alt: P("wyspa-z-forniru").imgs[6],
    related: ["ponadczasowe-mieszkanie", "wyspa-z-forniru", "ryflowana-wyspa", "forest-hub-popowo", "drewno-i-czern"],
  },
  {
    slug: "fronty-lakierowane",
    title: ["Fronty lakierowane", "Lacquered fronts"],
    short: ["Własna lakiernia w Radomsku", "Our own paint shop in Radomsko"],
    intro: [
      "Naszym dużym atutem jest własna lakiernia. Specjalizujemy się w produkcji frontów lakierowanych, giętych oraz ryflowanych — dla naszych klientów i we współpracy z pracowniami stolarskimi. Pełna kontrola jakości: od surowej płyty po gotowy, polakierowany front.",
      "Our great advantage is our own paint shop. We specialise in lacquered, curved and fluted fronts — for our own clients and for partner joinery workshops. Full quality control, from raw board to the finished lacquered front.",
    ],
    points: [
      ["Fronty gładkie, frezowane i ryflowane", "Flat, profiled and fluted fronts"],
      ["Fronty gięte i zaoblone", "Curved and rounded fronts"],
      ["Kolory z palety NCS", "Colours from the NCS palette"],
      ["Produkcja dla pracowni stolarskich", "Production for joinery workshops"],
    ],
    cover: P("szafy-lakierowane").imgs[1],
    hero: P("ponadczasowe-mieszkanie").imgs[3],
    alt: P("kuchnia-targowa-2025").imgs[0],
    related: ["szafy-lakierowane", "fronty-frezowane", "kuchnia-targowa-2025", "zielona-wyspa", "wyspa-z-forniru", "dwie-lazienki"],
  },
];

export const getOffer = (slug: string) => offers.find((o) => o.slug === slug);

