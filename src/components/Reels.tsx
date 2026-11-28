"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/client";

export type Reel = { src: string; poster: string; title: string; tag: string };

/** Vertical reels from the client's Instagram: play muted on hover / when centred on touch; click → fullscreen with sound. */
export function Reels({ reels }: { reels: Reel[] }) {
  const { tr } = useLang();
  const [full, setFull] = useState<number | null>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(hover: hover)").matches) return;
    const vids = Array.from(wrap.current!.querySelectorAll("video"));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target as HTMLVideoElement;
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }), { threshold: 0.7 });
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setFull(null);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);

  return (
    <>
      <div className="reels" ref={wrap}>
        {reels.map((r, i) => (
          <button
            key={r.src}
            className="reel"
            data-reveal
            style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
            data-cursor={tr("Odtwórz", "Play")}
            onMouseEnter={(e) => e.currentTarget.querySelector("video")?.play().catch(() => {})}
            onMouseLeave={(e) => e.currentTarget.querySelector("video")?.pause()}
            onClick={() => setFull(i)}
          >
            <video src={r.src} poster={r.poster} muted loop playsInline preload="none" />
            <span className="reel__tag">{r.tag}</span>
            <span className="reel__title">{r.title}</span>
            <span className="reel__play" aria-hidden>▶</span>
          </button>
        ))}
      </div>
      {full !== null && (
        <div className="vmodal" role="dialog" aria-modal="true" onClick={() => setFull(null)}>
          <video src={reels[full].src} poster={reels[full].poster} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} />
          <button className="vmodal__x" aria-label={tr("Zamknij", "Close")}>×</button>
        </div>
      )}
    </>
  );
}
