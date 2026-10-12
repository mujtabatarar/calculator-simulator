# Calcarium

An independent calculator simulator library, deployed on Cloudflare at `https://simulator.zeepora.com`. The catalog has 112 model pages: 61 Casio, one Texas Instruments, and five each from Sharp, Canon, Citizen, HP, Aurora, Deli, Olympia, Victor, MILAN, and Rebell. Pages are available in English, Spanish, Japanese, Arabic, French, German, Portuguese, Italian, and Urdu. Each model has a product photograph, a source link, an interactive calculation preview, and a supported/planned feature list. Casio and TI pages have photographed key hotspots; the 50 new brand pages display the photograph beside a separate core calculation keyboard until model-specific key maps are verified.

## Run

```sh
npm run build
npm run qa
```

Serve `dist/` with any static server. Each model has an English route at `/<brand>/<model>/` and translated routes at `/<locale>/<brand>/<model>/`. The build emits canonical URLs, alternate-language tags, a multilingual sitemap, and `llms.txt`. Cloudflare Workers static assets deployment is configured in `wrangler.jsonc`.

## Adding a model

1. Add a model record in `src/models.js` or `src/brand-models.js`, using the manufacturer's documentation for identity and capabilities.
2. Implement any new key behavior in `src/app.js` and math semantics in `src/engine.js`.
3. For a new hardware family, add a verified photographed key map in `src/hardware.js`. Record image provenance in `IMAGE_SOURCES.md` or `BRAND_IMAGE_SOURCES.json`.
4. Add model-specific behavior tests and run `npm run qa`.
5. Change a feature from planned to supported only after its behavior has been verified against the model's documentation.

## Current limits

The models share a core calculation engine. The 50 new brand pages do not emulate the photographed hardware keys or special firmware modes. Natural display, fractions, statistics, printing, graphing, RPN and other model-specific behavior are not implemented. Product image resolution depends on the original manufacturer or distributor image. These are independent educational previews, not manufacturer software.

The QA command checks all 1,017 HTML routes, 50 newly sourced product images and thumbnails, 61 unique Casio photographs, photo key-map bounds, language metadata, crawl files, and calculation core tests. It cannot certify full firmware equivalence; that requires model-specific manual tests.
