# EPIK WRAPS

A single-page business website for EPIK WRAPS, built with TanStack Start, React, and Vite.

This repository is connected to [Lovable](https://lovable.dev/projects/8de9303a-ab1b-422b-8464-7e7258f023e0); commits pushed to the default branch sync with the Lovable editor.

## Development

```sh
bun install
bun run dev
```

Run `bun run build`, `bun run lint`, and `bun run test` to validate changes.

## Site content

- Business details are in `src/lib/site.ts`.
- Service names and prices are in `src/lib/services.ts`.
- The editable “Why choose us?” points are in `src/lib/reasons.ts`.
- Missing business copy, prices, reviews, and hours are intentionally shown as placeholders.
- The enquiry form opens WhatsApp with the visitor's message prepared; the visitor sends it from WhatsApp.

## Photos

Add optimized WebP image pairs to `src/assets/photos`: `<name>.webp` for the full-size image and
`<name>-small.webp` for its thumbnail. The gallery and service cards use thumbnails; opening a
gallery image uses its full-size pair. Use descriptive filenames for accessible image descriptions.
