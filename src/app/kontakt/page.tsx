import type { Metadata } from "next";
import { getTr } from "@/i18n/server";
import { site, tel } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";

export async function generateMetadata(): Promise<Metadata> {
  const { tr } = await getTr();
  return { title: tr("Kontakt", "Contact"), description: tr("Salon MEB DĄB: Warszawa, ul. Bartycka. Produkcja i lakiernia: Radomsko, ul. Dąbrowskiej 95. Tel. 668 289 057.", "MEB DĄB showroom: Warsaw, Bartycka St. Factory & paint shop: Radomsko, Dąbrowskiej 95. Tel. +48 668 289 057.") };
}

export default async function Page() {
  const { tr, pk } = await getTr();
  return (
    <div className="page">
      <header className="phead wrap">
        <p className="eyebrow" data-reveal>{tr("Skontaktuj się z nami", "Get in touch")}</p>
        <h1 className="display" data-reveal>{tr("Kontakt", "Contact")}</h1>
      </header>

      <section className="kontakt wrap">
        <div className="kontakt__cards">
          <div className="kcard" data-reveal>
            <p className="eyebrow">{pk(site.showroom.label)}</p>
            <h2 className="h3">{site.showroom.street}<br />{site.showroom.city}</h2>
            <p className="muted">{pk(site.showroom.hours)}</p>
            <a className="kcard__big" href={tel(site.showroom.phone)}>{site.showroom.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a className="link-arrow" href={site.showroom.map} target="_blank" rel="noopener">{tr("Pokaż na mapie", "Show on map")} <span aria-hidden>↗</span></a>
          </div>
          <div className="kcard" data-reveal style={{ "--d": ".08s" } as React.CSSProperties}>
            <p className="eyebrow">{tr("Produkcja mebli", "Furniture production")}</p>
            {site.people.filter((p) => p.dept === "meble").map((p) => (
              <a key={p.phone} className="kperson" href={tel(p.phone)}>
                <span>{p.name}<small>{pk(p.role)}</small></span>
                <b>{p.phone}</b>
              </a>
            ))}
          </div>
          <div className="kcard" data-reveal style={{ "--d": ".16s" } as React.CSSProperties}>
            <p className="eyebrow">{pk(site.factory.label)}</p>
            <h2 className="h3">{site.factory.street}<br />{site.factory.city}</h2>
            {site.people.filter((p) => p.dept === "lakiernia").map((p) => (
              <a key={p.phone} className="kperson" href={tel(p.phone)}>
                <span>{p.name}<small>{pk(p.role)}</small></span>
                <b>{p.phone}</b>
              </a>
            ))}
            <a className="link-arrow" href={site.factory.map} target="_blank" rel="noopener">{tr("Pokaż na mapie", "Show on map")} <span aria-hidden>↗</span></a>
          </div>
        </div>
        <div className="kontakt__form" data-reveal>
          <h2 className="h2">{tr("Napisz do nas", "Write to us")}</h2>
          <p className="lead">{tr("Opisz krótko swój projekt — oddzwonimy i zaproponujemy termin pomiaru lub spotkania w salonie.", "Briefly describe your project — we'll call back and suggest a date for measuring or a showroom meeting.")}</p>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
