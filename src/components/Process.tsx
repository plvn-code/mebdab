"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Img } from "@/lib/data";

export type Step = { n: string; title: string; text: string; img: Img; video?: string };

/** Sticky media column that swaps (with a vertical wipe) as each step scrolls through the middle of the screen. */
export function Process({ steps }: { steps: Step[] }) {
  const [a, setA] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setA(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <div className="proc">
      <div className="proc__media">
        <div className="proc__frame">
          {steps.map((s, i) => (
            <div key={i} className={`proc__img ${i === a ? "on" : ""} ${i < a ? "past" : ""}`}>
              {s.video ? (
                <video src={s.video} poster={s.img.src} muted loop playsInline autoPlay preload="none" />
              ) : (
                <Image src={s.img.src} alt="" fill sizes="(max-width: 900px) 100vw, 45vw" placeholder="blur" blurDataURL={s.img.blur} />
              )}
            </div>
          ))}
          <span className="proc__badge">{steps[a].n}</span>
        </div>
      </div>
      <ol className="proc__steps">
        {steps.map((s, i) => (
          <li key={i} ref={(el) => { refs.current[i] = el; }} data-i={i} className={i === a ? "on" : ""}>
            <span className="proc__n">{s.n}</span>
            <h3 className="h3">{s.title}</h3>
            <p>{s.text}</p>
            <div className="proc__mobimg">
              <Image src={s.img.src} alt="" fill sizes="100vw" placeholder="blur" blurDataURL={s.img.blur} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
