"use client";

import { useEffect, useState } from "react";
import { Leaf } from "./Logo";

/** First-visit intro (once per session): the oak leaf draws itself, wordmark rises, curtain lifts. */
export function Intro() {
  const [st, setSt] = useState<"run" | "out" | "gone">("run");
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("md_intro") === "1"; sessionStorage.setItem("md_intro", "1"); } catch {}
    if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) { setSt("gone"); return; }
    const a = setTimeout(() => setSt("out"), 1900);
    const b = setTimeout(() => setSt("gone"), 2900);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (st === "gone") return null;
  return (
    <div className={`intro ${st === "out" ? "is-out" : ""}`} aria-hidden>
      <div className="intro__in">
        <Leaf draw />
        <p className="intro__word"><span>MEB DĄB</span></p>
        <p className="intro__sub"><span>Radomsko · Warszawa · od 1989</span></p>
      </div>
    </div>
  );
}
