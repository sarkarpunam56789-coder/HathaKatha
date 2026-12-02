# Image guide
HaathKatha shows illustrated placeholders until real photographs are added.
## How to add photos
Put files in `src/assets/images/` using the artisan or product `id` from `src/data/*.json`:
| What | Path | Size |
|---|---|---|
| Artisan portrait | `artisans/a1.jpg` | square, 400px or more |
| Product photo | `products/p1.jpg` (+ `p1-2.jpg`, `p1-3.jpg`, `p1-4.jpg` for a gallery) | 4:5, about 1200 x 1500 |
| Home page | `site/hero.jpg`, `site/hero-2.jpg` | landscape or 4:5 |
Restart `npm run dev` after adding files. Vite bundles and fingerprints them at build time; if a file is missing, the placeholder is shown automatically.
## Artisans who join through the studio
A photo uploaded in the studio is downscaled and stored in the browser only (demo).
## Rights and consent
Use only photographs you own or are licensed to use, and keep credits where the licence requires. Photograph a person only with their clear consent, and never present a stock photo as a specific named artisan.
## Alt text
Portraits use "Portrait of <name>"; product photos use the product name. Improve these with descriptive text when real photos are in place.
