<div align="center">

<img src="public/media/brand/logo.jpg" alt="Kunjikkas Cafe logo" width="150" />

# Kunjikkas Cafe — *The Taste of Malabar*

A modern, premium, fully responsive website for **Kunjikkas Cafe**, an authentic Malabar café in **Al Karama, Dubai**. Slow‑cooked biryani, fresh‑pressed juices, traditional breakfast and the karak chai you grew up with.

![React](https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white)
![Accessibility](https://img.shields.io/badge/A11y-WCAG_AA-1B6B5B)

</div>

---

<div align="center">

![Kunjikkas Cafe — home](screenshots/home.png)

</div>

## ✨ Overview

The entire visual identity is drawn from the café's logo — **deep pine‑teal on warm ivory**, with a **Malabar‑gold** accent, editorial **Fraunces** display type paired with the friendly rounded **Nunito**, and recurring **arch + diamond** motifs with a soft film grain. The result is warm, premium and unmistakably Malabar — not a generic template.

## 🍽️ Features

- **Five pages + a branded 404** — Home, Menu, Gallery, About, Contact
- **Floating, scroll‑aware navbar** that melts into a glassy cream pill on scroll, with a full‑screen animated mobile menu
- **Accessible lightbox gallery** — filterable masonry of every photo & video, keyboard + swipe navigation, thumbnail strip, inline video playback
- **Zoomable menu** — the café's *real* menu board, with wheel / pinch / drag‑to‑pan zoom
- **A real, structured menu** — Malabar dishes grouped by category with prices in **Dhs (AED)**, transcribed from the in‑store board
- **Smooth, tasteful motion** — staggered scroll reveals, page transitions, a specialties marquee and an ambient reel — all respecting `prefers‑reduced‑motion`
- **Built for production** — route‑based code‑splitting, self‑hosted fonts, lazy media with explicit dimensions (no layout shift), per‑route SEO + Open Graph
- **Accessible by default** — skip link, focus‑visible rings, focus‑trapped modals & menu, ARIA, AA contrast, semantic landmarks

## 📸 Screenshots

| Menu | Gallery |
| :--: | :--: |
| ![Menu](screenshots/menu.png) | ![Gallery](screenshots/gallery.png) |

| About | Mobile |
| :--: | :--: |
| ![About](screenshots/about.png) | <img src="screenshots/mobile-home.png" width="240" /> &nbsp; <img src="screenshots/mobile-menu.png" width="240" /> |

## 🚀 Getting started

```bash
# install dependencies
npm install

# start the dev server  → http://localhost:5173
npm run dev

# production build       → dist/
npm run build

# preview the build locally
npm run preview
```

> Requires Node 18+ (built and tested on Node 24).

## 🛠️ Tech stack

| | |
| --- | --- |
| **Framework** | React 18 + React Router 6 |
| **Build** | Vite 5 (manual vendor chunks, route code‑splitting) |
| **Styling** | Tailwind CSS 3 with a custom token system |
| **Motion** | Framer Motion 11 |
| **Icons** | lucide‑react |
| **Fonts** | Fraunces + Nunito, self‑hosted via `@fontsource‑variable` |

## ✏️ Editing content

All copy, prices and contact details live in **one place** — [`src/data/`](src/data):

- **`site.js`** — brand, navigation, contact, hours, values, stats. Real details (Al Karama Dubai · 054 244 5588 · [@kunjikkascafe](https://www.instagram.com/kunjikkascafe/)) are baked in. The only placeholders are marked **`EDIT‑ME`**: the café's email, exact street address and opening hours.
- **`menu.js`** — every dish, grouped by category, with **Dhs (AED)** prices transcribed from the menu board (shown zoomable on the Menu page). Beverage/snack prices are indicative — confirm and edit freely.
- **`gallery.js`** — every photo & video with captions and filter categories.

Media lives in [`public/media/`](public/media) (`brand/`, `food/`, `posters/`, `menu/`, `videos/`).

## 🗂️ Project structure

```
src/
  data/         # site.js, menu.js, gallery.js   ← edit content here
  lib/          # shared Framer Motion variants
  components/
    layout/     # Navbar · Footer · Layout · Page (SEO + transition) · ScrollToTop
    ui/         # Button · SectionHeading · ArchFrame · Divider · DiamondMark
                # Reveal · Grain · Marquee · Lightbox · ZoomableImage · MediaCard · DishCard · PageHero
    home/       # Home page sections
  pages/        # Home · Menu · Gallery · About · Contact · NotFound
```

## 📦 Deploy

The site is a static build — deploy the `dist/` output (or connect the repo) to any static host:

- **Vercel / Netlify / Cloudflare Pages** — framework preset **Vite**, build command `npm run build`, output directory `dist`.

## 🙏 Credits

Designed & built for **Kunjikkas Cafe** — *The Taste of Malabar*, Al Karama, Dubai.
Photography, videos and menu © Kunjikkas Cafe.

<div align="center">

*Made with ♥ for the taste of Malabar.*

</div>
