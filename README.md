# Calcarium

An independent calculator simulator library, deployed on Cloudflare at `https://simulator.zeepora.com`. The current catalog has 51 Casio products and the TI-30XS MultiView. Every page uses a real front photograph with interactive key hotspots, a live screen overlay, and optional synthesized key sounds. Their pages list supported and planned features so visitors can distinguish the current core-mode simulator from full hardware emulation.

## Run

```sh
npm run build
npm run qa
```

Serve `dist/` with any static server. Each model has a generated route at `/<brand>/<model>/`. Cloudflare Workers static assets deployment is configured in `wrangler.jsonc`.

## Adding a model

1. Add a model record in `src/models.js`, using the manufacturer's documentation for the description and feature list.
2. Implement any new key behavior in `src/app.js` and math semantics in `src/engine.js`.
3. For a new hardware family, add a photographed key map in `src/hardware.js`. Record image provenance in `IMAGE_SOURCES.md`.
4. Add model-specific behavior tests and run `npm run qa`.
5. Change a feature from planned to supported only after its behavior has been verified against the model's documentation.

## Current limits

The current models share a scientific calculation engine. The photographs match the physical appearance of the selected models, but not every photographed key has an implemented behavior. Natural display, fractions, statistics and other mode-specific behavior are not implemented. These are independent educational simulations, not manufacturer software.

The QA command checks route coverage, 52 product images, 40 card thumbnails, photo key-map bounds, SEO files and calculator core tests. It cannot certify pixel-perfect appearance or full firmware equivalence; those require visual review and model-specific manual tests.
