import type { Metadata } from "next";
import { Suspense } from "react";
import { getTr } from "@/i18n/server";
import { projects } from "@/lib/data";
import { ProjectGrid } from "@/components/ProjectGrid";
import { QuoteButton } from "@/components/QuoteButton";

export async function generateMetadata(): Promise<Metadata> {
  const { tr } = await getTr();
  return { title: tr("Realizacje", "Projects"), description: tr("Kuchnie, szafy, garderoby, łazienki i zabudowy na wymiar wykonane przez MEB DĄB.", "Bespoke kitchens, wardrobes, bathrooms and built-ins made by MEB DĄB.") };
}

export default async function Page() {
  const { tr } = await getTr();
  return (
    <div className="page">
      <header className="phead wrap">
        <p className="eyebrow" data-reveal>{tr("Portfolio", "Portfolio")}</p>
        <h1 className="display" data-reveal>{tr("Realizacje", "Projects")}</h1>
        <p className="lead phead__lead" data-reveal>
          {tr(
            "Kuchnie, szafy, łazienki i całe wnętrza — od domów i apartamentów po dom wypoczynkowy na wynajem. Każdy mebel zrobiony na wymiar w naszym zakładzie w Radomsku.",
            "Kitchens, wardrobes, bathrooms and complete interiors — from houses and apartments to a holiday rental. Every piece made to measure in our Radomsko factory.",
          )}
        </p>
      </header>
      <section className="wrap">
        <Suspense>
          <ProjectGrid projects={projects} />
        </Suspense>
      </section>
      <section className="cta-band wrap" data-reveal>
        <p className="h2">{tr("Twoje wnętrze może być następne.", "Your interior could be next.")}</p>
        <QuoteButton>{tr("Umów pomiar", "Book a visit")}</QuoteButton>
      </section>
    </div>
  );
}
