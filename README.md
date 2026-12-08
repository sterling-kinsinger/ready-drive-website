# Ready Drive website

The public website for Ready Drive: offline survival libraries, loaded, tested and packed in North Idaho.

## What this is, in plain words

- **Next.js** builds the pages. It is the "N" in the **T3 stack** (Next.js, TypeScript, Tailwind, plus tRPC, Prisma and NextAuth when we need them).
- **TypeScript** is JavaScript with labels on every value, so mistakes show up before the site goes live.
- **Tailwind** is how the page is styled. The brand colors and fonts live in one place: `src/styles/globals.css`.
- **Shopify** runs the cart, payment and orders. Our site shows the products. When someone presses **Buy**, the site asks Shopify for a checkout link and sends the buyer there.

## Where things are

| File | What it holds |
| --- | --- |
| `src/app/page.tsx` | The homepage, section by section |
| `src/components/brand.tsx` | Logo, buttons, topo lines and the drawn product (until real photos exist) |
| `src/lib/catalog.ts` | Product names, model numbers, working prices, Shopify handles |
| `src/lib/shopify.ts` | The connection to Shopify's Storefront API |
| `src/app/actions.ts` | What happens when a Buy button is pressed |
| `src/styles/globals.css` | Field Grade brand tokens (colors, fonts, corner radius) |
| `public/brand/` | Logo files from the brand kit |

## Run it on your computer

1. Install [Node.js](https://nodejs.org) (version 20 or newer).
2. In a terminal, inside this folder: `npm install` (downloads the building blocks, once).
3. `cp .env.example .env` (makes your private settings file).
4. `npm run dev`, then open http://localhost:3000.

Without Shopify settings, the Buy buttons show a "Store opens soon" note. That is expected.

## Connect Shopify (later)

1. In Shopify admin, install the **Headless** sales channel and create a storefront.
2. Copy the **public access token** and your store's `.myshopify.com` address into `.env` (and later into the hosting dashboard).
3. Create three products whose handles match `src/lib/catalog.ts`: `ready-stick-rd-128`, `ready-drive-rd-1000`, `ready-power-kit-pk-1`.

## Brand rules that the code follows

- Never write "Made in USA" or "Assembled in USA". Use "Loaded, tested and packed in North Idaho".
- Never use "Survive" as a product name (trademark conflicts). Write "Ready Drive" in text, "READY DRIVE" only in the logo. No ™ until an attorney clears the name, and never suggest a tie to Ready.gov or FEMA.
- Amber is the one signal color. Calm voice, no doom words.
