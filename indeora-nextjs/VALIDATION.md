# Handoff validation

- Next.js 16.3.8 production build completed successfully.
- All 47 website pages are prerendered; metadata routes and the prepared-chat API route compile.
- `npm run check` passed: 47 routes, 2,503 local links/assets, anchor targets, one H1 per page, image references, page metadata and JSON-LD.
- Rendered `<main>` text on every route matches the latest published-site source, including recent postcard and itinerary changes.
- Structured-data origins are mapped to the configurable production domain.
- Browser/mobile-device visual and hydration verification was not performed. Local HTTP probes could not reach the container's server listener, so HTTP redirect behavior was checked in configuration rather than verified end-to-end.
- Live AI was not called, activated, provisioned or charged. Its previous source is retained unchanged in developer-reference; the working chat uses labelled prepared replies.

Developer should run the supplied project and check the menu, itinerary dialogs, filters, enquiry email, chat, and responsive layouts in an actual browser before deployment.

Mobile update: hero text uses flow-based height; narrow cards/forms stack, postcard description spans the card, travel facts gain mobile icons, and chat uses a compact mobile launcher. Production build and source checks passed after this update. Physical-device visual verification remains outstanding.

Tailwind update: Tailwind v4 + PostCSS installed; 920 standard declarations migrated to @apply, brand tokens added, Preflight omitted to preserve the existing reset. Production build and all 47 route checks passed. Compiled CSS contains no unresolved @apply, and retains map blending and gold region links. Browser visual comparison has not been performed.

Editorial refinement: latest build and 47-route check passed (2,602 local links/assets). Static audit passed 2,837 local references and anchor targets, one H1 and unique IDs. Rendered main text matches latest Site source on all routes, with keyword metadata present. Original postcard copy/stamp preserved. Browser/device visual verification remains outstanding.

White/charcoal revision: production build and 47-route checks passed (2,646 local links/assets). Static audit passed 2,881 local references, unique titles and descriptions, one H1, unique IDs and anchor targets. Rendered main content matches the latest static source on all 47 routes. The approved homepage navigation strip is absent; full navigation remains available. Browser/mobile visual testing and public-domain SEO submission remain outstanding.

Screenshot/mobile corrections: Next production build passed; all 47 page checks passed with additional nonempty asset and responsive image checks. Static audit passed 2,881 references/anchors and 422 responsive image candidates with dimensions checked. All WebP derivatives decode. Main text matches current Site source. Three generated PNG icons have true alpha. Physical-phone visual QA and real-world load timing remain outstanding.
