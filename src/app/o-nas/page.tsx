import type { Metadata } from "next";
import Link from "next/link";
import { getTr } from "@/i18n/server";
import { getProject, media } from "@/lib/data";
import { site, tel, years } from "@/lib/site";
import { Img } from "@/components/Img";
import { Leaf } from "@/components/Logo";
import { Words } from "@/components/Motion";
import { QuoteButton } from "@/components/QuoteButton";

export async function generateMetadata(): Promise<Metadata> {
  const { tr } = await getTr();
  return { title: tr("O nas", "About us"), description: tr("MEB DĄB — rodzinna firma stolarska działająca nieprzerwanie od 1989 roku. Radomsko i Warszawa.", "MEB DĄB — a family joinery business working since 1989. Radomsko and Warsaw.") };
}

export default async function Page() {
  const { tr, pk } = await getTr();
  const hero = getProject("wyspa-z-forniru")!.imgs[6];
  const timeline = [
    ["1989", tr("Początek w Radomsku", "It starts in Radomsko"), tr("Rodzinna stolarnia zaczyna od produkcji mebli kuchennych i pokojowych.", "The family workshop begins with kitchen and living-room furniture.")],
    [tr("Rozwój", "Growth"), tr("Nowoczesny park maszynowy", "Modern machinery"), tr("Systematycznie poszerzamy ofertę i inwestujemy w nowoczesne technologie obróbki mebli.", "We keep expanding the range and investing in modern furniture-making technology.")],
    [tr("Lakiernia", "Paint shop"), tr("Własna lakiernia", "Our own paint shop"), tr("Fronty lakierowane, gięte i ryflowane — dla naszych klientów i pracowni stolarskich.", "Lacquered, curved and fluted fronts — for our clients and partner workshops.")],
    [tr("Warszawa", "Warsaw"), tr("Salon na Bartyckiej", "Bartycka showroom"), tr("Firmowy salon meblowy w Warszawie — tu spotykamy się z klientami i dobieramy materiały.", "Our furniture showroom in Warsaw — where we meet clients and choose materials.")],
    ["2025", "Warsaw Home Furniture", tr("Pierwsza kuchnia targowa w Nadarzynie przyciąga tłumy na naszym stoisku.", "Our first fair kitchen in Nadarzyn draws crowds to the stand.")],
    ["2026", tr("„Wnętrza Domów” i targi", "„Wnętrza Domów” & the fair"), tr("Nasze realizacje w magazynie „Wnętrza Domów” i nowa kuchnia na Warsaw Home.", "Our projects in „Wnętrza Domów” magazine and a new kitchen at Warsaw Home.")],
  ];
  const values = [
    [tr("Rzemiosło i technologia", "Craft and technology"), tr("Rzemieślnicza precyzja połączona z nowoczesnym parkiem maszynowym.", "Craft precision combined with modern machinery.")],
    [tr("Kontrola jakości", "Quality control"), tr("Własny zakład i lakiernia — pełna kontrola od projektu, przez produkcję, po montaż.", "Own factory and paint shop — full control from design through production to installation.")],
    [tr("Sprawdzone rozwiązania", "Proven solutions"), tr("Solidne okucia i materiały dopasowane do warunków użytkowania.", "Solid hardware and materials matched to how the furniture will be used.")],
    [tr("Kompleksowo", "End to end"), tr("Pomiar, projekt 3D, produkcja, montaż mebli i sprzętu AGD.", "Measuring, 3D design, production, installation of furniture and appliances.")],
  ];

  return (
    <div>
      <header className="ohero">
        <div className="ohero__bg par" data-parallax="0.16">
          <Img img={hero} alt={tr("Zabudowa MEB DĄB", "MEB DĄB built-ins")} priority sizes="100vw" quality={90} />
        </div>
        <div className="proj__shade" />
        <div className="ohero__copy wrap">
          <p className="eyebrow eyebrow--light rise">{tr("O nas", "About us")}</p>
          <h1 className="display display--light rise">{tr("Rodzinna stolarnia od 1989 roku", "A family joinery since 1989")}</h1>
        </div>
      </header>

      <section className="sec wrap about">
        <p className="statement" data-scrub>
          <Words text={tr(`MebDąb to rodzinna firma stolarska działająca nieprzerwanie od 1989 roku. Od ponad ${years()} lat projektujemy, produkujemy i montujemy meble na wymiar.`, `MebDąb is a family joinery business that has worked without a break since 1989. For more than ${years()} years we have been designing, making and installing bespoke furniture.`)} />
        </p>
        <div className="about__cols">
          <p data-reveal>
            {tr(
              "Nasza historia rozpoczęła się w Radomsku od produkcji mebli kuchennych i pokojowych. Wraz z rozwojem firmy systematycznie poszerzaliśmy ofertę oraz inwestowaliśmy w nowoczesny park maszynowy, dzięki czemu dziś realizujemy zarówno standardowe, jak i najbardziej wymagające projekty — dla klientów indywidualnych oraz we współpracy ze studiami architektonicznymi.",
              "Our story began in Radomsko with kitchen and living-room furniture. As the company grew we kept widening the offer and investing in modern machinery — so today we take on standard and the most demanding projects alike, for private clients and together with architecture studios.",
            )}
          </p>
          <p data-reveal style={{ "--d": ".1s" } as React.CSSProperties}>
            {tr(
              "Stawiamy na wysokiej jakości materiały. Wykonujemy meble z fornirów naturalnych oraz modyfikowanych, a naszą specjalnością są fronty lakierowane, gięte oraz ryflowane. Każdą realizację prowadzimy kompleksowo — od pomiaru i projektu, przez produkcję, aż po profesjonalny montaż.",
              "We rely on high-quality materials. We work with natural and engineered veneers, and our speciality is lacquered, curved and fluted fronts. We run every project end to end — from measuring and design, through production, to professional installation.",
            )}
          </p>
        </div>
      </section>

      <section className="about__pics wrap">
        <div className="about__pic about__pic--a" data-reveal><Img img={media.lakier[0]} alt={tr("Front lakierowany", "Lacquered front")} sizes="(max-width: 900px) 50vw, 25vw" /></div>
        <div className="about__pic about__pic--b" data-reveal style={{ "--d": ".1s" } as React.CSSProperties}><Img img={getProject("kuchnia-targowa-2025")!.imgs[0]} alt={tr("Kuchnia targowa", "Fair kitchen")} sizes="(max-width: 900px) 50vw, 30vw" /></div>
        <div className="about__pic about__pic--c" data-reveal style={{ "--d": ".2s" } as React.CSSProperties}><Img img={media.czeczot[3]} alt={tr("Fornir", "Veneer")} sizes="(max-width: 900px) 50vw, 22vw" /></div>
      </section>

      <section className="sec wrap">
        <div className="sec__head sec__head--flush">
          <h2 className="h2" data-reveal>{tr("Nasza droga", "Our story")}</h2>
        </div>
        <ol className="tl">
          {timeline.map(([y, t, d], i) => (
            <li key={i} data-reveal style={{ "--d": `${(i % 3) * 0.07}s` } as React.CSSProperties}>
              <span className="tl__y">{y}</span>
              <h3 className="h3">{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="dark sec">
        <div className="wrap values">
          <div>
            <p className="eyebrow eyebrow--light" data-reveal>{tr("Jak pracujemy", "How we work")}</p>
            <h2 className="h1" data-reveal>{tr("Meble funkcjonalne, trwałe i piękne", "Furniture that works, lasts and looks good")}</h2>
          </div>
          <div className="values__grid">
            {values.map(([t, d], i) => (
              <div key={i} data-reveal style={{ "--d": `${i * 0.07}s` } as React.CSSProperties}>
                <span className="values__n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h3">{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec wrap">
        <div className="sec__head sec__head--flush">
          <div>
            <p className="eyebrow" data-reveal>{tr("Zespół", "Team")}</p>
            <h2 className="h2" data-reveal>{tr("Ludzie, którzy stoją za naszym sukcesem", "The people behind our work")}</h2>
          </div>
        </div>
        <div className="team">
          {site.people.map((p, i) => (
            <a key={p.phone} href={tel(p.phone)} className="team__c" data-reveal style={{ "--d": `${i * 0.07}s` } as React.CSSProperties}>
              <Leaf />
              <span className="team__n">{p.name}</span>
              <span className="muted">{pk(p.role)}</span>
              <span className="team__p">{p.phone}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="cta-band wrap" data-reveal>
        <p className="h2">{tr("Odwiedź nasz salon na Bartyckiej.", "Visit our showroom on Bartycka.")}</p>
        <div className="proj__ctas">
          <QuoteButton>{tr("Umów spotkanie", "Book a meeting")}</QuoteButton>
          <Link href="/kontakt" className="link-arrow">{tr("Kontakt", "Contact")} <span aria-hidden>→</span></Link>
        </div>
      </section>
    </div>
  );
}
