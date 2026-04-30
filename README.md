# Building Seeds — journey prototype

Raster slideshow with phone frame. Add **`raster/1.jpg` … `raster/27.jpg`**; **`npm run dev`** / **`npm run build`** copy them to **`public/raster/`**.

## Run locally (recommended)

```bash
npm install
npm run dev
```

Opens **http://localhost:8765** in your browser. Use Next / arrow keys; deep links like `http://localhost:8765/#step-14` work.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import in Vercel → **Framework preset: Vite** (or Other).
3. **Build command:** `npm run build`  
   **Output directory:** `dist`
4. Share **`https://your-project.vercel.app`** (and `#step-N` for a specific slide).

## Screen images

Put **27** images in **`raster/`**, named **`1.jpg`** through **`27.jpg`** (same order as the journey steps in `index.html`). To use **`.png`** instead, change **`RASTER_EXT`** in `index.html`.

**`npm run dev`** / **`npm run build`** copy **`raster/`** → **`public/raster/`** (PNG, JPG, WebP).
