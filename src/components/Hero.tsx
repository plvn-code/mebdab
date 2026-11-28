"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/lib/data";
import { openQuote } from "./QuoteButton";

export type Slide = { img: Img; eyebrow: string; title: string[]; text: string; href: string; link: string; pos?: string };

const DUR = 7000;

/** Full-bleed slideshow: clip-path wipe between photos, slow Ken Burns, masked line-by-line titles, progress bars. */
export function Hero({ slides, cta, scrollLabel }: { slides: Slide[]; cta: string; scrollLabel: string }) {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback(
    (n: number) => {
      setI((cur) => {
        const next = (n + slides.length) % slides.length;
        if (next !== cur) setPrev(cur);
        return next;
      });
    },
    [slides.length],
  );

  useEffect(() => {
    if (paused) return;
    timer.current = setTimeout(() => go(i + 1), DUR);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [i, paused, go]);

  useEffect(() => {
    const t = setTimeout(() => setPrev(null), 1500);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section
      className="hero"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const t = touch.current;
        touch.current = null;
        if (!t) return;
        const dx = e.changedTouches[0].clientX - t.x;
        const dy = e.changedTouches[0].clientY - t.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(i + (dx < 0 ? 1 : -1));
      }}
      aria-roledescription="carousel"
    >
      <div className="hero__media">
        {slides.map((s, n) => (
          <div key={n} className={`hero__slide ${n === i ? "is-on" : ""} ${n === prev ? "is-prev" : ""}`} aria-hidden={n !== i}>
            <Image src={s.img.src} alt="" fill priority={n === 0} sizes="100vw" quality={90} placeholder="blur" blurDataURL={s.img.blur} style={{ objectPosition: s.pos || "50% 50%" }} />
          </div>
        ))}
        <div className="hero__shade" />
      </div>

      <div className="hero__copy">
        {slides.map((s, n) => (
          <div key={n} className={`hero__text ${n === i ? "is-on" : ""}`} aria-hidden={n !== i}>
            <p className="eyebrow eyebrow--light">{s.eyebrow}</p>
            <h1 className="hero__title">
              {s.title.map((l, k) => (
                <span className="line" key={k}>
                  <span style={{ transitionDelay: `${0.15 + k * 0.09}s` }}>{l}</span>
                </span>
              ))}
            </h1>
            <p className="hero__lead">{s.text}</p>
            <div className="hero__ctas">
              <button className="btn btn--light" onClick={() => openQuote()} tabIndex={n === i ? 0 : -1}>
                {cta}
              </button>
              <Link className="link-arrow link-arrow--light" href={s.href} tabIndex={n === i ? 0 : -1}>
                {s.link} <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="hero__ctrl">
        <span className="hero__count">
          <b>{String(i + 1).padStart(2, "0")}</b> / {String(slides.length).padStart(2, "0")}
        </span>
        <div className="hero__bars">
          {slides.map((s, n) => (
            <button key={n} className={`hero__bar ${n === i ? "is-on" : ""} ${n < i ? "is-done" : ""} ${paused ? "is-paused" : ""}`} onClick={() => go(n)} aria-label={s.title.join(" ")}>
              <i style={{ animationDuration: `${DUR}ms` }} />
            </button>
          ))}
        </div>
        <div className="hero__arrows">
          <button onClick={() => go(i - 1)} aria-label="←">
            ←
          </button>
          <button onClick={() => go(i + 1)} aria-label="→">
            →
          </button>
        </div>
      </div>
      <a href="#start" className="hero__scroll">
        <span>{scrollLabel}</span>
        <i />
      </a>
    </section>
  );
}
