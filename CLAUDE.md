# MEB DĄB — website redesign (client project)

Site for **MEB DĄB** (mebdab.pl, Instagram @mebdab.meble) — a family joinery from **Radomsko** (factory + own paint shop, ul. Dąbrowskiej 95) with a showroom in **Warsaw** (ul. Bartycka 24/26, pawilon 12A). Since 1989. Bespoke kitchens, wardrobes, walk-ins, bathrooms, media walls, lacquered/curved/fluted fronts (also for other workshops). Owners Tomasz & Beata Popiołek; paint shop Hubert & Adrian Popiołek. The repo owner is the developer (studio Superio) building it for the client.

Brief (2026-11-28): redesign that feels **expensive, premium, with animations**; colours close to the current site (logo green #25572A, dark petrol, white); layout/feel of **lumens.com** (off-white #EFEEE8, light flared serif headings, editorial staggered collages, category rail, black footer with a giant wordmark).

**Talk to the user in Russian.** Site copy: **Polish (default) + English** — switch PL/EN in the header (cookie `md_lang`, inline `tr("pl", "en")`, data as `[pl, en]` pairs, `pk(pair)`). Every new visible string needs both languages. Read `docs/STATUS.md` first.

## Commands
```bash
./scripts/restart.sh                                   # build + (re)start production preview on :3037
npm run dev -- -p 3038                                 # dev
npm run lint && npx tsc --noEmit                       # must stay clean
open -a "Google Chrome" http://localhost:3037
~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py   # projects.py → src/data/*.json + public/img + public/video
```
`node_modules` is a symlink to `~/Desktop/nudes/node_modules` (same package.json) — the user's disk is tight. No animation libraries: everything is CSS + `src/components/Motion.tsx`.

## Data
- `scripts/projects.py` — **the source of truth** for the 24 realizacje (texts only from the client's IG captions / mebdab.pl, never invented). Images `ig:<CODE>_<i>` / `site:<name>`; `EXTRA` media (czeczot, lakier, viz, fair); `VIDEOS` (IG reels).
- `scripts/fetch.py` downloaded IG + old-site media into `research/stage` (WebP). **Stage was deleted** after building; `build.py` falls back to the built files in `public/img`. To add photos: re-capture IG (Playwright graphql interception, see memory) → `research/ig.json` → `fetch.py` → edit `projects.py` → `build.py` → delete `research/stage`.
- `research/ig.json` (30 own posts + 3 foreign ones skipped), `captions.txt`, `viz3d.json` (old site's 3D renders — dated, deliberately not used), `leaf.svg` (oak leaf from their logo → `src/data/leaf-path.ts`).
- `src/lib/data.ts` — offers (6 lines: kuchnie, szafy-i-garderoby, lazienki, salon-i-witryny, wnetrza-kompleksowe, fronty-lakierowane) with `cover` (portrait, rails/menu) + `hero` (landscape, page header); `src/lib/cats.ts` — categories (separate so client bundles don't pull the JSON); `src/lib/site.ts` — addresses, phones, hours.
- `public/docs/paleta-ncs.pdf` — the client's NCS palette PDF (copied from mebdab.pl).

## Routes
`/` (hero slider, statement + counters, offer rail, featured project, staggered collage, marquee, sticky process with 3D-reel, interactive lacquer configurator, burl veneer, IG reels, trust row, locations, contact form) · `/realizacje` (?k= category filter) · `/realizacje/[slug]` · `/oferta` · `/oferta/[slug]` · `/o-nas` · `/kontakt` · `api/contact`.

## Contact form
`/api/contact` → Telegram if `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`; otherwise returns the text and the browser opens `mailto:mebdab@mebdab.pl` with it. Global drawer «Umów pomiar»: `openQuote(topic?)` from `components/QuoteButton.tsx`.

## Rules
- GitHub: plvn-code/mebdab (public, main) — commit and push after each finished task.
- Never invent facts (dates, prices, awards). Unknown years in the timeline stay as words (Rozwój / Lakiernia / Warszawa).
- Never put state-driven classes on a `[data-reveal]` element — Motion sets `data-in`.
- Playwright screenshots: set `sessionStorage.md_intro=1`, scroll the page, then inject `*{transition:none!important;animation:none!important}[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}[data-reveal] *{clip-path:none!important}.w{opacity:1!important}`.
- Check 390 px and 1440 px after visible changes. next/image `qualities` are [75, 85, 90].
