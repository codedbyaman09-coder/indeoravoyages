# Indeora virtual assistant

The published static site includes a transparent, topic-based prepared guide. It is not live AI yet. The client tries POST `/api/indeora-chat` and falls back to clearly labelled, fixed replies if unavailable. It never renders model HTML. No conversation is stored in localStorage; closing/reloading the page discards it.

`server.mjs` is the server-only AI handler. `knowledge.json` contains public site context with pricing paragraphs excluded. `start-server.mjs` is an optional Node adapter for the developer's React + Vite deployment. Run `node chat/start-server.mjs` behind the existing trusted HTTPS reverse proxy; configure `OPENAI_API_KEY` as a server secret and `OPENAI_MODEL` as a structured-output-compatible model in the server environment. Do not include either secret in VITE variables or browser assets.

To activate AI on Sites, install OpenAI Developers and complete its API-key authorization workflow. Then migrate the same Site's static serving to a supported Worker, exposing this handler at `/api/indeora-chat`; preserve all 47 page paths and the existing audience. The current production static configuration intentionally remains intact until that connection is available. No AI calls or API charges have been made by this implementation.

Restrictions: French replies as the virtual Indeora assistant, exclusively India itineraries, culture and history; no prices, quotes, discounts or abusive/unrelated replies. Input and output moderation, structured scope classification, post-generation money filtering, known-page link validation, server-only key, 1,000-character messages and short history. Maximum 15 requests per minute per visitor in an instance; deploy a shared edge rate limiter before public high-volume use. Request bodies and API keys are not logged. OpenAI requests use `store:false`, which does not itself change the provider's abuse-monitoring retention policy.

Live model behavior still requires testing after activation. Mocked tests check the handling and failure paths; they cannot guarantee how every model reply will behave.
