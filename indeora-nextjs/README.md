# Indeora Voyages — Next.js + Tailwind CSS developer handoff

Complete Next.js App Router source for the current Indeora website: all 47 pages, latest hero alignment, slimmer postcard banner with restored seal, corrected itinerary section order, original Indeora images, shared navigation/footer and responsive styles. Content is real editable React JSX, not an iframe or embedded HTML website.

## Run

Use Node.js 22.12 or later.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For production:

```bash
npm run build
npm start
```
# seeder file run 
```bash 
node indeora-nextjs/seeder.mjs
```

`npm run check` validates the source routes, images and links. The exact dependency versions are recorded in package-lock.json. The production build uses webpack explicitly.

## Project map

- `app/page.jsx`: homepage; `app/<slug>/page.jsx`: 46 interior routes.
- `content/pages/*.jsx`: editable page content, including the itinerary programmes and homepage dialog.
- `components/`: shared Header, Footer, FloatingContact and SitePage.
- `styles/globals.css`: Tailwind v4 entrypoint, brand tokens, explicit page/component source scanning.
- `styles/`: 920 existing declarations migrated to Tailwind `@apply`; bespoke responsive, postcard and map rules retained.
- `postcss.config.mjs`: Tailwind PostCSS build integration.
- `public/`: all supplied image/logo/postcard assets and current browser interactions.
- `content/manifest.json`: per-page titles, descriptions, body classes and JSON-LD.
- `content/metadata.js`: Next metadata and canonical/structured-data URL handling.
- `app/sitemap.js` and `app/robots.js`: generated SEO endpoints.
- `next.config.mjs`: Node build and 47 permanent legacy `.html` redirects.

## URLs and SEO

Routes use clean URLs (`/destinations`, `/rajasthan`, `/a-propos`). Old paths (`/destinations.html`, etc.) permanently redirect to their matching pages, preserving query strings and browser fragments. Internal links use the clean paths. Pages are prerendered with their full text available to search engines. Set `NEXT_PUBLIC_SITE_URL` to the actual production origin before building; `.env.example` uses https://indeoravoyages.com. No social-preview image has been invented.

Page links deliberately use normal anchors so the original DOM-based filters, dialogs, menus and chat initialise on every full page visit. If replacing them with Next Link for client-side transitions, first refactor those interactions into React components with proper lifecycle cleanup. This keeps the current behavior faithful and avoids duplicate listeners.

## Existing functional limitations, preserved

- Contact form prepares an email using `mailto:`. It does not automatically deliver or persist leads. Recipients remain bonjour@indeoravoyages.com and xavier@indeoravoyages.com.
- The live site chat is a clearly labelled prepared guide. It is NOT connected to live AI. The Next route `/api/indeora-chat` returns prepared mode so the existing safe guide works. It covers India itineraries, culture/history and forwards pricing requests to the team.
- `developer-reference/chat/` contains the prior server-side AI handler and knowledge snapshot copied unchanged for developer review. It is not imported into this application, called, tested with a live API or exposed in public assets. Complete the secure credential authorization and model setup before adapting that handler to the Next route. No API key is included.
- Xavier, Priya and Shiv Lal still have portrait placeholders where no genuine portrait was supplied. Do not substitute invented people.
- Original image assets and existing credits/watermarks are preserved. Retain applicable image credits and permissions.

## Deployment

Deploy with a Node-capable Next host or your existing VPS. `npm start` runs the compiled build. If your developer chooses standalone output later, follow Next’s standalone asset-copy instructions. Configure HTTPS, reverse proxy and the final domain with your host.

This source package includes the latest mobile improvements published to the Sites website.

## Tailwind CSS

Tailwind v4 is installed locally and compiled through PostCSS; no CDN dependency. The existing component classes now use Tailwind `@apply` for standard layout, typography, display and colour rules. Custom exact dimensions, imagery and postcard styling stay in CSS so the established design is preserved. This is a hybrid Tailwind component stylesheet approach, not an all-utility JSX rewrite.

Preflight is intentionally omitted because the original site already has its own reset. Brand tokens support `text-indeora-gold`, `bg-indeora-charcoal`, `bg-indeora-navy`, `bg-indeora-paper` and `font-editorial`. Add normal Tailwind classes in React JSX or use `@apply` inside the existing component styles. Keep class strings literal for source detection.

The destination map uses white linework blended into the existing background, and the four links beneath it are gold. All latest published corrections are included.

## Latest editorial refinement

The current handoff includes calmer sentence-case typography, page contents navigation, a homepage Carnet Indeora section, itinerary preparation links, original Kerala photography in the homepage editorial section, and more descriptive page titles. Page-specific keywords are represented both in static metadata and Next metadata; Google ignores the meta-keywords tag, so visible content and descriptive page titles remain the main focus here. Postcard wording, seal, team identity, Holi imagery, white map treatment and gold region links are preserved.

The previous contact form and prepared-chat limitations still apply. This update does not add a lead-delivery backend or activate AI.

## Approved white / charcoal revision

Content backgrounds are white; navigation and footer are deep charcoal. The authentic postcard remains warm paper with its original stamp. The homepage opening was replaced with the approved text and an author link. Only the separate homepage reading-navigation strip was removed. Its destinations are included in the shared top navigation, with the full menu available below 1200px to avoid crowding.

Common itinerary, destination and team headings now use straightforward French. All 47 pages have distinct titles and descriptions, one H1 and page-specific keywords. No ranking guarantee is implied.

## Public-domain SEO launch

The Sites review URL has restricted access; it is not the public production SEO launch. Deploy this Next.js project on the publicly accessible indeoravoyages.com domain and set NEXT_PUBLIC_SITE_URL accordingly. Confirm the final HTTPS domain, canonical URLs, permanent legacy redirects, sitemap and robots endpoints. Verify domain ownership in Google Search Console and submit the sitemap. Check indexing and real page performance after deployment. Do not publish duplicate copies on multiple indexable domains. The handoff includes no Search Console credentials or completed submission.

Source reference for the content approach: https://developers.google.com/search/docs/essentials and https://developers.google.com/search/docs/fundamentals/creating-helpful-content . The implementation uses descriptive titles, headings, links and helpful travel content; it does not rely on meta-keywords for Google rankings.

## Screenshot corrections and loading improvements

Postcard edge is clipped by less than 1% to hide its baked white outline, with no added frame/padding; its text and stamp are preserved. Opening heading and body text are centered. Homepage editorial photographs have a small inset from their section edges. Numeric decoration was removed from feeling cards, notebook links and process steps, as requested. Process headings are explicitly white against softer charcoal (#303637). Mobile promise rows, editorial photos and text now stack within the viewport, with consistent 16px body text.

Three transparent PNG sketch icons use a small hover lift; reduced-motion preferences disable animation. Assets: public/promise-compass-sketch.png, public/promise-calendar-sketch.png, public/promise-notebook-sketch.png. Built-in imagegen prompts requested respectively a travel compass, blank calendar with sun, and travel notebook with pencil, in a consistent charcoal graphite pencil sketch with muted gold accents, true alpha and no words/numbers/logos. Files were resized mechanically to 240px for web delivery.

Existing photographs now have prebuilt 480/960/up-to-1600px WebP derivatives with srcset/sizes. Original sources remain included. The postcard uses lossless WebP. Below-fold images are lazy-loaded; heroes retain high fetch priority. These reduce transferred image bytes; no one-second real-world load guarantee or measured Lighthouse/Core Web Vitals score is claimed. Actual mobile browser verification and network performance measurements remain outstanding.


## Footer, reviews and legal pages — 1 October 2026
Social marks use the Simple Icons SVG paths (Facebook, Instagram, Google and Trustpilot), downloaded from the project’s public icon source. Social links sit under the Indeora logo; Google and Trustpilot links sit in the home reviews section. Review cards link to the Google URL supplied by Indeora. No remote social widgets or review scraping are installed.

Cookie preferences are stored locally for 180 days under `indeora_cookie_preferences_v1`. Acceptance, rejection, per-category choice, reopening and withdrawal update the record and dispatch `indeora:consent`. No advertising or analytics integrations currently exist. Future integrations MUST be blocked until the matching consent is present; the UI alone is not a third-party tracker blocker. Google Fonts still makes external requests. Platform-managed authentication/security is outside this frontend preference manager.

Two new routes: `/cookies` and `/mentions-legales-cgu`. Legal copy describes this version’s actual mailto form, prepared chat and Sites hosting. Before moving to production, validate legal text, registration CIN/address against the incorporation certificate, add verified GST/insurance details if required, update host identification, and align privacy/retention information with real business practices. The existing conditions page is retained; complete signed sales terms, cancellation/refund/payment policy should be supplied by the business. Registration research source: https://www.zaubacorp.com/INDEORA-VOYAGES-PRIVATE-LIMITED-U52291RJ2026PTC114099 (CIN U52291RJ2026PTC114099, registration 114099, incorporated 8 May 2026). Address also appears in India Ministry of Tourism NIDHI directory search results. This handoff does not assert legal compliance.
