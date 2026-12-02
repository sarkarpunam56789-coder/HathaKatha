# Image guide
HaathKatha shows illustrated placeholders until real photographs are added.
## How to add photos
Put files directly in `src/assets/images/`, named with the artisan or product `id` from `src/data/*.json`. Folders are optional.
| What | File name | Size |
|---|---|---|
| Artisan portrait | `a1.jpg` ... `a5.jpg` | square, 400px or more |
| Product photo | `p1.jpg` ... `p7.jpg` (+ `p1-2.jpg`, `p1-3.jpg`, `p1-4.jpg` for a gallery) | 4:5, about 1200 x 1500 |
| Home page | `hero.jpg`, `hero-2.jpg` | landscape or 4:5 |
`artisans/a1.jpg`, `products/p1.jpg` and `site/hero.jpg` also work. Extensions may be jpg, jpeg, png or webp in any letter case; HEIC (iPhone) is not supported, so convert to jpg first. Restart `npm run dev` after adding files. If a file is missing, the placeholder is shown.
## Artisans who join through the studio
A photo uploaded in the studio is downscaled and stored in the browser only (demo).
## Rights and consent
Use only photographs you own or are licensed to use, and keep credits where the licence requires. Photograph a person only with their clear consent, and never present a stock photo as a specific named artisan.
## Alt text
Portraits use "Portrait of <name>"; product photos use the product name. Improve these with descriptive text when real photos are in place.
