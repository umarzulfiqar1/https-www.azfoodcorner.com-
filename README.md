# AZ Food Corner — Storefront Theme

A production-shaped Next.js storefront theme reconstructed from **https://www.azfoodcorner.com** using the [REA (Reverse Engineer Anything)](https://github.com/morluto/rea) workflow: capture the shipped page, read the compiled theme tokens and RSC payloads, then rebuild the design and behaviour from evidence rather than guesswork.

> Design, menu data, brand assets and copy belong to AZ Food Corner. This repository is a theme reconstruction for engineering and design reference.

## What was recovered

| Layer | Evidence | Reconstruction |
| --- | --- | --- |
| Design tokens | `:root` CSS variables in the compiled stylesheet | `app/globals.css` (`--primary #B51217`, cream page `#FFF8F0`, etc.) |
| Type scale | `next/font` variables (Poppins, Inter, Plus Jakarta Sans, Roboto, Outfit) | Poppins display + Inter body |
| Catalog | RSC `initialCatalog` payload (10 categories, 28 items, real prices, badges) | `data/catalog.json` |
| Hero | 3 Cloudinary banner slides | `components/hero-carousel.tsx` |
| Menu UI | Sticky category rail, search bar, best sellers, category banners | home page components |
| Cart | `restaurant_cart_state_azfoodcorner` localStorage contract | `components/providers.tsx` |
| Order flow | First-visit delivery/pick-up modal, View Cart pill, cart drawer | `components/order-type-modal.tsx`, `cart-drawer.tsx` |
| Content | FAQ + privacy copy, contact details, socials, footer | `data/site.ts` |

## Pages

- `/` — interactive menu: hero slider, sticky category rail, search, best sellers, category sections
- `/menu` — menu index with section cards
- `/category/[slug]` — category listing
- `/menu/[category]/[item]` — item detail with quantity + add to cart
- `/search` — menu search
- `/checkout` — order form, payment method, order summary, success state
- `/track-order`, `/faq`, `/privacy`

## Run

```bash
npm install
npm run dev
```

```bash
npm run build && npm start
```

## Structure

```
app/                 routes (App Router) + metadata routes (robots, sitemap)
components/          header, hero, category rail, product cards, cart, checkout
data/catalog.json    recovered menu catalog
data/site.ts         brand, contact, hero slides, FAQ, privacy copy
lib/                 catalog helpers, Cloudinary renditions, types
```

## Notes

- Images are served from the storefront's Cloudinary account through `next/image` (`res.cloudinary.com/dvyhnxnpq`).
- Cart and order state persist locally, matching the live storefront's storage keys.
- No backend is included: checkout and tracking are client-side demo flows.
