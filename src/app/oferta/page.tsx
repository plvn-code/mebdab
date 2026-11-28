import type { Metadata } from "next";
import Link from "next/link";
import { getTr } from "@/i18n/server";
import { offers } from "@/lib/data";
import { Img } from "@/components/Img";
import { QuoteButton } from "@/components/QuoteButton";

export async function generateMetadata(): Promise<Metadata> {
  const { tr } = await getTr();
  return { title: tr("Oferta", "Offer"), description: tr("Meble na wymiar do domów, mieszkań, apartamentów, biur i lokali usługowych.", "Bespoke furniture for homes, apartments, offices and commercial spaces.") };
}

export default async function Page() {
  const { tr, pk } = await getTr();
  return (
    <div className="page">
      <header className="phead wrap">
        <p className="eyebrow" data-reveal>{tr("Nasza oferta", "Our offer")}</p>
        <h1 className="display" data-reveal>{tr("Meble dopasowane do Twojego wnętrza", "Furniture fitted to your interior")}</h1>
        <p className="lead phead__lead" data-reveal>
          {tr(
            "Wykonujemy meble na wymiar do domów, mieszkań, apartamentów, biur oraz lokali usługowych — wszędzie tam, gdzie liczy się funkcjonalność, estetyka i maksymalne wykorzystanie przestrzeni.",
            "We make bespoke furniture for houses, apartments, offices and commercial spaces — wherever function, beauty and making the most of the space matter.",
          )}
        </p>
      </header>
      <div className="olist wrap">
        {offers.map((o, i) => (
          <Link href={`/oferta/${o.slug}`} key={o.slug} className={`orow ${i % 2 ? "orow--flip" : ""}`} data-cursor={tr("Zobacz", "View")}>
            <div className="orow__img" data-reveal>
              <div className="par" data-parallax="0.06">
                <Img img={o.cover} alt={pk(o.title)} sizes="(max-width: 900px) 100vw, 55vw" />
              </div>
            </div>
            <div className="orow__copy">
              <span className="orow__n" data-reveal>{String(i + 1).padStart(2, "0")}</span>
              <h2 className="h1" data-reveal>{pk(o.title)}</h2>
              <p className="lead" data-reveal>{pk(o.intro).split(". ")[0]}.</p>
              <ul className="ticks" data-reveal>
                {o.points.slice(0, 4).map((pt, k) => (
                  <li key={k}>{pk(pt)}</li>
                ))}
              </ul>
              <span className="link-arrow" data-reveal>{tr("Więcej", "More")} <span aria-hidden>→</span></span>
            </div>
          </Link>
        ))}
      </div>
      <section className="cta-band wrap" data-reveal>
        <p className="h2">{tr("Nie widzisz tego, czego szukasz? Zrobimy to na wymiar.", "Don't see what you need? We'll make it to measure.")}</p>
        <QuoteButton>{tr("Napisz do nas", "Write to us")}</QuoteButton>
      </section>
    </div>
  );
}
