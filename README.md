<div align="center">

<img src="public/media/brand/logo.jpg" alt="Kunjikkas Cafe logo" width="150" />

# Kunjikkas Cafe — *The Taste of Malabar*

A modern, premium, fully responsive website for **Kunjikkas Cafe**, an authentic Malabar café in **Al Karama, Dubai**. Slow‑cooked biryani, fresh‑pressed juices, traditional breakfast and the karak chai you grew up with.

![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white)
![Accessibility](https://img.shields.io/badge/A11y-WCAG_AA-1B6B5B)

</div>

---

<div align="center">

![Kunjikkas Cafe — home](screenshots/home.png)

</div>

## ✨ Overview

Built with the **Next.js App Router** — every page is statically pre‑rendered for fast loads and great SEO, with rich client‑side interactivity on top. The visual identity is drawn straight from the café's logo: **deep pine‑teal on warm ivory**, with a **Malabar‑gold** accent, editorial **Fraunces** display type paired with the friendly rounded **Nunito**, and recurring **arch + diamond** motifs over a soft film grain. Warm, premium and unmistakably Malabar — not a generic template.

## 🍽️ Features

- **Five routes + a branded 404** — Home, Menu, Gallery, About, Contact
- **Floating, scroll‑aware navbar** that melts into a glassy cream pill on scroll, with a full‑screen animated mobile menu
- **Accessible lightbox gallery** — filterable masonry of every photo & video, keyboard + swipe navigation, thumbnail strip, inline video playback
- **Zoomable menu** — the café's *real* menu board, with wheel / pinch / drag‑to‑pan zoom
- **A real, structured menu** — Malabar dishes grouped by category with prices in **Dhs (AED)**, transcribed from the in‑store board
- **Smooth, tasteful motion** — page‑enter transitions, staggered scroll reveals, a specialties marquee and an ambient reel — all respecting `prefers‑reduced‑motion`
- **Built for production** — static pre‑rendering (SSG), per‑route SEO via the **Metadata API** + Open Graph, automatic code‑splitting, self‑hosted fonts, lazy media with explicit dimensions (no layout shift)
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

# start the dev server  → http://localhost:3000
npm run dev

# production build (static pre-render)
npm run build

# serve the production build
npm run start
```

> Requires Node 18.18+ (built and tested on Node 24).

## 🛠️ Tech stack

| | |
| --- | --- |
| **Framework** | Next.js 14 (App Router, React Server Components) |
| **Language** | TypeScript 6 (strict mode) |
| **UI** | React 18 |
| **Styling** | Tailwind CSS 3 with a custom token system |
| **Motion** | Framer Motion 11 |
| **Icons** | lucide‑react |
| **Fonts** | Fraunces + Nunito, self‑hosted via `@fontsource‑variable` |

## ✏️ Editing content

All copy, prices and contact details live in **one place** — [`src/data/`](src/data):

- **`site.ts`** — brand, navigation, contact, hours, values, stats. Real details (Al Karama Dubai · 054 244 5588 · [@kunjikkascafe](https://www.instagram.com/kunjikkascafe/)) are baked in. The only placeholders are marked **`EDIT‑ME`**: the café's email, exact street address and opening hours.
- **`menu.ts`** — every dish, grouped by category, with **Dhs (AED)** prices transcribed from the menu board (shown zoomable on the Menu page). Beverage/snack prices are indicative — confirm and edit freely.
- **`gallery.ts`** — every photo & video with captions and filter categories.

Media lives in [`public/media/`](public/media) (`brand/`, `food/`, `posters/`, `menu/`, `videos/`).

## 🗂️ Project structure

```
src/
  app/          # App Router — layout.tsx, route segments (page.tsx) with
                # per-route metadata, not-found.tsx, loading.tsx, globals.css
  views/        # the page UIs (client components) composed by each route
  data/         # site.ts, menu.ts, gallery.ts   ← edit content here (typed)
  lib/          # shared Framer Motion variants
  components/
    layout/     # Navbar · Footer · Page (page-enter transition)
    ui/         # Button · SectionHeading · ArchFrame · Divider · DiamondMark · Reveal
                # Grain · Marquee · Lightbox · ZoomableImage · MediaCard · DishCard · PageHero · PageLoader
```

## 📦 Deploy

Zero‑config on **[Vercel](https://vercel.com)** — import the repo and it just works (framework auto‑detected as Next.js). Also deployable to Netlify, Cloudflare Pages, or any Node host via `npm run build` + `npm run start`.

## 🙏 Credits

Designed & built for **Kunjikkas Cafe** — *The Taste of Malabar*, Al Karama, Dubai.
Photography, videos and menu © Kunjikkas Cafe.

<div align="center">

*Made with ♥ for the taste of Malabar.*

</div>
