# HaathKatha

**Every hand has a story.**

HaathKatha is a digital home for India's traditional artisans. It lets makers show their handmade work, tell the story behind it and receive enquiries, and lets customers discover authentic crafts and the people who make them.

> **Status: front-end MVP.** All artisans and products are **demo data**. There is no backend, login, payment or cloud storage. Data you create is saved in your own browser only.

## Problem
Skilled artisans often have little digital presence, and buyers rarely see who made a piece or why it matters. Generic marketplaces hide the maker behind a product listing.

## Features (implemented)
**Customer:** home, craft categories, explore with search + category/region/availability filters + price sort (filters live in the URL), product pages with story and materials, artisan profiles, saved favourites, enquiry form with validation.
**Artisan studio (`/studio`):** create/edit profile, add products with a photo (resized and kept on the device), manage products (mark available/unavailable, delete), enquiry inbox (mark as replied).
**Quality:** responsive layouts (bottom tab bar on mobile, top bar from tablet up), keyboard focus styles, labelled forms with inline errors, empty/not-found/success states, reduced-motion support.

**Not implemented (needs a backend or future work):** accounts and authentication, payments and orders, cloud image upload, real delivery of enquiries to artisans, follow, voice input, editing an existing product, translations (English only), real photography (illustrated placeholders are used).

## Adding real photos
Drop images into `src/assets/images/` named after the artisan or product id (for example `a1.jpg`, `p1.jpg`, `hero.jpg`). Folders are optional. They appear automatically; placeholders show where a photo is missing. See [docs/IMAGE_GUIDE.md](docs/IMAGE_GUIDE.md).

## Screenshots
_Add screenshots to `docs/screenshots/` and link them here after running the app locally._

## Tech stack
React 18, Vite 5, TypeScript, Tailwind CSS 3, React Router 6, Lucide icons. Fonts: Lora and Inter (Google Fonts).

## Installation
```bash
npm install
cp .env.example .env   # optional; no variables are required
```

## Development commands
| Command | Purpose |
|---|---|
| `npm run dev` | Start the dev server (http://localhost:5173) |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | TypeScript check only |

## Deployment (GitHub + Vercel)
1. `git init && git add . && git commit -m "Initial commit"`, create a GitHub repository and push.
2. In Vercel choose **Add New → Project**, import the repository. Framework preset: **Vite** (build `npm run build`, output `dist`).
3. Deploy. `vercel.json` rewrites all routes to `index.html` so deep links work.

## Project structure
```
public/            favicon, images/ (drop real photos here), icons/
src/components/    Art, ProductCard, ProductImage, Field, Empty
src/layouts/       SiteLayout (customer), StudioLayout (artisan)
src/pages/         Home, Explore, ProductPage, ArtisanPage, Saved, Studio*
src/data/          products.json, artisans.json, categories.json (demo data)
src/hooks/         useStore (state + localStorage)
src/utils/         format, image resizing, bundled-photo lookup
src/assets/images/ real photographs (artisans/, products/, site/)
docs/              product and technical documentation
```
Docs: [overview](docs/PRODUCT_OVERVIEW.md), [requirements](docs/PRODUCT_REQUIREMENTS.md), [user flows](docs/USER_FLOWS.md), [design system](docs/DESIGN_SYSTEM.md), [architecture](docs/TECHNICAL_ARCHITECTURE.md), [roadmap](docs/DEVELOPMENT_ROADMAP.md).
