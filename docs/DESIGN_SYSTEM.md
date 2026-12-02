# Design system
## Colour
Matcha `#71866A` (brand), Terracotta `#C47755` (accent), Ivory `#F7F3EA` (background), Deep Brown `#3E3932` (text), Sand `#DCCDB5` (surfaces, borders).
**Extended tokens for accessible text/buttons:** Matcha 700 `#55694F` and Terracotta 700 `#A85F3E` (white text on both is above 4.5:1; the base brand tones are about 3.9:1 and 3.4:1 and are used only for backgrounds, accents and graphics).
## Typography
Lora (headings, stories, prices), Inter (interface). Headings use tight tracking; body 16px minimum.
## Components
Buttons (`btn-primary`, `btn-clay`, `btn-ghost`, 48px min height), inputs (48px, 2px sand border), chips (44px, `aria-pressed`), cards (image-led product card with save button), tags, empty states.
## Layout and responsive behaviour
Max content width 72rem. Product grid 2 / 3 / 4 columns. Product detail is single-column on mobile and two columns with sticky image from `lg`. Bottom tab bar below `md`, top nav from `md`.
## Accessibility
Visible focus ring, labelled controls, inline `role="alert"` errors, `aria-live` result counts, reduced-motion media query, 44px+ touch targets. Illustrations are labelled as placeholders.
