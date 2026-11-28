import Link from "next/link";
import type { Project } from "@/lib/data";
import type { Lang } from "@/i18n/lang";
import { catLabel } from "@/lib/cats";
import { pick } from "@/i18n/lang";
import { Img } from "./Img";

/** Project tile: image with clip reveal + slow zoom on hover, serif title, category + photo count. */
export function ProjectCard({ p, lang, ratio = "4/5", sizes = "(max-width: 700px) 100vw, 33vw", delay = 0, imgIndex = 0 }: { p: Project; lang: Lang; ratio?: string; sizes?: string; delay?: number; imgIndex?: number }) {
  const t = pick(p.title, lang);
  return (
    <Link href={`/realizacje/${p.slug}`} className="pcard" data-reveal style={{ "--d": `${delay}s` } as React.CSSProperties} data-cursor={lang === "en" ? "View" : "Zobacz"}>
      <div className="pcard__img" style={{ aspectRatio: ratio }}>
        <Img img={p.imgs[imgIndex] ?? p.imgs[0]} alt={t} sizes={sizes} />
        {p.video && <span className="pcard__badge">▶ {lang === "en" ? "Video" : "Wideo"}</span>}
        {p.press && <span className="pcard__badge pcard__badge--press">„Wnętrza Domów”</span>}
      </div>
      <div className="pcard__meta">
        <span>{pick(catLabel[p.cats[0]], lang)}</span>
        <span>{p.imgs.length} {lang === "en" ? "photos" : "zdj."}</span>
      </div>
      <h3 className="pcard__t">{t}</h3>
    </Link>
  );
}
