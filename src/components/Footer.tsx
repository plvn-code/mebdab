import Link from "next/link";
import { getTr } from "@/i18n/server";
import { offers } from "@/lib/data";
import { site, tel } from "@/lib/site";
import { Leaf } from "./Logo";
import { QuoteButton } from "./QuoteButton";

export async function Footer() {
  const { tr, pk } = await getTr();
  return (
    <footer className="ftr">
      <div className="ftr__cta wrap">
        <p className="ftr__big" data-reveal>
          {tr("Zaprojektujmy coś", "Let's design something")} <em>{tr("na wymiar.", "made to measure.")}</em>
        </p>
        <QuoteButton className="btn btn--light">{tr("Umów pomiar", "Book a visit")}</QuoteButton>
      </div>
      <div className="ftr__grid wrap">
        <div>
          <p className="eyebrow eyebrow--light">{pk(site.showroom.label)}</p>
          <p>{site.showroom.street}<br />{site.showroom.city}</p>
          <p className="ftr__mute">{pk(site.showroom.hours)}</p>
          <a href={tel(site.showroom.phone)}>{site.showroom.phone}</a>
        </div>
        <div>
          <p className="eyebrow eyebrow--light">{pk(site.factory.label)}</p>
          <p>{site.factory.street}<br />{site.factory.city}</p>
          {site.people.filter((p) => p.dept === "lakiernia").map((p) => (
            <a key={p.phone} href={tel(p.phone)}>{p.name.split(" ")[0]} · {p.phone}</a>
          ))}
        </div>
        <div>
          <p className="eyebrow eyebrow--light">{tr("Oferta", "Offer")}</p>
          {offers.map((o) => (
            <Link key={o.slug} href={`/oferta/${o.slug}`}>{pk(o.title)}</Link>
          ))}
        </div>
        <div>
          <p className="eyebrow eyebrow--light">{tr("Firma", "Company")}</p>
          <Link href="/realizacje">{tr("Realizacje", "Projects")}</Link>
          <Link href="/o-nas">{tr("O nas", "About")}</Link>
          <Link href="/kontakt">{tr("Kontakt", "Contact")}</Link>
          <a href={site.ncsPdf} target="_blank" rel="noopener">{tr("Paleta kolorów NCS (PDF)", "NCS colour palette (PDF)")}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.instagram} target="_blank" rel="noopener">Instagram {site.igHandle}</a>
        </div>
      </div>
      <div className="ftr__word" aria-hidden>
        <Leaf />
        <span>MEB DĄB</span>
      </div>
      <div className="ftr__base wrap">
        <span>© {new Date().getFullYear()} MEB DĄB · {tr("Rodzinna stolarnia od 1989 roku", "Family joinery since 1989")}</span>
        <span>{tr("Meble na wymiar · Warszawa · Radomsko", "Bespoke furniture · Warsaw · Radomsko")}</span>
      </div>
    </footer>
  );
}
