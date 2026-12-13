# macOS Interactive Developer Portfolio

An open-source, macOS-inspired interactive desktop portfolio built by **Rishav Singh** with React, TypeScript, Vite, Tailwind CSS, Motion, GSAP, and Zustand.

Rather than a conventional scrolling website, this project turns a personal portfolio into an interactive desktop workspace — complete with draggable project thumbnails, macOS selection highlighting, a floating magnifying dock, multi-window management, an interactive terminal, and responsive layouts across desktop, tablet, and mobile.

[![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)

![Interactive macOS Developer Portfolio Preview](public/images/readme-file.webp)

---

## Use This Template

This project is open source and designed to be **forked, customized, modified, and deployed** as your own personal portfolio.

- **Fork the repository** to create your own copy on GitHub.
- **Swap the wallpaper, thumbnails, bio, projects, and links** from a single central configuration file (`src/data/desktopData.ts`).
- **Extend or remix freely** — add new desktop windows, terminal commands, dock apps, or custom themes under the MIT License.

---

## Features

- **Interactive Desktop Canvas**: Full-bleed preloaded WebP wallpaper, organically scattered project icons with uppercase labels, single-click macOS Finder selection highlighting, multi-select marquee rectangle, custom right-click context menu, and drag-and-drop positioning persisted in `localStorage`.
- **Floating macOS Dock**: Translucent glass dock with proximity-based cursor magnification, tooltips, launch bounce animations, active indicators, and minimized-window restoration — automatically adapting into a compact left-side vertical dock on mobile viewports.
- **Multi-Window System**: Simultaneous draggable and resizable macOS-style windows with z-index focus stacking, traffic-light close/minimize/maximize controls, spring transitions, lazy-loaded content chunks, and URL hash deep-linking (e.g. `#/meropharma`, `#/notes`, `#/terminal`).
- **Built-In Applications**:
  - **Project Inspector ("Get Info")** — screenshots, descriptions, tech stack, and live/repository links.
  - **Notes (About & Résumé)** — tabbed split-pane document view for bio, experience, achievements, certificates, and interests.
  - **Interactive Terminal** — functional zsh-style prompt with `help`, `whoami`, `about`, `projects`, `skills`, `experience`, `contact`, `ls`, `open <id>`, `clear`, arrow-key command history, and Tab autocomplete.
  - **Finder, Gallery, Contact, Bin of Ideas & System Alert** windows.
- **Keyboard Shortcuts & Accessibility**: Supports `⌘/Ctrl + K` (Terminal), `Esc` / `⌘/Ctrl + W` (close active window), `⌘/Ctrl + A` (select all icons), `Enter` (open selected), `Alt + R` (reset icon positions), semantic landmarks, and `prefers-reduced-motion`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + TypeScript |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| State Management | Zustand |
| Motion & Choreography | Motion (`motion/react`) + GSAP |
| Icons | Custom SVG Dock Icons + Lucide React |
| Image Optimization | Sharp (WebP) |

---

## Installation

### Prerequisites

- **Node.js** `>= 18` (Node 20+ recommended)
- **npm** `>= 9`

### Local Setup

```bash
# 1. Fork or clone the repository
git clone https://github.com/rishavo01/Portfolio-Dec-2026.git
cd Portfolio-Dec-2026

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the local Vite development server on port `5173` |
| `npm run build` | Type-checks with `tsc -b` and produces an optimized production bundle in `dist/` |
| `npm run preview` | Serves the production build locally on port `4173` |

---

## Customization

All personal details, project cards, dock items, notes tabs, and gallery entries live in a single typed file so you can make this template yours in minutes.

### 1. Update Your Profile, Projects & Links

Edit [`src/data/desktopData.ts`](src/data/desktopData.ts):

- **`PROFILE`** — Your name, role, location, tagline, email, wallpaper path, and social URLs (`github`, `linkedin`, `instagram`, `x`, `mail`).
- **`DESKTOP_ITEMS`** — Project titles, desktop labels, thumbnails, aspect shapes (`square`, `landscape`, `portrait`), responsive `(x, y)` coordinates, descriptions, tech stacks, links, and preview galleries.
- **`NOTES_DATA`** — Bio, résumé experience timeline, skills, achievements, certificates, and interests.
- **`GALLERY_ITEMS` & `BIN_ITEMS`** — Curated visual feed items.
- **`DOCK_ITEMS`** — Dock application order, groups, and external links.

### 2. Replace the Wallpaper & Thumbnails

- Replace `public/images/bg-portfolio.webp` with your own widescreen WebP wallpaper (keep the preload tag in `index.html` aligned if you rename the file).
- Replace or add project cover thumbnails and preview screenshots in `public/assets/`.

### 3. Update Site Metadata

Update `<title>`, meta descriptions, Open Graph tags, and favicon assets inside [`index.html`](index.html) and `public/` (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`, `apple-touch-icon.png`).

### Project Structure

```text
├── index.html
├── public/
│   ├── favicon.ico             # Multi-size favicon (16/32/48)
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── favicon-48x48.png
│   ├── apple-touch-icon.png    # 180×180 iOS / Safari touch icon
│   ├── assets/                 # Project cover thumbnails & previews (WebP)
│   └── images/
│       ├── bg-portfolio.webp   # Main desktop wallpaper
│       └── readme-file.webp    # README preview screenshot
└── src/
    ├── App.tsx                 # Desktop canvas, boot choreography & deep linking
    ├── index.css               # Base typography, dock glass & scrollbar styles
    ├── data/
    │   └── desktopData.ts      # Central profile, projects, notes & dock data
    ├── store/
    │   └── useDesktopStore.ts  # Zustand window manager, selection & icon persistence
    ├── hooks/
    │   ├── useViewportMode.ts
    │   ├── useKeyboardShortcuts.ts
    │   └── useReducedMotionPref.ts
    ├── types/
    │   └── desktop.ts
    └── components/
        ├── DesktopWallpaper.tsx
        ├── DesktopIcon.tsx
        ├── SelectionMarquee.tsx
        ├── DesktopContextMenu.tsx
        ├── Dock.tsx
        ├── DockIcons.tsx
        ├── MacWindow.tsx
        ├── WindowManager.tsx
        └── windows/            # Lazy-loaded window views (Project, Notes, Terminal, etc.)
```

---

## Deployment

Because the app builds into static files in `dist/`, it deploys cleanly to any modern static host.

### Vercel

1. Push your fork to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Keep the detected **Vite** preset (`Build Command: npm run build`, `Output Directory: dist`) and deploy.

### Netlify

1. Import your GitHub repository at [app.netlify.com](https://app.netlify.com).
2. Set **Build command** to `npm run build` and **Publish directory** to `dist`.

### Cloudflare Pages / GitHub Pages

Run `npm run build` and publish the generated `dist/` directory. If deploying under a subpath on GitHub Pages, set `base: '/your-repo-name/'` in [`vite.config.ts`](vite.config.ts).

---

## Contributing

Contributions, bug fixes, performance improvements, and creative enhancements are welcome:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feat/your-improvement`).
3. Commit your changes (`git commit -m "Add your improvement"`).
4. Push to your fork (`git push origin feat/your-improvement`).
5. Open a Pull Request describing what you changed and why.

---

## Author & Maintainer

**Rishav Singh** — Software Developer, Founder & Builder from Nepal

- GitHub: [@rishavo01](https://github.com/rishavo01)
- LinkedIn: [Rishav Singh](https://www.linkedin.com/in/rishav-singh-521538369/)
- X / Twitter: [@Rishav60999](https://x.com/Rishav60999)
- Instagram: [@rishav690999](https://instagram.com/rishav690999)
- Email: [contact@rishavsingh.com.np](mailto:contact@rishavsingh.com.np)

---

## Third-Party License Notices

This project builds on open-source packages whose respective licenses remain in effect:

- **React & React DOM** — MIT License (Meta Platforms, Inc. and affiliates)
- **Vite** — MIT License (Evan You and Vite contributors)
- **TypeScript** — Apache License 2.0 (Microsoft Corporation)
- **Tailwind CSS** — MIT License (Tailwind Labs, Inc.)
- **Motion** — MIT License (Framer B.V. / Motion contributors)
- **Zustand** — MIT License (Poimandres / Daishi Kato)
- **Lucide React** — ISC License (Lucide Contributors)
- **GSAP** — Standard GSAP License (GreenSock — review [GSAP licensing terms](https://gsap.com/licensing/) for commercial distribution requirements)
- **Sharp** *(devDependency)* — Apache License 2.0 (Lovell Fuller and contributors)

---

## License

This project's original source code is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for full details.

```text
MIT License

Copyright (c) 2026 Rishav Singh
```
