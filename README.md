# Thwel's — drawing gallery

A small, fully static, Pinterest-style gallery for the artist **Thwel**.
Next.js (App Router) + TypeScript + Tailwind CSS, exported as plain HTML (`output: "export"`).
No CMS, no backend, no database: the artworks live in one TypeScript file.

## Quick start

```bash
npm install
npm run images   # process photos in /raw → public/artworks + src/data/artwork-meta.json
npm run dev      # http://localhost:3000
npm run build    # static site in /out
npx serve out    # preview the exported site
```

## Add a new drawing

1. **Put the photo in `/raw/`.** Crop it by hand first so only the artwork is visible
   (the script trims a plain uniform border, but it can't remove hands, leaves, tables…).
2. **Add an entry to `src/data/artworks.ts`:**

   ```ts
   {
     slug: "morning-fern",              // URL: /pin/morning-fern/
     title: "Morning Fern",
     description: "A fern unrolling, in fine ink lines.",
     date: "2026-12-06",                // ISO date — newest appears first
     category: "Flora",                 // new categories become filter chips automatically
     tags: ["ink", "fern"],
     file: "IMG_1234.jpg",              // filename inside /raw
   },
   ```
3. **Run `npm run images`.** This writes the WebP files and updates `src/data/artwork-meta.json`.
   Commit both the images and the JSON.

That's it — the home grid, category chips, detail page, "More like this", and OG tags all
come from that list.

## What `npm run images` does

`scripts/process-images.mjs`, for each entry in `artworks.ts`:

- rotates by EXIF, trims any leftover uniform border
- applies a gentle auto-levels (`normalise`) — **colour is preserved**
- adds 4% white padding
- writes `public/artworks/{slug}-{400,600,800,1200,1800}.webp` (600 is the grid image,
  1800 the detail/zoom/download/OG image; the others let `srcset` pick smaller files on phones)
- creates a 16px-wide blur placeholder
- writes `src/data/artwork-meta.json` (`slug → { width, height, blurDataURL }`), which the
  masonry uses to reserve exact space for every image (no layout shift)

It warns about entries whose photo is missing and photos with no entry.

## Pages

| Route          | What                                                                      |
| -------------- | ------------------------------------------------------------------------- |
| `/`            | Masonry grid (2/3/4/5 columns), category chips, filter kept in `?c=`      |
| `/pin/[slug]/` | Zoom/pan viewer, share, download, save, tags, "More like this"            |
| `/saved/`      | Drawings saved in this browser (localStorage `artemis:saved`)             |
| `/about/`      | Bio and contact links                                                     |

Keyboard on a detail page: **← / →** previous/next artwork, **Esc** back.
Zoom: double-click, +/− buttons, pinch on touch, Ctrl/⌘ + wheel or trackpad pinch on desktop.

## Before going live

- Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.com`) in Vercel so Open Graph
  image URLs are absolute and correct. The fallback is a placeholder.
- Edit the bio and the Instagram / email placeholders in `src/app/about/page.tsx`.
- Titles, descriptions, dates and categories in `artworks.ts` are placeholders.

## Deploy (Vercel)

Import the repo in Vercel; the defaults work (framework: Next.js, build: `next build`).
The `postbuild` script (`scripts/fix-export-segments.mjs`) only matters for local builds on
Windows, where Next.js writes some prefetch files into nested folders; on Linux it does nothing.

## Structure

```
raw/                         original photos (input)
scripts/process-images.mjs   image pipeline
src/data/artworks.ts         the artwork list (edit this)
src/data/artwork-meta.json   generated — don't edit
src/lib/                     data helpers, useSaved, useColumns
src/components/              Masonry, PinCard, ZoomViewer, SaveButton, …
src/app/                     routes
```
