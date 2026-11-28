"use client";

import { useState } from "react";
import { useLang } from "@/i18n/client";
import type { Pair } from "@/i18n/lang";

/** Example shades only — the real colour comes from the NCS palette (PDF from the client's site). */
const SHADES: { name: Pair; hex: string; ink?: boolean }[] = [
  { name: ["Kreda", "Chalk"], hex: "#ECE8DF", ink: true },
  { name: ["Len", "Linen"], hex: "#D9CFBF", ink: true },
  { name: ["Kaszmir", "Cashmere"], hex: "#BFAE99", ink: true },
  { name: ["Szałwia", "Sage"], hex: "#A3AD95", ink: true },
  { name: ["Leśna zieleń", "Forest green"], hex: "#2C5232" },
  { name: ["Butelkowa", "Bottle green"], hex: "#1F3A33" },
  { name: ["Terakota", "Terracotta"], hex: "#A5654A" },
  { name: ["Grafit", "Graphite"], hex: "#3A3C3D" },
];
const FINISH: { id: "flat" | "flute" | "frame" | "arch"; name: Pair }[] = [
  { id: "flat", name: ["Gładki", "Flat"] },
  { id: "flute", name: ["Ryflowany", "Fluted"] },
  { id: "frame", name: ["Frezowany", "Profiled"] },
  { id: "arch", name: ["Łuk", "Arched"] },
];

/** Interactive «paint shop» demo: pick a shade + front style + sheen, the cabinet re-sprays with a sweep. */
export function Lacquer() {
  const { tr, pk } = useLang();
  const [c, setC] = useState(4);
  const [f, setF] = useState<(typeof FINISH)[number]["id"]>("flute");
  const [gloss, setGloss] = useState(false);
  const [spray, setSpray] = useState(0);
  const shade = SHADES[c];

  const pick = (i: number) => {
    setC(i);
    setSpray((s) => s + 1);
  };

  return (
    <div className="lac" style={{ "--lac": shade.hex } as React.CSSProperties}>
      <div className="lac__stage">
        <div className={`lac__cab lac__cab--${f} ${gloss ? "is-gloss" : ""}`}>
          {[0, 1, 2].map((d) => (
            <div className="lac__door" key={d}>
              <i className="lac__sheen" />
              <i className="lac__handle" />
            </div>
          ))}
          <span key={spray} className="lac__sweep" />
        </div>
        <div className="lac__plinth" />
        <p className="lac__label">
          <span>{pk(shade.name)}</span> · {pk(FINISH.find((x) => x.id === f)!.name)} · {gloss ? tr("połysk", "gloss") : tr("mat", "matt")}
        </p>
      </div>
      <div className="lac__ctrl">
        <p className="eyebrow eyebrow--light">{tr("Kolor", "Colour")}</p>
        <div className="lac__shades">
          {SHADES.map((s, i) => (
            <button key={s.hex} className={i === c ? "on" : ""} style={{ background: s.hex }} onClick={() => pick(i)} aria-label={pk(s.name)} aria-pressed={i === c} title={pk(s.name)} />
          ))}
        </div>
        <p className="eyebrow eyebrow--light">{tr("Front", "Front")}</p>
        <div className="seg">
          {FINISH.map((x) => (
            <button key={x.id} className={x.id === f ? "on" : ""} onClick={() => { setF(x.id); setSpray((s) => s + 1); }} aria-pressed={x.id === f}>
              {pk(x.name)}
            </button>
          ))}
        </div>
        <p className="eyebrow eyebrow--light">{tr("Wykończenie", "Sheen")}</p>
        <div className="seg">
          <button className={!gloss ? "on" : ""} onClick={() => setGloss(false)} aria-pressed={!gloss}>{tr("Mat", "Matt")}</button>
          <button className={gloss ? "on" : ""} onClick={() => setGloss(true)} aria-pressed={gloss}>{tr("Połysk", "Gloss")}</button>
        </div>
        <p className="lac__note">{tr("Odcienie poglądowe. Fronty lakierujemy w kolorach z palety NCS.", "Shades are illustrative. We lacquer fronts in colours from the NCS palette.")}</p>
      </div>
    </div>
  );
}
