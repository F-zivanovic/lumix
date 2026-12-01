# Lumix Book — web sajt

Next.js 16 (App Router) + React 19 + TypeScript + CSS Modules. Bez UI frameworka:
sve vrednosti iz Figme su u dizajn tokenima, pa nema „magičnih brojeva“ po komponentama.

## Pokretanje

```bash
npm install
npm run dev            # http://localhost:3000
npm run build          # produkcija (Node server: Vercel, Netlify, VPS...)
npm run build:static   # čist statički sajt u /out (bilo koji hosting)
npm run typecheck
```

## Struktura

```
src/
  app/                    rute: (en)/ = engleski (bez prefiksa), sr/ = srpski (/sr/...), _views/ = zajednički prikaz
  content/
    types.ts              model sadržaja (stranica = lista sekcija)
    en/site.ts            globalni sadržaj: navigacija, footer, Instagram, uključeni delovi sajta (features)
    sr/                   srpski prevodi: site.ts, home.ts, pricing.ts
    en/home.ts            sadržaj početne stranice
    en/booking.ts         booking stranica: tekstovi, usluge, gradovi, filteri + lista salona
    en/salon-profiles.ts  stranica salona: kategorije, usluge sa cenama, galerija
    en/pricing.ts         pricing: paketi, cene (mesečno / godišnje), stavke
  lib/content.ts          JEDINI pristup sadržaju (ovde se kasnije uključuje CMS)
  lib/salon-search.ts     pravila pretrage salona (čiste funkcije, mogu i na server)
  lib/salon-format.ts     radno vreme ("Mon–Sat, 9 am–9 pm") i cene
  styles/tokens.css       boje, tipografija, razmaci, senke (nazivi prate Figmu)
  components/
    ui/                   Button, Eyebrow, Container, Icon
    layout/               Header (mobilni meni, izbor jezika), Footer
    sections/             Hero, Steps, Audience, Showcase, ClosingCta + SectionRenderer
    booking/              interaktivni demo booking widgeta
    salons/               /booking: SalonFinder, SearchBar (usluge · lokacija · vreme), SalonCard
    salon-profile/        /booking/[slug]: SalonHero, SalonServices (kategorije, usluge, galerija)
    pricing/              /pricing: paketi + klizač, „website included“, tabela poređenja, SMS krediti, FAQ
scripts/build-icons.mjs   generiše SVG ikonice iz Iconify setova
public/images/            slike iz Figme
```

## Kako se sajt menja i proširuje

**Izmena teksta** — samo `src/content/en/*.ts`. Komponente se ne diraju.

**Promena redosleda / uklanjanje sekcije** — premestite ili obrišite blok u `sections` nizu u `home.ts`.

**Nova sekcija**
1. tip u `content/types.ts` (i dodajte ga u `Section` uniju),
2. komponenta u `components/sections/NovaSekcija/`,
3. jedan `case` u `SectionRenderer.tsx` — TypeScript prijavljuje grešku dok ga ne dodate.

**Nova stranica** — novi fajl sadržaja (npr. `content/en/pricing.ts`), registracija u `lib/content.ts`
i ruta `app/pricing/page.tsx` koja radi isto što i `app/page.tsx`.

**Jezici** — engleski je na `/`, `/pricing`, a srpski na `/sr`, `/sr/pricing`. Tekst je u
`content/en/*` i `content/sr/*`. Izbor jezika (desktop: padajući meni, mobilni meni: SR / EN) vodi na
istu stranicu na drugom jeziku. Nova stranica na oba jezika: sadržaj u oba foldera + po jedna ruta u
`app/(en)/` i `app/sr/` (tri reda, kao `pricing/page.tsx`).

**CMS** (Sanity, Strapi, Payload...) — model sadržaja je već u formi blokova, kao u CMS-u.
Menja se samo telo funkcija `getPage` i `getSiteContent` u `lib/content.ts`.

**Nova ikonica** — dodajte je u listu u `scripts/build-icons.mjs` (bilo koja Iconify ikonica), pa `npm run icons`.

**Brend boje / font** — `src/styles/tokens.css`.

## Booking stranica (`/booking`)

> **Trenutno isključena** (postoji samo jedan salon): `features.booking: false` u `content/*/site.ts`.
> Stranice vraćaju 404, a link je uklonjen iz menija. Za uključivanje: `features.booking: true` i
> vratiti stavku „Booking“ u `nav` i `footer.links`.

Lista svih salona sa pretragom i filterima (Figma: „Booking page“).

- **Search bar** — tri kriterijuma, svaki sa svojim padajućim panelom:
  - *Usluge*: višestruki izbor sa pretragom liste („All services“ = bez filtera);
  - *Lokacija*: trenutna lokacija (geolokacija pretraživača, traži se tek na klik; saloni se
    ređaju po udaljenosti i prikazuje se „x km away“), sve lokacije ili grad;
  - *Vreme*: Any time / Today / Tomorrow, kalendar (do 3 meseca unapred) i doba dana
    (jutro / popodne / veče). Salon se prikazuje ako radi u izabranom terminu (`hours` u podacima);
    za danas se gleda samo vreme koje je još ispred nas.
  Izbor menja nacrt, a rezultati se osvežavaju klikom na **Search**.
- **Brzi filteri** — All salons, Nearby salons (u krugu od `nearbyRadiusKm`), New salons, 5 stars,
  Most reviewed (sortiranje po broju recenzija). Primenjuju se odmah.
- **URL** — primenjena pretraga se upisuje u adresu
  (`/booking?services=hair,nails&city=novi-sad&date=2026-11-27&time=morning&filter=new`),
  pa se može podeliti linkom.
- **Podaci** — saloni su u `content/en/booking.ts`; kada postoji backend, menja se samo
  `getSalons()` u `lib/content.ts`. Dugme „Book“ vodi na stranicu salona.
- Otvorena stanja padajućih panela ne postoje u Figmi — urađena su u istom vizuelnom jeziku.

## Stranica salona (`/booking/[slug]`)

Figma: „Salon profile“ i „Manicure / Photos“. Sve stranice salona se generišu unapred
(`generateStaticParams`), a nepoznat salon vraća 404.

- **Zaglavlje** — breadcrumb nazad na listu, naziv, adresa, radno vreme (sažeto iz `hours`,
  npr. „Mon–Sat, 9 am–9 pm“), ocena i dugme „Book an appointment“.
- **Kategorije** — All + kategorije salona sa brojem usluga. Izbor kategorije sužava listu usluga
  i prebacuje galeriju na **Photos** te kategorije (ako postoje fotografije), kao u Figmi.
- **Usluge** — grupisane po kategoriji, sa trajanjem i cenom. Klik na uslugu vodi na
  `/booking/[slug]/book?service=<id>` (sledeći korak: zakazivanje).
- **Galerija** — Salon (prostor) · Photos (radovi, po kategoriji) · Videos; prazno stanje kada nema sadržaja.
- **URL** — `?category=manicure&media=photos`, pa se izbor može podeliti linkom.
- **Podaci** — `content/en/salon-profiles.ts`; kasnije `getSalon()` u `lib/content.ts` čita API.

## Pricing (`/pricing`)

Tri paketa (Starter, Growth, Business) sa klizačem **Monthly / Annually**, zatim sekcije
„Your new website? Included.“, tabela poređenja paketa, paketi SMS/WhatsApp kredita, FAQ i završni CTA.
Sav tekst je u `content/en/pricing.ts` (`plans` i `sections`).

- U sadržaju se za svaki paket unose samo `monthlyPrice` (mesečno plaćanje) i `annualPrice`
  (ukupno za godinu). Sve ostalo se računa: cena po mesecu pri godišnjem plaćanju
  (`annualPrice / 12`, npr. 30,000 → 2,500 RSD / mo) i ušteda (`monthlyPrice × 12 − annualPrice`).
- Podrazumevano je godišnje plaćanje. Godišnje stanje prikazuje oznaku „2 months FREE“, ukupan iznos i
  uštedu; mesečno samo „Billed monthly“ (oba stanja prema dizajnu).
- Izbor se pamti u URL-u (`?billing=monthly`) i prenosi na registraciju: dugmad na karticama i u tabeli
  vode na `/signup?plan=starter&billing=annual`.
- **Tabela poređenja** — vrednost po paketu je `true` (✓), `false` (—) ili tekst („Up to 5“, „Paid add-on“).
  Na mobilnom se tabela skroluje horizontalno.
- **FAQ** — odgovori nisu bili u dizajnu; napisani su na osnovu ostatka stranice i treba ih proveriti.

## Dugmad i kontakt

Dok ne postoje registracija i demo stranice, sva CTA dugmad (Start Free Trial, Request a Demo,
Choose plan) vode na Instagram (`INSTAGRAM_URL` u `content/en/site.ts`) i otvaraju se u novom tabu.
Login dugmad se ne prikazuju dok se u `site.ts` ne zadaju `login` i `businessLogin`.
Cene se na celom sajtu prikazuju sa tačkom (1.500 RSD) — `formatPrice` u `lib/salon-format.ts`.

## Napomene

- Logo, hero laptop i kalendar (`public/images/*.webp`) su u 2000px širini, oštri i na retina ekranima.
- Ikonice su ekvivalenti iz Iconify setova (tabler, mdi, lucide, fluent, weui, remix). Imena Figma
  slojeva (`tabler:check`, `weui:arrow-filled`, `fluent:cursor-click-24-filled`) odgovaraju 1:1, a za
  ostale je izabran najbliži ekvivalent.
- Linkovi ka stranicama koje još ne postoje (`/login`, `/signup`...) su već u sadržaju i
  počeće da rade čim te stranice budu dodate.
