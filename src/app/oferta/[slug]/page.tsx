import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTr } from "@/i18n/server";
import { getOffer, getProject, offers, type Project } from "@/lib/data";
import { site, tel } from "@/lib/site";
import { Img } from "@/components/Img";
import { ProjectCard } from "@/components/ProjectCard";
import { QuoteButton } from "@/components/QuoteButton";
import { Lacquer } from "@/components/Lacquer";

export const generateStaticParams = () => offers.map((o) => ({ slug: o.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const o = getOffer((await params).slug);
  if (!o) return {};
  const { pk } = await getTr();
  return { title: pk(o.title), description: pk(o.intro).slice(0, 160), openGraph: { images: [o.hero.src] } };
}

const TOPIC: Record<string, string> = { kuchnie: "kuchnia", "szafy-i-garderoby": "szafa", lazienki: "lazienka", "salon-i-witryny": "salon", "wnetrza-kompleksowe": "wnetrze", "fronty-lakierowane": "fronty" };

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const o = getOffer((await params).slug);
  if (!o) notFound();
  const { lang, tr, pk } = await getTr();
  const rel = o.related.map(getProject).filter(Boolean) as Project[];
  const i = offers.indexOf(o);
  const next = offers[(i + 1) % offers.length];
  const isLac = o.slug === "fronty-lakierowane";

  return (
    <div>
      <header className="ohero">
        <div className="ohero__bg par" data-parallax="0.16">
          <Img img={o.hero} alt={pk(o.title)} priority sizes="100vw" quality={90} />
        </div>
        <div className="proj__shade" />
        <div className="ohero__copy wrap">
          <nav className="crumbs crumbs--light" aria-label="breadcrumbs">
            <Link href="/oferta">{tr("Oferta", "Offer")}</Link>
            <span>/</span>
            <span>{String(i + 1).padStart(2, "0")}</span>
          </nav>
          <h1 className="display display--light rise">{pk(o.title)}</h1>
          <p className="lead lead--light rise" style={{ "--d": ".15s" } as React.CSSProperties}>{pk(o.short)}</p>
        </div>
      </header>

      <section className="osplit wrap sec">
        <div>
          <p className="eyebrow" data-reveal>{tr("Na wymiar", "Made to measure")}</p>
          <p className="statement statement--sm" data-reveal>{pk(o.intro)}</p>
          <div className="proj__ctas" data-reveal>
            <QuoteButton topic={TOPIC[o.slug]}>{isLac ? tr("Zapytaj o fronty", "Ask about fronts") : tr("Umów pomiar", "Book a visit")}</QuoteButton>
            <a className="link-arrow" href={tel(isLac ? site.people[2].phone : site.showroom.phone)}>
              {isLac ? site.people[2].phone : site.showroom.phone} <span aria-hidden>→</span>
            </a>
          </div>
        </div>
        <div className="osplit__side">
          <div className="osplit__img" data-reveal>
            <Img img={o.alt} alt="" sizes="(max-width: 900px) 100vw, 38vw" />
          </div>
          <ol className="plist">
            {o.points.map((pt, k) => (
              <li key={k} data-reveal style={{ "--d": `${k * 0.05}s` } as React.CSSProperties}>
                <span>{String(k + 1).padStart(2, "0")}</span>
                {pk(pt)}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {isLac && (
        <section className="dark lacsec">
          <div className="wrap lacsec__in">
            <div className="lacsec__copy">
              <p className="eyebrow eyebrow--light" data-reveal>{tr("Konfigurator poglądowy", "Try it")}</p>
              <h2 className="h1" data-reveal>{tr("Kolor, front, wykończenie", "Colour, front, finish")}</h2>
              <p className="lead" data-reveal>
                {tr("Pobierz pełną paletę kolorów NCS i wybierz odcień — resztą zajmie się nasza lakiernia.", "Download the full NCS colour palette and pick a shade — our paint shop will do the rest.")}
              </p>
              <div className="lacsec__links" data-reveal>
                <a href={site.ncsPdf} target="_blank" rel="noopener" className="btn btn--light">{tr("Paleta NCS (PDF)", "NCS palette (PDF)")}</a>
              </div>
              <div className="lacsec__people" data-reveal>
                {site.people.filter((p) => p.dept === "lakiernia").map((p) => (
                  <a key={p.phone} href={tel(p.phone)}>
                    <span>{p.name}</span>
                    <b>{p.phone}</b>
                  </a>
                ))}
              </div>
            </div>
            <div data-reveal>
              <Lacquer />
            </div>
          </div>
        </section>
      )}

      {rel.length > 0 && (
        <section className="sec wrap">
          <div className="sec__head sec__head--flush">
            <h2 className="h2" data-reveal>{tr("Realizacje", "Projects")}</h2>
            <Link className="link-arrow" href={o.cat ? `/realizacje?k=${o.cat}` : "/realizacje"} data-reveal>
              {tr("Wszystkie", "All")} <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="pgrid">
            {rel.map((p, k) => (
              <ProjectCard key={p.slug} p={p} lang={lang} ratio={["4/5", "1/1", "4/5"][k % 3]} delay={(k % 3) * 0.08} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
            ))}
          </div>
        </section>
      )}

      <Link href={`/oferta/${next.slug}`} className="nextp" data-cursor={tr("Dalej", "Next")}>
        <div className="nextp__img">
          <Img img={next.hero} alt="" sizes="100vw" />
        </div>
        <div className="nextp__copy wrap">
          <span className="eyebrow eyebrow--light">{tr("Dalej w ofercie", "Next in the offer")}</span>
          <span className="display display--light">{pk(next.title)}</span>
        </div>
      </Link>
    </div>
  );
}
