"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLang } from "@/i18n/client";
import { site, tel } from "@/lib/site";
import { ContactForm } from "./ContactForm";

/** Global side drawer «Umów pomiar» — opened from any CTA via openQuote(). */
export function QuoteDrawer() {
  const { tr } = useLang();
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<string | undefined>();
  const [key, setKey] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const on = (e: Event) => {
      setTopic((e as CustomEvent<string | undefined>).detail);
      setKey((k) => k + 1);
      setOpen(true);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("md:quote", on);
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("md:quote", on);
      removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("lock", open);
  }, [open]);

  return (
    <div className="drawer" data-open={open ? "" : undefined} aria-hidden={!open}>
      <div className="drawer__scrim" onClick={() => setOpen(false)} />
      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label={tr("Umów pomiar", "Book a visit")}>
        <button className="drawer__x" onClick={() => setOpen(false)} aria-label={tr("Zamknij", "Close")}>
          ×
        </button>
        <p className="eyebrow">{tr("Pomiar · projekt 3D · wycena", "Measuring · 3D design · quote")}</p>
        <h2 className="h2">{tr("Opowiedz nam o swoim wnętrzu", "Tell us about your space")}</h2>
        <p className="drawer__lead">
          {tr("Oddzwonimy i umówimy pomiar lub spotkanie w salonie na Bartyckiej. Wolisz od razu porozmawiać?", "We'll call back to book a measuring visit or a meeting at our Bartycka showroom. Prefer to talk now?")}{" "}
          <a href={tel(site.showroom.phone)}>{site.showroom.phone}</a>
        </p>
        {open && <ContactForm key={key} topic={topic} compact onDone={() => setOpen(false)} />}
      </aside>
    </div>
  );
}
