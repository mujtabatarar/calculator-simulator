# Calcarium

An independent calculator simulator library, deployed on Cloudflare at `https://simulator.zeepora.com`. The current catalog has 21 Casio models and the TI-30XS MultiView. Their pages list supported and planned features so visitors can distinguish the current core-mode simulator from full hardware emulation.

## Run

```sh
npm run build
npm run qa
```

Serve `dist/` with any static server. Each model has a generated route at `/<brand>/<model>/`. Cloudflare Workers static assets deployment is configured in `wrangler.jsonc`.

## Adding a model

1. Add a model record in `src/models.js`, using the manufacturer's documentation for the description and feature list.
2. Implement any new key behavior in `src/app.js` and math semantics in `src/engine.js`.
3. Add model-specific behavior tests and run `npm run qa`.
4. Change a feature from planned to supported only after its behavior has been verified against the model's documentation.

## Current limits

The current models share a scientific calculation engine. Natural display, fractions, statistics and other mode-specific behavior are not implemented. These are independent educational simulations, not manufacturer software.
