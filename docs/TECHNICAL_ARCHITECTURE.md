# Technical architecture
**Stack:** React 18 + Vite + TypeScript, Tailwind CSS, React Router (BrowserRouter), Lucide.
**State:** one `StoreProvider` (`src/hooks/useStore.tsx`) holds favourites, artisan-created products, enquiries and the artisan profile, persisted to `localStorage` (keys `hk.favs`, `hk.products`, `hk.enquiries`, `hk.profile`). Seed content is read from `src/data/*.json`.
**Layouts:** `SiteLayout` (customer shell) wraps `StudioLayout` (artisan area) via nested routes.
## Data model (`src/types.ts`)
Product `{id,name,price,artisanId,category,art,colors,materials,story,available,image?}` · Artisan `{id,name,location,region,speciality,category,story}` · Enquiry `{id,productId,productName,name,contact,message,date,replied}` · Category `{id,name,art,colors}`. The signed-in artisan is `artisanId: 'me'`.
## Images
Uploaded photos are downscaled to 640px JPEG and stored as data URLs (device-only, limited by browser storage, silently skipped if full). Placeholders are SVG (`Art.tsx`). Real photos placed in `src/assets/images/` are discovered at build time with `import.meta.glob` (`src/utils/images.ts`) by artisan/product id and shown by `Avatar`, `ProductImage` and `Gallery`; missing files fall back to the placeholder. See `docs/IMAGE_GUIDE.md`.
## Future backend (not built)
Auth (artisan accounts); REST/GraphQL API for products, artisans, enquiries; object storage + CDN for photos (replace `resizeImage` with upload); enquiry delivery (email/SMS/WhatsApp); moderation; i18n. Replace `useStore` internals with API calls, keeping its interface.
