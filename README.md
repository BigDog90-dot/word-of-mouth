# Word of Mouth

A modern Birmingham Green Book: a map and directory of Black-owned businesses, with a verification layer so a listing is not just labeled “Black-owned,” but vouched for by people who have actually been there.

This repository is a **scaffold only**. It is **not deployed**. There is no GitHub Pages site, custom domain, or deploy workflow yet.

The project is being built for Houston Marshall, alongside [Magic City Nights](https://magiccitynights.com/), as its own name, palette, and purpose.

## Concept

The Negro Motorist Green Book (1936–1966) helped Black travelers find welcoming businesses across a segregated country. Word of Mouth takes that spirit into the present: barbershops, salons, restaurants, mechanics, shops, truck stops, and diners, starting in Birmingham, Alabama.

The difference from a plain directory is trust. A “Verified” badge, in a later version, should mean a real visit or an ownership check was confirmed — not just a claim on a form.

Seed data will later come from Houston’s years of over-the-road flatbed work across the Southeast (truck stops, diners, and shops he already knows), then grow with community vouches. The listings in this scaffold are clearly labeled **examples** and are not real businesses.

Word of Mouth is not affiliated with the original Green Book.

## Homepage tagline

**On the page now:** “Trusted by folks who've been there.”

**Alternates to consider:**

1. “The Green Book, for right now.”
2. “A living guide to Birmingham's Black-owned businesses.”
3. “Not just listed. Vouched for.”

## Brand palette

This look is meant to nod at the original Green Book’s deep green cover and cream pages, without copying Magic City Nights’ navy and gold.

| Token        | Hex       | Role                                      |
|--------------|-----------|-------------------------------------------|
| Deep pine    | `#0C1912` | Page background, theme color              |
| Forest       | `#13261C` | Cards and panels                          |
| Raised       | `#1A3226` | Dialogs and popups                        |
| Warm cream   | `#F3EBDD` | Primary text                              |
| Moss         | `#B7C5B4` | Secondary text                            |
| Border       | `#2A4A38` | Lines                                     |
| Amber        | `#E0B25A` | Accent (not MCN gold `#D4AF37`)           |
| Ink on amber | `#1A1408` | Text on accent buttons                    |
| Leaf         | `#8FCB7A` | Verified badge                            |
| Terracotta   | `#D4926A` | “Example” labels                          |

Fonts: **Fraunces** for headings, **Figtree** for body text. Icons in this scaffold are simple SVG placeholders (an open book and amber star). A real logo can replace them later. PNG app icons were skipped so the first commit can stay text-only; add them before a public install prompt.

## Site structure

```
index.html              Homepage (hero, filters, list, map, review dialog)
css/styles.css          Brand and layout
js/data.js              Example listings only (`example: true` on every row)
js/app.js               Search, chips, list/map toggle, placeholder reviews
manifest.webmanifest    PWA manifest (SVG icon)
sw.js                   Basic offline cache
icons/                  SVG logo, app icon, favicon
docs/FEATURES.md        MVP vs later, including backend options
docs/QUESTIONS.md       Open questions for Houston
.nojekyll               Ready if GitHub Pages is ever enabled later (not enabled now)
```

The map uses OpenStreetMap tiles, darkened and tinted toward pine green with CSS, the same general approach as Magic City Nights (standard OSM tiles, no API key, no Stadia).

## How to run locally

From this folder:

```bash
python3 -m http.server 8877
```

Then open [http://127.0.0.1:8877/](http://127.0.0.1:8877/) in a browser. A simple static server is enough. Opening `index.html` as a file may block the service worker and some assets.

## Roadmap (short)

**This scaffold:** static page, example listings, category filters, search, list/map views, a visible but non-working “Leave a review” form, and a PWA shell.

**MVP (next, once questions in `docs/QUESTIONS.md` are answered):** real Birmingham seed data, a clearer verification policy, basic moderation, and still a mostly static site.

**Later:** accounts, saved reviews, owner claims, visit checks, and a real backend. Details and tradeoffs are in `docs/FEATURES.md`.

## License and status

Not public-facing yet. Do not enable GitHub Pages or point a domain here until Houston is ready.
