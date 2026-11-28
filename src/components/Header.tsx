"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/client";
import type { Pair } from "@/i18n/lang";
import { Logo } from "./Logo";
import { openQuote } from "./QuoteButton";
import { site, tel } from "@/lib/site";

export type MenuOffer = { slug: string; title: Pair; short: Pair; img: { src: string; blur: string } };

/** Pages whose first screen is a full-bleed photo → transparent header with light text until scrolled. */
const overHero = (p: string) => p === "/" || /^\/(realizacje|oferta)\/[^/]+$/.test(p) || p === "/o-nas";

export function Header({ offers }: { offers: MenuOffer[] }) {
  const { lang, tr, pk, setLang } = useLang();
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mega, setMega] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);
  const last = useRef(0);
  const closeT = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = scrollY;
      setSolid(y > 40);
      setHidden(y > 320 && y > last.current + 4);
      if (y < last.current - 4) setHidden(false);
      last.current = y;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("lock", open);
  }, [open]);

  const over = overHero(pathname) && !solid && !mega && !open;
  const enter = () => {
    if (closeT.current) clearTimeout(closeT.current);
    setMega(true);
  };
  const leave = () => {
    closeT.current = setTimeout(() => setMega(false), 160);
  };

  const nav = [
    { href: "/realizacje", label: tr("Realizacje", "Projects") },
    { href: "/oferta/fronty-lakierowane", label: tr("Lakiernia", "Paint shop") },
    { href: "/o-nas", label: tr("O nas", "About") },
    { href: "/kontakt", label: tr("Kontakt", "Contact") },
  ];
  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="hdr" data-over={over ? "" : undefined} data-hidden={hidden && !mega && !open ? "" : undefined} data-mega={mega ? "" : undefined}>
      <div className="hdr__bar">
        <button className="hdr__burger" aria-label={open ? tr("Zamknij menu", "Close menu") : tr("Menu", "Menu")} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span />
          <span />
        </button>

        <nav className="hdr__nav" aria-label={tr("Główna nawigacja", "Main navigation")}>
          <div className="hdr__drop" onMouseEnter={enter} onMouseLeave={leave}>
            <Link href="/oferta" className={active("/oferta") && !pathname.includes("fronty") ? "on" : ""} aria-expanded={mega} onFocus={enter}>
              {tr("Oferta", "Offer")}
            </Link>
          </div>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={active(n.href) ? "on" : ""}>
              {n.label}
            </Link>
          ))}
        </nav>

        <Link href="/" className="hdr__logo" aria-label="MEB DĄB — strona główna">
          <Logo />
        </Link>

        <div className="hdr__end">
          <a className="hdr__tel" href={tel(site.showroom.phone)}>
            {site.showroom.phone}
          </a>
          <div className="lang" role="group" aria-label={tr("Język", "Language")}>
            {(["pl", "en"] as const).map((l) => (
              <button key={l} className={lang === l ? "on" : ""} aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button className="btn btn--sm hdr__cta" onClick={() => openQuote()}>
            {tr("Umów pomiar", "Book a visit")}
          </button>
        </div>
      </div>

      <div className="mega" onMouseEnter={enter} onMouseLeave={leave} aria-hidden={!mega}>
        <div className="mega__in">
          <div className="mega__list">
            <p className="eyebrow">{tr("Meble na wymiar", "Made to measure")}</p>
            {offers.map((o, i) => (
              <Link key={o.slug} href={`/oferta/${o.slug}`} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} className={hover === i ? "on" : ""} tabIndex={mega ? 0 : -1}>
                <span className="mega__n">{String(i + 1).padStart(2, "0")}</span>
                <span className="mega__t">{pk(o.title)}</span>
                <span className="mega__s">{pk(o.short)}</span>
              </Link>
            ))}
            <Link href="/oferta" className="link-arrow" tabIndex={mega ? 0 : -1}>
              {tr("Cała oferta", "Full offer")} <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="mega__media">
            {offers.map((o, i) => (
              <div key={o.slug} className={`mega__img ${hover === i ? "on" : ""}`}>
                <Image src={o.img.src} alt="" fill sizes="40vw" placeholder="blur" blurDataURL={o.img.blur} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mnav" data-open={open ? "" : undefined}>
        <nav className="mnav__links">
          <Link href="/oferta">{tr("Oferta", "Offer")}</Link>
          {offers.map((o) => (
            <Link key={o.slug} href={`/oferta/${o.slug}`} className="mnav__sub">
              {pk(o.title)}
            </Link>
          ))}
          <Link href="/realizacje">{tr("Realizacje", "Projects")}</Link>
          <Link href="/o-nas">{tr("O nas", "About")}</Link>
          <Link href="/kontakt">{tr("Kontakt", "Contact")}</Link>
        </nav>
        <div className="mnav__foot">
          <button className="btn btn--light" onClick={() => { setOpen(false); openQuote(); }}>
            {tr("Umów pomiar", "Book a visit")}
          </button>
          <a href={tel(site.showroom.phone)}>{site.showroom.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </header>
  );
}
