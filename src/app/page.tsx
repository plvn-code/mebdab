import Link from "next/link";
import { getTr } from "@/i18n/server";
import { getProject, media, offers, projects } from "@/lib/data";
import { site, years } from "@/lib/site";
import { Hero, type Slide } from "@/components/Hero";
import { Rail } from "@/components/Rail";
import { Img } from "@/components/Img";
import { Words } from "@/components/Motion";
import { Marquee } from "@/components/Marquee";
import { Process } from "@/components/Process";
import { Lacquer } from "@/components/Lacquer";
import { Reels } from "@/components/Reels";
import { ContactForm } from "@/components/ContactForm";
import { ProjectCard } from "@/components/ProjectCard";

const P = (s: string) => getProject(s)!;

export default async function Home() {
  const { lang, tr, pk } = await getTr();

  const slides: Slide[] = [
    {
      img: P("wyspa-z-forniru").imgs[0],
      eyebrow: tr("Kuchnie na wymiar · od 1989", "Bespoke kitchens · since 1989"),
      title: tr("Kuchnie, które|stają się|sercem domu", "Kitchens that|become the heart|of the home").split("|"),
      text: tr("Pomiar, projekt 3D, produkcja we własnym zakładzie i montaż — razem ze sprzętem AGD.", "Measuring, 3D design, production in our own factory and installation — appliances included."),
      href: "/oferta/kuchnie",
      link: tr("Kuchnie", "Kitchens"),
      pos: "50% 60%",
    },
    {
      img: P("ponadczasowe-mieszkanie").imgs[0],
      eyebrow: tr("Własna lakiernia w Radomsku", "Our own paint shop in Radomsko"),
      title: tr("Produkcja|frontów|lakierowanych", "Lacquered|fronts, made|in-house").split("|"),
      text: tr("Fronty gładkie, frezowane, ryflowane i gięte — w kolorach z palety NCS.", "Flat, profiled, fluted and curved fronts — in colours from the NCS palette."),
      href: "/oferta/fronty-lakierowane",
      link: tr("Lakiernia", "Paint shop"),
    },
    {
      img: P("wyspa-z-forniru").imgs[7],
      eyebrow: tr("Szafy · garderoby · zabudowy", "Wardrobes · walk-ins · built-ins"),
      title: tr("Szafy wnękowe|i nietypowe|zabudowy", "Built-in wardrobes|and one-off|joinery").split("|"),
      text: tr("Wykorzystujemy każdy centymetr — od przedpokoju po skosy na poddaszu.", "We use every centimetre — from the hallway to sloped attic ceilings."),
      href: "/oferta/szafy-i-garderoby",
      link: tr("Szafy i garderoby", "Wardrobes"),
    },
  ];

  const featured = P("wyspa-z-forniru");
  const collage = ["zielona-wyspa", "kuchnia-targowa-2025", "szafy-lakierowane", "dwie-lazienki", "rtv-fornir-szklo", "forest-hub-popowo"].map(P);

  const steps = [
    {
      n: "01",
      title: tr("Pomiar i rozmowa", "Measuring & brief"),
      text: tr("Przyjeżdżamy na pomiar, analizujemy wymiary i rozmawiamy o tym, jak korzystasz z wnętrza. Każde zlecenie zaczyna się od dokładnych liczb.", "We come to measure, analyse the space and talk about how you use it. Every job starts with precise numbers."),
      img: P("biel-drewno-spizarnia").imgs[1],
    },
    {
      n: "02",
      title: tr("Projekt 3D", "3D design"),
      text: tr("Zanim powstanie zabudowa, powstaje jej wizualizacja. Widzisz, jak będzie wyglądać Twoja kuchnia czy szafa — i możesz wprowadzić zmiany, zanim projekt stanie się rzeczywistością.", "Before the furniture exists, its visualisation does. You see your future kitchen or wardrobe — and can change it before it becomes real."),
      img: media.viz[0],
      video: "/video/Df14H5Asp76.mp4",
    },
    {
      n: "03",
      title: tr("Dobór materiałów", "Materials & colours"),
      text: tr("Spotykamy się na dobór kolorów, materiałów i detali: fornir naturalny i modyfikowany, dekory drewna, lakier w kolorach NCS, okucia.", "We meet to choose colours, materials and details: natural and engineered veneer, wood decors, NCS lacquer, hardware."),
      img: media.czeczot[0],
    },
    {
      n: "04",
      title: tr("Produkcja i lakiernia", "Production & paint shop"),
      text: tr("Meble powstają w naszym zakładzie w Radomsku — na nowoczesnym parku maszynowym, z frontami z własnej lakierni. Pełna kontrola jakości na każdym etapie.", "Furniture is made in our Radomsko factory — on modern machinery, with fronts from our own paint shop. Full quality control at every step."),
      img: media.lakier[0],
    },
    {
      n: "05",
      title: tr("Montaż z gwarancją", "Installation & warranty"),
      text: tr("Profesjonalnie montujemy meble i sprzęt AGD. Oddajemy gotowe wnętrze — meble na wymiar z gwarancją.", "We professionally install the furniture and appliances, and hand over a finished room — bespoke furniture with a warranty."),
      img: P("biel-drewno-spizarnia").imgs[9],
    },
  ];

  const reels = [
    { src: "/video/DfPSkgAide3.mp4", poster: P("fornir-i-swiatlo").imgs[0].src, title: tr("Fornir i światło w witrynie", "Veneer and light in a display cabinet"), tag: tr("Realizacja", "Project") },
    { src: "/video/De39uMhC5aW.mp4", poster: P("kuchnia-targowa-2026").imgs[0].src, title: tr("Nasza kuchnia na Warsaw Home 2026", "Our kitchen at Warsaw Home 2026"), tag: tr("Targi", "Fair") },
    { src: "/video/DQR_9RCDARR.mp4", poster: media.fair[0].src, title: tr("Stoisko MEB DĄB, Nadarzyn 2025", "MEB DĄB stand, Nadarzyn 2025"), tag: tr("Targi", "Fair") },
    { src: "/video/C7PdV4HI11b.mp4", poster: P("sztukateria-szyk-studio").imgs[0].src, title: tr("Kuchnia ze sztukaterią · Szyk Studio", "Kitchen with mouldings · Szyk Studio"), tag: tr("Realizacja", "Project") },
  ];

  return (
    <>
      <Hero slides={slides} cta={tr("Umów pomiar", "Book a visit")} scrollLabel={tr("Przewiń", "Scroll")} />

      {/* Statement + numbers */}
      <section className="intro-s wrap" id="start">
        <p className="eyebrow" data-reveal>{tr("Rodzinna stolarnia · Radomsko · Warszawa", "Family joinery · Radomsko · Warsaw")}</p>
        <p className="statement" data-scrub>
          <Words
            text={tr(
              "Od 1989 roku projektujemy, produkujemy i montujemy meble na wymiar — łącząc rzemieślniczą precyzję z nowoczesną technologią i własną lakiernią.",
              "Since 1989 we have been designing, making and installing bespoke furniture — combining craft precision with modern technology and our own paint shop.",
            )}
          />
        </p>
        <div className="stats">
          <div data-reveal>
            <b data-count={years()} data-suffix="+">{years()}+</b>
            <span>{tr("lat doświadczenia", "years of experience")}</span>
          </div>
          <div data-reveal style={{ "--d": ".08s" } as React.CSSProperties}>
            <b data-count="1989">1989</b>
            <span>{tr("rok założenia firmy", "year founded")}</span>
          </div>
          <div data-reveal style={{ "--d": ".16s" } as React.CSSProperties}>
            <b data-count="2">2</b>
            <span>{tr("zakład z lakiernią i salon w Warszawie", "factory with paint shop + Warsaw showroom")}</span>
          </div>
          <div data-reveal style={{ "--d": ".24s" } as React.CSSProperties}>
            <b>3D</b>
            <span>{tr("projekt i wizualizacja przed produkcją", "design and visualisation before production")}</span>
          </div>
        </div>
      </section>

      {/* Offer rail (Lumens category carousel) */}
      <section className="sec sec--tight">
        <div className="wrap sec__head">
          <h2 className="h2" data-reveal>{tr("Co tworzymy", "What we make")}</h2>
          <Link href="/oferta" className="link-arrow" data-reveal>
            {tr("Cała oferta", "Full offer")} <span aria-hidden>→</span>
          </Link>
        </div>
        <Rail label={tr("Oferta", "Offer")} className="wrap-l">
          {offers.map((o, i) => (
            <Link key={o.slug} href={`/oferta/${o.slug}`} className="ocard" data-reveal style={{ "--d": `${i * 0.06}s` } as React.CSSProperties} data-cursor={tr("Zobacz", "View")}>
              <div className="ocard__img">
                <Img img={o.cover} alt={pk(o.title)} sizes="(max-width: 700px) 78vw, 26vw" />
              </div>
              <span className="ocard__n">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="ocard__t">{pk(o.title)}</h3>
              <p className="ocard__s">{pk(o.short)}</p>
            </Link>
          ))}
        </Rail>
      </section>

      {/* Featured project — split like a Lumens category hero */}
      <section className="feat">
        <Link href={`/realizacje/${featured.slug}`} className="feat__img" data-cursor={tr("Zobacz", "View")}>
          <div className="par" data-parallax="0.08">
            <Img img={featured.imgs[2]} alt={pk(featured.title)} sizes="(max-width: 900px) 100vw, 62vw" />
          </div>
        </Link>
        <div className="feat__copy">
          <p className="eyebrow" data-reveal>{tr("Wyróżniona realizacja", "Featured project")}</p>
          <h2 className="h1" data-reveal>{pk(featured.title)}</h2>
          <p className="lead" data-reveal>{pk(featured.lead)}</p>
          <p className="press" data-reveal>
            <span>{tr("Publikacja", "As seen in")}</span> „Wnętrza Domów”
          </p>
          <p className="muted" data-reveal>{tr("Projekt: Szyk Studio · Wykonanie: MEB DĄB", "Design: Szyk Studio · Build: MEB DĄB")}</p>
          <Link href={`/realizacje/${featured.slug}`} className="btn btn--ghost" data-reveal>
            {tr("Zobacz realizację", "View the project")}
          </Link>
          <div className="feat__thumb" data-reveal>
            <Img img={featured.imgs[4]} alt="" sizes="220px" />
          </div>
        </div>
      </section>

      {/* Staggered collage of projects */}
      <section className="sec">
        <div className="wrap sec__head">
          <div>
            <p className="eyebrow" data-reveal>{tr("Portfolio", "Portfolio")}</p>
            <h2 className="h2" data-reveal>{tr("Wybrane realizacje", "Selected projects")}</h2>
          </div>
          <Link href="/realizacje" className="link-arrow" data-reveal>
            {tr("Wszystkie realizacje", "All projects")} ({projects.length}) <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="collage wrap">
          {collage.map((p, i) => (
            <div className={`collage__c collage__c--${i + 1}`} key={p.slug}>
              <ProjectCard p={p} lang={lang} ratio={["3/4", "4/5", "3/4", "4/5", "1/1", "4/3"][i]} sizes="(max-width: 700px) 100vw, 34vw" delay={(i % 3) * 0.06} />
            </div>
          ))}
        </div>
      </section>

      <Marquee items={tr("Kuchnie|Szafy wnękowe|Garderoby|Łazienki|Zabudowy RTV|Witryny|Fronty lakierowane|Fornir naturalny", "Kitchens|Built-in wardrobes|Walk-ins|Bathrooms|Media walls|Display cabinets|Lacquered fronts|Natural veneer").split("|")} />

      {/* Process */}
      <section className="sec">
        <div className="wrap sec__head">
          <div>
            <p className="eyebrow" data-reveal>{tr("Jak pracujemy", "How we work")}</p>
            <h2 className="h2" data-reveal>{tr("Od pomiaru do montażu", "From measuring to installation")}</h2>
          </div>
          <p className="sec__aside" data-reveal>
            {tr("Każdą realizację prowadzimy kompleksowo — od pomiaru i projektu, przez produkcję, aż po profesjonalny montaż.", "We run every project end to end — from measuring and design, through production, to professional installation.")}
          </p>
        </div>
        <div className="wrap">
          <Process steps={steps} />
        </div>
      </section>

      {/* Paint shop — interactive */}
      <section className="dark lacsec">
        <div className="wrap lacsec__in">
          <div className="lacsec__copy">
            <p className="eyebrow eyebrow--light" data-reveal>{tr("Lakiernia · Radomsko", "Paint shop · Radomsko")}</p>
            <h2 className="h1" data-reveal>{tr("Kolor, który wybierasz Ty", "A colour you choose")}</h2>
            <p className="lead" data-reveal>
              {tr(
                "Własna lakiernia to nasz duży atut. Produkujemy fronty lakierowane, gięte i ryflowane — dla naszych klientów oraz dla pracowni stolarskich, z którymi współpracujemy.",
                "Our own paint shop is our great advantage. We make lacquered, curved and fluted fronts — for our clients and for the joinery workshops we partner with.",
              )}
            </p>
            <div className="lacsec__links" data-reveal>
              <Link href="/oferta/fronty-lakierowane" className="btn btn--light">{tr("Fronty lakierowane", "Lacquered fronts")}</Link>
              <a href={site.ncsPdf} target="_blank" rel="noopener" className="link-arrow link-arrow--light">
                {tr("Paleta kolorów NCS (PDF)", "NCS colour palette (PDF)")} <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
          <div data-reveal>
            <Lacquer />
          </div>
        </div>
      </section>

      {/* Materials: burl veneer */}
      <section className="sec mat wrap">
        <div className="mat__imgs">
          <div className="mat__a par-wrap" data-reveal>
            <div className="par" data-parallax="0.06">
              <Img img={media.czeczot[2]} alt={tr("Fornir czeczot — front", "Burl veneer — front")} sizes="(max-width: 900px) 70vw, 30vw" />
            </div>
          </div>
          <div className="mat__b" data-reveal style={{ "--d": ".12s" } as React.CSSProperties}>
            <Img img={media.czeczot[0]} alt={tr("Próbki forniru czeczot", "Burl veneer samples")} sizes="(max-width: 900px) 50vw, 22vw" />
          </div>
        </div>
        <div className="mat__copy">
          <p className="eyebrow" data-reveal>{tr("Materiały", "Materials")}</p>
          <h2 className="h1" data-reveal>{tr("Fornir czeczot", "Burl veneer")}</h2>
          <p className="lead" data-reveal>
            {tr(
              "Każdy fornir ma swój niepowtarzalny rysunek — natura tworzy wzory, których nie da się podrobić. Czeczota pięknie łączy się z kamieniem, miękkimi tkaninami i ciepłymi kolorami ziemi.",
              "Every veneer has its own one-off figure — nature creates patterns that can't be faked. Burl pairs beautifully with stone, soft fabrics and warm earthy colours.",
            )}
          </p>
          <ul className="ticks" data-reveal>
            <li>{tr("fronty mebli", "furniture fronts")}</li>
            <li>{tr("barki i konsole", "bars and consoles")}</li>
            <li>{tr("detale kuchenne i łazienkowe", "kitchen and bathroom details")}</li>
          </ul>
          <p className="muted" data-reveal>
            {tr("Pracujemy na fornirach naturalnych i modyfikowanych, dekorach drewna i lakierowanym MDF.", "We work with natural and engineered veneers, wood decors and lacquered MDF.")}
          </p>
        </div>
      </section>

      {/* Reels */}
      <section className="sec reels-s">
        <div className="wrap sec__head">
          <div>
            <p className="eyebrow" data-reveal>Instagram {site.igHandle}</p>
            <h2 className="h2" data-reveal>{tr("Z pracowni i targów", "From the workshop & fairs")}</h2>
          </div>
          <a href={site.instagram} target="_blank" rel="noopener" className="link-arrow" data-reveal>
            {tr("Obserwuj nas", "Follow us")} <span aria-hidden>↗</span>
          </a>
        </div>
        <div className="wrap">
          <Reels reels={reels} />
        </div>
      </section>

      {/* Trust */}
      <section className="trust wrap">
        {[
          [tr("Targi", "Fairs"), "Warsaw Home Furniture", tr("Nadarzyn · 2025 i 2026", "Nadarzyn · 2025 & 2026")],
          [tr("Publikacje", "Press"), "„Wnętrza Domów”", tr("dwie realizacje w magazynie", "two projects in the magazine")],
          [tr("Współpraca", "Partners"), tr("Studia projektowe", "Design studios"), tr("m.in. Szyk Studio", "incl. Szyk Studio")],
          [tr("Rozwój", "Training"), tr("Nowe systemy i materiały", "New systems & materials"), tr("szkolenia branżowe, m.in. Sevroll", "industry training, e.g. Sevroll")],
        ].map(([a, b, c], i) => (
          <div key={i} className="trust__i" data-reveal style={{ "--d": `${i * 0.07}s` } as React.CSSProperties}>
            <span className="eyebrow">{a}</span>
            <p className="trust__t">{b}</p>
            <p className="muted">{c}</p>
          </div>
        ))}
      </section>

      {/* Locations */}
      <section className="locs">
        <div className="locs__img">
          <div className="par" data-parallax="0.07">
            <Img img={P("kuchnia-targowa-2025").imgs[1]} alt={tr("Kuchnia MEB DĄB", "MEB DĄB kitchen")} sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
        <div className="locs__copy">
          <p className="eyebrow" data-reveal>{tr("Zapraszamy", "Visit us")}</p>
          <h2 className="h1" data-reveal>{tr("Salon w Warszawie, produkcja w Radomsku", "Showroom in Warsaw, factory in Radomsko")}</h2>
          <div className="locs__grid">
            <div data-reveal>
              <p className="eyebrow">{pk(site.showroom.label)}</p>
              <p className="locs__addr">{site.showroom.street}<br />{site.showroom.city}</p>
              <p className="muted">{pk(site.showroom.hours)}</p>
              <a className="link-arrow" href={site.showroom.map} target="_blank" rel="noopener">{tr("Mapa", "Map")} <span aria-hidden>↗</span></a>
            </div>
            <div data-reveal style={{ "--d": ".1s" } as React.CSSProperties}>
              <p className="eyebrow">{pk(site.factory.label)}</p>
              <p className="locs__addr">{site.factory.street}<br />{site.factory.city}</p>
              <p className="muted">{tr("Produkcja mebli i frontów", "Furniture and front production")}</p>
              <a className="link-arrow" href={site.factory.map} target="_blank" rel="noopener">{tr("Mapa", "Map")} <span aria-hidden>↗</span></a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="sec contact-s wrap" id="kontakt">
        <div className="contact-s__head">
          <p className="eyebrow" data-reveal>{tr("Zapytanie", "Enquiry")}</p>
          <h2 className="h1" data-reveal>{tr("Masz pomysł na wnętrze?", "Have an idea for your interior?")}</h2>
          <p className="lead" data-reveal>{tr("Napisz kilka słów — oddzwonimy, umówimy pomiar i przygotujemy projekt.", "Drop us a few words — we'll call back, book a measuring visit and prepare a design.")}</p>
        </div>
        <div data-reveal>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
