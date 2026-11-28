"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

/**
 * One small motion engine for the whole site (no libraries):
 *  [data-reveal]            → sets data-in when it enters the viewport (CSS does the animation)
 *  [data-parallax="0.12"]   → translateY by scroll position (speed = value), on the element's inner media
 *  [data-count="35"]        → counts up once visible (data-suffix optional)
 *  [data-scrub]             → words (.w) light up one by one while the block scrolls through the viewport
 * Respects prefers-reduced-motion.
 */
export function Motion() {
  const pathname = usePathname();
  const params = useSearchParams();

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])"));
    const counts = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const par = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const scrub = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));

    if (reduce || !("IntersectionObserver" in window)) {
      reveal.forEach((el) => (el.dataset.in = "1"));
      counts.forEach((el) => (el.textContent = (el.dataset.count ?? "") + (el.dataset.suffix ?? "")));
      scrub.forEach((el) => el.querySelectorAll(".w").forEach((w) => w.classList.add("on")));
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          if (el.dataset.count !== undefined) runCount(el);
          else el.dataset.in = "1";
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 },
    );
    reveal.forEach((el) => io.observe(el));
    counts.forEach((el) => io.observe(el));

    let raf = 0;
    const frame = () => {
      raf = 0;
      const vh = innerHeight;
      for (const el of par) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const speed = parseFloat(el.dataset.parallax || "0.12");
        const mid = r.top + r.height / 2 - vh / 2;
        el.style.setProperty("--py", `${(-mid * speed).toFixed(1)}px`);
      }
      for (const el of scrub) {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
        const words = el.querySelectorAll(".w");
        const n = Math.round(p * words.length);
        words.forEach((w, i) => w.classList.toggle("on", i < n));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    frame();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname, params]);

  return null;
}

function runCount(el: HTMLElement) {
  const to = parseFloat(el.dataset.count || "0");
  const suffix = el.dataset.suffix ?? "";
  const dur = 1600;
  const t0 = performance.now();
  const tick = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - k, 4);
    el.textContent = Math.round(to * e) + suffix;
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/** Splits a sentence into .w spans for [data-scrub]. */
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span className="w" key={i}>
          {w}{" "}
        </span>
      ))}
    </>
  );
}
