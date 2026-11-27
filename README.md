# Presentation deck

A blank React presentation scaffold using the official Reveal.js React wrapper.

## Run locally

```sh
pnpm install
pnpm dev
```

Open <http://localhost:5173> and use the arrow keys to navigate.

## Edit the slides

Edit [`slides.md`](./slides.md). Separate slides with a line containing `---`. Add presenter notes below a `Notes:` line; press `S` in the presentation to open speaker view.

## Build

```sh
pnpm build
pnpm preview
```

The production site is generated in `dist/`.

## Export a PDF

Run `pnpm dev`, open <http://localhost:5173>, then print to PDF in Chrome or Chromium. The print stylesheet lays out one 16:9 slide per page.
