import type { Metadata, Viewport } from "next";
import { Fraunces, Jost } from "next/font/google";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { QuoteDrawer } from "@/components/QuoteDrawer";
import { Cursor } from "@/components/Cursor";
import { Intro } from "@/components/Intro";
import { offers } from "@/lib/data";
import { site } from "@/lib/site";
import { LangProvider } from "@/i18n/client";
import { getTr } from "@/i18n/server";
import "./globals.css";

// Lumens.com pairing: a light, flared display serif (ABC Arizona Flare there → Fraunces) + a clean geometric sans (Supreme LL → Jost).
const serif = Fraunces({ subsets: ["latin", "latin-ext"], weight: "variable", axes: ["opsz", "SOFT"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Jost({ subsets: ["latin", "latin-ext"], weight: ["300", "400", "500", "600"], variable: "--font-sans", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { lang, tr } = await getTr();
  const description = tr(
    "MEB DĄB — rodzinna stolarnia od 1989 roku. Meble na wymiar: kuchnie, szafy, garderoby, łazienki, zabudowy RTV. Własna produkcja i lakiernia w Radomsku, salon w Warszawie (Bartycka).",
    "MEB DĄB — a family joinery since 1989. Bespoke kitchens, wardrobes, walk-ins, bathrooms and media walls. Own factory and paint shop in Radomsko, showroom in Warsaw (Bartycka).",
  );
  return {
    metadataBase: new URL(site.url),
    title: { default: tr("MEB DĄB — meble na wymiar · Warszawa · Radomsko", "MEB DĄB — bespoke furniture · Warsaw · Radomsko"), template: "%s — MEB DĄB" },
    description,
    openGraph: { title: "MEB DĄB", description, locale: lang === "en" ? "en_GB" : "pl_PL", type: "website" },
    robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? undefined : { index: false, follow: false },
  };
}

export const viewport: Viewport = { themeColor: "#efeee8", width: "device-width", initialScale: 1, viewportFit: "cover" };

const ld = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: "MEB DĄB",
  url: site.url,
  email: site.email,
  telephone: "+48" + site.showroom.phone.replace(/\D/g, ""),
  foundingDate: "1989",
  address: { "@type": "PostalAddress", streetAddress: "Bartycka 24/26, pawilon 12A", addressLocality: "Warszawa", addressCountry: "PL" },
  openingHours: "Mo-Fr 08:00-16:00",
  sameAs: [site.instagram],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { lang, tr } = await getTr();
  const menu = offers.map((o) => ({ slug: o.slug, title: o.title, short: o.short, img: { src: o.cover.src, blur: o.cover.blur } }));
  return (
    <html lang={lang} className={`${serif.variable} ${sans.variable}`}>
      <body>
        <LangProvider lang={lang}>
          <a href="#main" className="skip">
            {tr("Przejdź do treści", "Skip to content")}
          </a>
          <Intro />
          <Header offers={menu} />
          <main id="main">{children}</main>
          <Footer />
          <QuoteDrawer />
          <Cursor />
          <Suspense>
            <Motion />
          </Suspense>
        </LangProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
