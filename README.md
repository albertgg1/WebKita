# WebKita — Hybrid Learning & Portfolio Platform

WebKita is a static **Multi-Page Application (MPA)** designed for learning **Web Programming 1** fundamentals while showcasing technical articles and front-end interface projects. Built without backend servers, databases, or paid external CDNs, all learning modules, interactive search tools, and UI components run directly in the browser and work offline.

![WebKita Homepage Preview](assets/img/screenshots/webkita-homepage.png)

---

## Problem and Purpose

Beginners learning front-end web development often switch between scattered slide decks, disconnected code snippets, and static PDFs without seeing how semantic HTML5, modern CSS architecture, and vanilla JavaScript fit together in a cohesive product.

**WebKita** addresses this by uniting three elements in a single lightweight static website:
1. **Structured Curriculum:** 8 progressive chapters covering 44 subchapters with formatted code blocks and live rendered output examples.
2. **Supporting Technical Articles:** 7 editorial-style articles explaining core web concepts and common beginner mistakes.
3. **Project & Team Showcase:** A filterable portfolio gallery and transparent documentation of the student engineering team behind the platform.

---

## Key Features

Every feature below is implemented in vanilla HTML5, CSS3, and ES6+ JavaScript:

- **8 Chapters & 44 Subchapters (`materi/`):** Structured Web Programming 1 curriculum with sticky chapter navigation, mobile offcanvas sidebar, and active section scroll-spy (`IntersectionObserver`).
- **Instant Client-Side Curriculum Search (`assets/js/materi.js` & `materi-index.js`):** Keyword search across all 44 subchapters with relevance scoring and `<mark>` match highlighting—no backend required.
- **Code Window Highlighting & Copy (`assets/js/main.js`):** Lightweight client-side syntax highlighting for HTML/CSS/JS examples paired with one-click clipboard copy buttons.
- **Dark Luxury & Light Theme Switcher (`assets/js/theme-init.js` & `theme.js`):** Instant theme switching using Bootstrap `data-bs-theme` attributes and custom CSS tokens (`#080908` Obsidian Black and `#C6FF36` Electric Neon Lime in dark mode), preventing flash-of-unstyled-theme on load.
- **Article Search & Category Filtering (`blog.html` & `assets/js/blog.js`):** Filter 7 educational articles dynamically by topic chip (`HTML`, `CSS`, `JavaScript`, `Dasar Web`, `Tips Belajar`) or live keyword input.
- **Filterable Portfolio Gallery (`portofolio.html` & `assets/js/portofolio.js`):** Category filter (`Web`, `Aplikasi`, `Desain`) with a Bootstrap detail modal populated via `data-*` attributes.
- **Client-Side Form Validation Demo (`registrasi.html` & `assets/js/registrasi.js`):** Demonstrates real-time accessible validation (`aria-invalid`, field-level feedback, blur/input states). Strictly a front-end demonstration—form inputs are neither transmitted to a server nor persisted in browser storage.
- **Configurable Presentation Video (`tentang.html`, `assets/js/config.js`, `video.js`):** Automatically embeds a privacy-enhanced YouTube player (`youtube-nocookie.com`) when a valid 11-character `youtubeVideoId` is configured, falling back gracefully to a placeholder otherwise.
- **Reduced-Motion & Accessibility Support:** Skip-to-content links, semantic landmarks, ARIA labels, and `prefers-reduced-motion` checks for scroll progress, parallax, and counter animations.

---

## Technology Stack

| Layer | Technology | Details |
|---|---|---|
| **Markup** | HTML5 | Semantic multi-page architecture (21 HTML documents) |
| **Styling** | CSS3 + Bootstrap 5.3.3 | Custom design system in `assets/css/webkita.css` + self-hosted `bootstrap.min.css` |
| **Interactivity** | Vanilla JavaScript (ES6+) | 10 modular scripts in `assets/js/`; `bootstrap.bundle.min.js` for navbar collapse, offcanvas, and modal |
| **Typography** | Self-Hosted `.woff2` Fonts | *Instrument Serif*, *Playfair Display*, *Plus Jakarta Sans*, and *JetBrains Mono* (`assets/fonts/`) |

---

## Project Structure

```text
WebKita/
├── index.html                  # Homepage (Hero, 3-panel curriculum dashboard, stats, highlights)
├── tentang.html                # Platform overview, academic background, team profiles, video embed
├── portofolio.html             # Filterable project showcase with detail modal
├── blog.html                   # Educational articles index with search and category chips
├── registrasi.html             # Client-side form validation demonstration page
├── materi/
│   ├── index.html              # Curriculum overview and instant subchapter search
│   └── bab-1.html ... bab-8.html  # 8 chapters (44 subchapters with code examples & live demos)
├── blog/
│   ├── dasar-dasar-pengembangan-website.html
│   ├── dom-dan-event-javascript.html
│   ├── flexbox-vs-grid.html
│   ├── html-semantik-dan-aksesibilitas.html
│   ├── kesalahan-umum-belajar-pemrograman-web.html
│   ├── mengenal-struktur-website.html
│   └── perbedaan-html-css-javascript.html
├── assets/
│   ├── css/
│   │   └── webkita.css         # Custom Dark Luxury & Light Mode design system
│   ├── fonts/                  # Self-hosted .woff2 fonts + fonts.css
│   ├── img/
│   │   ├── logo-webkita.png / .svg
│   │   ├── sampul.jpg
│   │   ├── proyek/             # 6 learning showcase thumbnails
│   │   ├── screenshots/        # Verified local application screenshot
│   │   └── tim/                # Developer profile photos
│   ├── js/
│   │   ├── config.js           # YouTube presentation video ID configuration
│   │   ├── theme-init.js       # Early theme initialization (prevents flash on load)
│   │   ├── theme.js            # Dark / Light mode toggle controller
│   │   ├── main.js             # Navbar state, scroll progress, reveal, code copy, counters
│   │   ├── materi-index.js     # Client-side search index for all 44 subchapters
│   │   ├── materi.js           # Search renderer, relevance scorer, sidebar scroll-spy
│   │   ├── blog.js             # Article keyword search and category filter
│   │   ├── portofolio.js       # Portfolio category filter and modal binder
│   │   ├── registrasi.js       # Browser-only demonstration form validation
│   │   └── video.js            # YouTube privacy-enhanced iframe loader
│   ├── media/                  # Local HTML5 <video> demo assets used in Chapter 2
│   └── vendor/                 # Self-hosted Bootstrap 5.3.3 CSS & JS bundle
└── README.md
```

---

## Installation

Because WebKita is a zero-build static website with all vendor assets self-hosted, no `npm install` or build step is required.

```bash
git clone https://github.com/albertgg1/WebKita.git
cd WebKita
```

---

## How to Run Locally

For accurate relative-path routing and media playback across subpages, run any local static HTTP server from the repository root:

### Option 1 — Python (Recommended)
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Option 2 — Node.js (`serve`)
```bash
npx serve .
```

### Option 3 — VS Code Live Server
Open the `WebKita` folder in Visual Studio Code, right-click `index.html`, and select **Open with Live Server**.

*(Opening `index.html` directly from your file manager also works for basic browsing.)*

---

## Configuration & Content Customization

- **Presentation Video (`assets/js/config.js`):** Update `youtubeVideoId` with an 11-character YouTube video ID (currently configured) or set it to `""` to show the fallback placeholder on `tentang.html`.
- **Learning Modules (`materi/bab-1.html` – `bab-8.html`):** Edit `<section class="subbab" id="sub-N-M">` blocks directly, and keep `assets/js/materi-index.js` synchronized if subchapter titles or summaries change.
- **Articles (`blog/` & `blog.html`):** Duplicate an existing HTML file in `blog/` and add a matching `.artikel-item` card in `blog.html` with `data-kategori` and `data-cari` attributes.

---

## Deployment Guide

> **Current Deployment Status:** Verified running locally. This repository has **not yet been deployed** to a public hosting URL.

Because the repository root already contains `index.html`, WebKita can be deployed without a build command on any static host:

### Option A — GitHub Pages
1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.

### Option B — Cloudflare Pages
1. Open the Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
2. Select `albertgg1/WebKita`.
3. Use these build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
4. Click **Save and Deploy**.

---

## Current Development Status

- **Status:** Completed academic capstone version (*UAS Pemrograman Web 1*).
- All 21 HTML pages, search/filter scripts, theme switcher, and local assets have been verified locally with zero broken asset links or console errors.

---

## Team & Contributors

Developed collaboratively by **Group 10 (Class 05TPLP024 — Informatics Engineering)** as an evolution of the midterm (*UTS*) WebKita project, incorporating edited curriculum materials from the P19 *e-Tutorial Web Programming* coursework:

- **Aizhia Azwan** — Director & Curriculum Coordination
- **Albert Cristian Dani** ([@albertgg1](https://github.com/albertgg1)) — Lead Developer & Front-End Architecture
- **Defandra Falerio Putra** — UI/UX Designer & Visual System
