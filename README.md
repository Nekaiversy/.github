# Nekaiversy organization profile

Source files for the public `Nekaiversy/.github` repository. GitHub displays `profile/README.md` on the organization overview.

## Assets

- `assets/avatar.png` — 512 × 512 GitHub organization avatar.
- `assets/avatar.svg` — vector avatar source.
- `assets/logo.svg` — transparent geometric N monogram.
- `assets/banner.svg` — 1600 × 480 profile banner.
- `assets/banner.png` — PNG preview of the banner.

The original mark uses light pillars and a mint diagonal. The palette is graphite `#111918`, raised graphite `#172320`, warm light `#EEF3ED`, muted green `#A6B9AE`, and mint `#91DFC0`.

The SVG banner uses Segoe UI with Inter, Arial, and generic sans-serif fallbacks. Font files are not embedded or redistributed. PNG exports are rendered from the SVG sources.

## Regenerate

Install the pinned `sharp` dependency, then run the generator from this directory:

```sh
npm install
npm run assets
```

The generator writes only the five named files in `assets/`. It prints their dimensions and sizes after generating them. The initial PNG exports were rendered with `sharp` 0.35.5 on Windows using Segoe UI. No Git or GitHub operations are performed.
