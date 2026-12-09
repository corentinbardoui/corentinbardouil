# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Dev server
npm run build    # Production build
npm run lint     # ESLint
npx tsc --noEmit # Type-check without emitting
```

No test suite is configured yet.

## Architecture

Bilingual showcase site (FR at the root, EN under `/en`), reproduced from the design mockups (night blue, frost, reeded glass, yellow status label).

**Routes**: two root layouts via route groups, so each language gets its own `<html lang>`:
- `src/app/(fr)/`: `/`, `/mentions-legales`, `/confidentialite`, `/conditions-de-vente`
- `src/app/(en)/en/`: `/en`, `/en/legal-notice`, `/en/privacy`, `/en/terms`
- `next.config.ts` redirects the old booking pages (`/rendez-vous`, `/en/book`) to `#echange` with a 301.

**Components** in `src/components/site/`:
- `SiteShell`: header, « FR | EN » switch, footer and company dialog, shared by every page.
- `Home`: the home page, both languages. `LegalPage`: renders the legal Markdown.
- `CompanyDialog` (client): native `<dialog>`, posts to Formspree. Every company button is a `CompanyButton`.
- `BookingButton` (client): Cal.com modal, loaded only on click, plain link as fallback.
- `MobileMenu` (client): the `<details>` menu below 760px.
- `Scroll` (client): `Header` (the single header, which turns into a floating bar as soon as the page scrolls; keep its height plus bottom margin constant) and `ScrollHint` (arrow in the white band under the hero, hidden under 760px).
- Smooth scrolling is CSS, off with reduced motion. Keep `data-scroll-behavior="smooth"` on `<html>` and give new anchored sections an `id` so they get `scroll-margin-top`.

**Content**:
- Home copy in `src/data/home.tsx`; header, footer and form copy in `src/data/chrome.ts`.
- Legal texts in `src/content/legal/<page>.<lang>.md` (supports `#`, `##`, paragraphs, `-` lists, bold, links, emails). `{{date}}` is `LEGAL_DATE` in `src/data/site.ts`.
- `SHOW_CONTENT` (`src/data/site.ts`) shows the "Ce que je partage" section. Fill the `url` fields in `src/data/home.tsx` before enabling it; a card with no url is not a link.

**Services**:
- Booking: `src/data/booking.ts`, a single French Cal.com event (`corentin-bardouil/echange`) used by both languages. Price, payment and questions are set in Cal.com. Refunds and invoices are manual.
- Company requests: Formspree, form id in `src/data/forms.ts`. Hidden `_gotcha` field against spam. No company booking on this site.
- No analytics. Adding any provider or tracker requires updating the privacy policy.

**Styling**: plain CSS in `src/app/globals.css`, no Tailwind. Breakpoints at 1040px and 760px.
- Palette: night blue `#0A1633` (hero gradient `#10204A` to `#070F27`, company band, footer), slate cards `#222D47` (hero cards `rgba(36,47,72,.92)` with a 32px backdrop blur), light `#F4F6F8`, frost `#86CFE8` `#CFECF6`, deep frost `#1E7392`, frame corners `#3592B5` (frost on night blue), yellow `#FFD27A` for the status label only. No peach anymore. 2px radius, except the status label (pill).
- Hero: night blue panel with the reeded glass texture (`public/images/verre-encart.png`, `verre-encart-mobile.png` under 760px), the name in the viewfinder frame, the status in the yellow label, then the promise, sized to stay on one line on a computer in both languages (it wraps, balanced, if it ever runs short of room). On a computer or tablet the panel fills the screen under the header and leaves only the 128px band of the scroll arrow below it (tighter paddings when the screen is under 760px tall, so the arrow stays visible) (`min-height` with a clamp): the name and the promise sit in the middle, the three cards at the bottom. Centered under 760px, where the panel keeps its natural height.
- Portrait: the photo inside the four viewfinder corners (`.portrait .coin`), no offset block behind it.

**Fonts**: self-hosted with `next/font/local` (`src/app/fonts.ts`): Manrope (`--font-manrope`) for text, Unbounded 600 (`--font-unbounded`) for the name only.

**SEO**: page titles, descriptions and paths live in `src/data/site.ts` (`pages`).
- Every page exports `metadata = pageMetadata(page, lang)` from `src/lib/seo.ts`: canonical, hreflang (`fr`, `en`, `x-default` to FR) and Open Graph / Twitter. A new page must declare its own, or it would have no canonical.
- `SITE_URL` is `https://www.corentinbardouil.com`: Vercel redirects the bare domain to www, so absolute URLs must use www.
- `robots.ts`, `sitemap.ts` (built from `pages`, `lastmod` = `LAST_UPDATE`, update it when copy changes) and `manifest.ts`.
- Home pages render Person + WebSite JSON-LD (`homeJsonLd`), limited to what the page shows.
- Icons: tab icons are the plain white « c » on night blue (`src/app/favicon.ico`, `icon.png`, `icon.svg`), legible at 16px. Large icons use the framed version, like the LinkedIn page logo: night blue, frost corners, white « c » (`src/app/apple-icon.png`, `public/icon-192.png` and `icon-512.png` for the manifest). Keep their URLs stable.
- Share images: `public/og-fr.png` and `og-en.png` (1200 x 630) follow the hero: night blue, reeded glass, status label, promise, portrait in the viewfinder frame.

**Copy rules**: do not rewrite validated copy, no em dashes, no « · », say « entreprises » rather than « PME », never « agents IA », do not name clients, partners or the unannounced company anywhere.
