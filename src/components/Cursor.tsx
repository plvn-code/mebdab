"use client";

import { useEffect, useRef } from "react";

/** Soft follower cursor; grows into a label over [data-cursor] (e.g. «Zobacz»). Fine pointers only. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!;
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      el.dataset.on = "1";
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      if (t) { el.dataset.label = "1"; el.querySelector("span")!.textContent = t.dataset.cursor || ""; }
      else delete el.dataset.label;
    };
    const out = () => delete el.dataset.on;
    addEventListener("pointermove", move);
    document.addEventListener("pointerleave", out);
    raf = requestAnimationFrame(loop);
    return () => {
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", out);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="cursor" ref={ref} aria-hidden>
      <span />
    </div>
  );
}
