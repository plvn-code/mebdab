import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTr } from "@/i18n/server";
import { catLabel, getProject, offers, projects } from "@/lib/data";
import { Img } from "@/components/Img";
import { Gallery } from "@/components/Gallery";
import { ProjectCard } from "@/components/ProjectCard";
import { QuoteButton } from "@/components/QuoteButton";

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const { pk } = await getTr();
  return { title: pk(p.title), description: pk(p.lead), openGraph: { images: [p.imgs[0].src] } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const { lang, tr, pk } = await getTr();
  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const more = projects.filter((x) => x.slug !== p.slug && x.cats.some((c) => p.cats.includes(c)) && x.slug !== next.slug).slice(0, 3);
  const offer = offers.find((o) => o.cat === p.cats[0]);
  const body = lang === "en" ? p.body[1] : p.body[0];
  const hero = p.imgs.find((m) => m.w / m.h > 1.2) ?? p.imgs[0];
  const rest = p.imgs.filter((m) => m !== hero);
  const nextHero = next.imgs.find((m) => m.w / m.h > 1.2) ?? next.imgs[0];

  return (
    <article className="proj">
      <header className="proj__hero">
        <div className="proj__bg par" data-parallax="0.18">
          <Img img={hero} alt={pk(p.title)} priority sizes="100vw" quality={90} />
        </div>
        <div className="proj__shade" />
        <div className="proj__head wrap">
          <nav className="crumbs crumbs--light" aria-label="breadcrumbs">
            <Link href="/realizacje">{tr("Realizacje", "Projects")}</Link>
            <span>/</span>
            <Link href={`/realizacje?k=${p.cats[0]}`}>{pk(catLabel[p.cats[0]])}</Link>
          </nav>
          <h1 className="display display--light rise">{pk(p.title)}</h1>
          <p className="lead lead--light rise" style={{ "--d": ".15s" } as React.CSSProperties}>{pk(p.lead)}</p>
        </div>
      </header>

      <section className="proj__info wrap">
        <dl className="facts" data-reveal>
          {p.facts.map(([k, v], i) => (
            <div key={i}>
              <dt>{pk(k)}</dt>
              <dd>{pk(v)}</dd>
            </div>
          ))}
          <div>
            <dt>{tr("Kategoria", "Category")}</dt>
            <dd>{p.cats.map((c) => pk(catLabel[c])).join(", ")}</dd>
          </div>
        </dl>
        <div className="proj__body">
          {body.map((t, i) => (
            <p key={i} className={i === 0 ? "lead" : ""} data-reveal>
              {t}
            </p>
          ))}
          <div className="proj__ctas" data-reveal>
            <QuoteButton topic={p.cats[0] === "szafy" ? "szafa" : p.cats[0] === "lazienki" ? "lazienka" : p.cats[0] === "salon" ? "salon" : p.cats[0] === "wnetrza" ? "wnetrze" : "kuchnia"}>
              {p.slug === "kuchnia-targowa-2026" ? tr("Zapytaj o tę kuchnię", "Ask about this kitchen") : tr("Chcę podobny projekt", "I want something similar")}
            </QuoteButton>
            {offer && (
              <Link className="link-arrow" href={`/oferta/${offer.slug}`}>
                {pk(offer.title)} <span aria-hidden>→</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      {p.video && (
        <section className="proj__video wrap" data-reveal>
          <video src={p.video} poster={p.imgs[0].src} controls playsInline preload="none" />
          <p className="muted">{tr("Wideo z naszego Instagrama", "Video from our Instagram")}</p>
        </section>
      )}

      {rest.length > 0 && (
        <section className="wrap">
          <Gallery imgs={rest} title={pk(p.title)} />
        </section>
      )}

      <Link href={`/realizacje/${next.slug}`} className="nextp" data-cursor={tr("Dalej", "Next")}>
        <div className="nextp__img">
          <Img img={nextHero} alt="" sizes="100vw" />
        </div>
        <div className="nextp__copy wrap">
          <span className="eyebrow eyebrow--light">{tr("Następna realizacja", "Next project")}</span>
          <span className="display display--light">{pk(next.title)}</span>
        </div>
      </Link>

      {more.length > 0 && (
        <section className="sec wrap">
          <h2 className="h2" data-reveal>{tr("Podobne realizacje", "Similar projects")}</h2>
          <div className="pgrid pgrid--3">
            {more.map((x, i) => (
              <ProjectCard key={x.slug} p={x} lang={lang} delay={i * 0.08} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
