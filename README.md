# Image Gallery

React + Vite app with multiple gallery and carousel demos. Each gallery is available at its own URL.

## Screenshots

| | |
|---|---|
| ![Screenshot](public/Screenshot_7.jpg) | ![Screenshot](public/Screenshot_9.jpg) |
| ![Screenshot](public/Screenshot_10.jpg) | ![Screenshot](public/Screenshot_11.jpg) |
| ![Screenshot](public/Screenshot_12.jpg) | ![Screenshot](public/Screenshot_13.jpg) |

## Setup

```bash
npm install
```

## Scripts

- **`npm run dev`** — start dev server (with HMR)
- **`npm run build`** — build for production
- **`npm run preview`** — preview production build locally

## Routes

- `/` — Home (list of all galleries)
- `/culture` — Watermark + Three.js canvas carousel
- `/climbing` — Coverflow swiper with info panels
- `/portrait` — Scroll-driven seamless loop
- `/city` — Mouse-driven 3D carousel
- `/slider` — Prev/next card slider
- `/carousel-3d` — Mouse-driven 3-panel carousel
- `/team` — Team member carousel with dots

## Structure

- `src/main.jsx` — React entry point
- `src/App.jsx` — Routes and layout
- `src/pages/Home.jsx` — Gallery index
- `src/components/` — Gallery components
- `public/` — static assets (including screenshots)
