"use client";

import { useEffect, useRef, useState } from "react";

/** Horizontal rail (Lumens-style category carousel): native scroll-snap + arrows + mouse drag + progress line. */
export function Rail({ children, label, className = "" }: { children: React.ReactNode; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [edge, setEdge] = useState({ s: true, e: false });

  useEffect(() => {
    const el = ref.current!;
    const upd = () => {
      const max = el.scrollWidth - el.clientWidth;
      setP(max > 0 ? el.scrollLeft / max : 0);
      setEdge({ s: el.scrollLeft < 8, e: el.scrollLeft > max - 8 });
    };
    upd();
    el.addEventListener("scroll", upd, { passive: true });
    addEventListener("resize", upd);
    // drag to scroll (mouse only)
    let down = false, x0 = 0, s0 = 0, moved = false;
    const md = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft;
    };
    const mm = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 5) { moved = true; el.classList.add("dragging"); }
      el.scrollLeft = s0 - dx;
    };
    const mu = () => { down = false; el.classList.remove("dragging"); };
    const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    el.addEventListener("pointerdown", md);
    addEventListener("pointermove", mm);
    addEventListener("pointerup", mu);
    el.addEventListener("click", click, true);
    return () => {
      el.removeEventListener("scroll", upd);
      removeEventListener("resize", upd);
      el.removeEventListener("pointerdown", md);
      removeEventListener("pointermove", mm);
      removeEventListener("pointerup", mu);
      el.removeEventListener("click", click, true);
    };
  }, []);

  const by = (d: number) => {
    const el = ref.current!;
    el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className={`rail ${className}`}>
      <div className="rail__track" ref={ref} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="rail__ui">
        <div className="rail__line">
          <i style={{ transform: `scaleX(${0.12 + p * 0.88})` }} />
        </div>
        <div className="rail__arrows">
          <button onClick={() => by(-1)} disabled={edge.s} aria-label="←">←</button>
          <button onClick={() => by(1)} disabled={edge.e} aria-label="→">→</button>
        </div>
      </div>
    </div>
  );
}
