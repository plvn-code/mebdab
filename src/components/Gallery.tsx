"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Img } from "@/lib/data";
import { useLang } from "@/i18n/client";

/** Editorial project gallery (rhythm: wide / pair / wide…) + full-screen lightbox with keys & swipe. */
export function Gallery({ imgs, title }: { imgs: Img[]; title: string }) {
  const { tr } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + imgs.length) % imgs.length)), [imgs.length]);

  useEffect(() => {
    if (open === null) return;
    document.documentElement.classList.add("lock");
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", key);
    return () => {
      removeEventListener("keydown", key);
      document.documentElement.classList.remove("lock");
    };
  }, [open, close, step]);

  // layout: landscape images go wide, portrait ones pair up
  const blocks: number[][] = [];
  let pend: number[] = [];
  imgs.forEach((im, i) => {
    if (im.w / im.h > 1.15) {
      blocks.push([i]);
    } else {
      pend.push(i);
      if (pend.length === 2) { blocks.push(pend); pend = []; }
    }
  });
  if (pend.length) blocks.push(pend);

  let x0 = 0;
  return (
    <>
      <div className="gal">
        {blocks.map((b, bi) => (
          <div key={bi} className={`gal__row gal__row--${b.length === 1 ? (imgs[b[0]].w > imgs[b[0]].h ? "wide" : "solo") : "pair"}`}>
            {b.map((i) => (
              <button key={i} className="gal__item" data-reveal data-cursor="+" onClick={() => setOpen(i)} style={{ aspectRatio: `${imgs[i].w}/${imgs[i].h}` }} aria-label={`${title} — ${tr("zdjęcie", "photo")} ${i + 1}`}>
                <Image src={imgs[i].src} alt={`${title} — ${i + 1}`} fill sizes={b.length === 1 ? "90vw" : "45vw"} placeholder="blur" blurDataURL={imgs[i].blur} quality={85} />
              </button>
            ))}
          </div>
        ))}
      </div>
      {open !== null && (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          onClick={close}
          onTouchStart={(e) => (x0 = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - x0;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="lb__img" key={open} onClick={(e) => e.stopPropagation()}>
            <Image src={imgs[open].src} alt={`${title} — ${open + 1}`} fill sizes="100vw" quality={90} style={{ objectFit: "contain" }} />
          </div>
          <button className="lb__x" onClick={close} aria-label={tr("Zamknij", "Close")}>×</button>
          <button className="lb__nav lb__nav--p" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="←">←</button>
          <button className="lb__nav lb__nav--n" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="→">→</button>
          <p className="lb__count">{open + 1} / {imgs.length}</p>
        </div>
      )}
    </>
  );
}
