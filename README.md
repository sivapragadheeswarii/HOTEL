# Vaasanai — Restaurant Website

React 18 + Vite + Tailwind CSS v4 + Framer Motion.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Customize

Everything (name, address, hours, dishes, prices, photos, reviews) is in **`src/data.js`**.

- **Photos** — currently Unsplash URLs. Drop the restaurant's own photos in `/public` and use paths like `"/biryani.jpg"`.
  If any photo fails to load, an illustrated plate is shown automatically (`SmartImage` in `ui.jsx`).
- **Colours / fonts** — `@theme` block in `src/index.css` (`ink`, `coal`, `cream`, `saffron`, `chili`, `leaf`).
- **Reviews** — the testimonials are sample text; replace with real guest reviews before going live.
- **Reservation form** — `onSubmit` in `Reservation.jsx` has a TODO to POST to your backend (Express / API Gateway etc.).

## Animations used

| Section | Effect |
|---|---|
| Loader | Letter-by-letter reveal, clip-path wipe out |
| Navbar | Slides in, shrinks into a blurred pill on scroll, circular-reveal mobile menu |
| Hero | Staggered word reveal, spinning plate with mouse-follow 3D tilt, floating spices & cards, scroll parallax |
| Marquee | Two tilted infinite rows in opposite directions |
| About | Parallax images, rotating circular badge, count-up numbers |
| Menu | Animated tab pill (`layoutId`), veg-only toggle, cards animate in/out with layout |
| Specials | Pinned section — vertical scroll moves cards horizontally |
| Testimonials | Auto-slider with blur/slide transition, pauses on hover |
| Gallery | Clip-path reveal on scroll, hover zoom + caption |
| Reservation | Floating labels, guest picker pill, animated check-mark success |
| Global | Scroll progress bar, film-grain overlay, `prefers-reduced-motion` respected |

## Deploy (S3 + CloudFront)

`npm run build` → upload `dist/` to the bucket. `base: "./"` in `vite.config.js` keeps asset paths relative.

# HOTEL
