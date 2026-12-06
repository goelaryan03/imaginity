# Imaginity — 3D Atelier & Custom 3D Printing Web App

A React + Vite storefront, interactive `.STL` / `.BLEND` model previewer, 3-color theme studio, and local Admin Dashboard for **Imaginity** — a custom 3D printing atelier delivering PAN India.

---

## Features

- **Scroll-Driven CoreXY Printer Hero:** Interactive SVG/CSS CoreXY chamber with scroll-linked gantry sweep, nozzle extrusion clipping, filament spool rotation, and live print progress readout (`prefers-reduced-motion` aware).
- **Featured Strip & Full Catalog:** Category filtering (`All`, `Wall Art`, `Miniatures`, `Desk Accessories`, `Custom`), search by product name or code (`IMG-001`), multi-angle image carousel, one-click code copy, and pre-filled Instagram DM ordering.
- **Client-Side 3D Model Uploader (`.STL` & `.BLEND`):**
  - Parses binary and ASCII `.STL` files in the browser, computes bounding-box dimensions (mm) and triangle count, and renders a rotatable, zoomable 3D solid/wireframe preview on HTML5 Canvas.
  - Inspects `.BLEND` file headers for Blender version metadata and copies material/notes specs for Instagram DM quoting.
- **3-Color Theme Studio:** Live CSS variable theming (`--c-primary`, `--c-surface`, `--c-accent`) with automatic contrast calculation, 3 customizable preset slots (*Royal Blueprint*, *Bambu Ceramic*, *Obsidian Forge*), and `localStorage` persistence.
- **Admin Dashboard:** Create, edit, delete, and feature/unfeature catalog items, with browser-side Canvas WebP compression (max `1000px`, targeting `< 200KB`) and optional unsigned Cloudinary image upload.
- **SEO & AI Discovery:** Structured JSON-LD schema in `index.html` alongside `public/robots.txt`, `public/sitemap.xml`, and `public/llms.txt`.

---

## Tech Stack

- **Framework:** React 18, Vite 5
- **Styling:** Tailwind CSS 3 + CSS Custom Properties (`src/index.css`)
- **Persistence:** Browser `localStorage` (products & themes) and `sessionStorage` (admin session)
- **Media:** HTML5 Canvas WebP compression + optional Cloudinary unsigned upload API

---

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. Without any `.env` file, the storefront loads with 6 sample 3D-printed products stored in `localStorage`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server on port `5173` |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

### Admin Access

- Open the Admin Login modal via the user icon in the navbar, the `©` symbol in the footer, or by visiting `/admin` / `#admin`.
- **Default Demo Password:** `imaginity2026` (override via `VITE_DEMO_ADMIN_PASSWORD` in `.env`).

---

## Environment Variables

Copy `.env.example` to `.env` to customize settings:

```env
VITE_INSTAGRAM_HANDLE=imaginity.3d
VITE_DEMO_ADMIN_PASSWORD=imaginity2026

# Optional Cloudinary unsigned image upload
VITE_CLOUDINARY_CLOUD_NAME=
VITE_CLOUDINARY_UPLOAD_PRESET=
```

> **Note:** `.env.example` and `src/config.js` also define `VITE_FIREBASE_*` placeholders, while the current service layer (`src/services/productService.js` and `src/services/authService.js`) runs via browser `localStorage` and `sessionStorage`.

---

## Project Structure

```text
imaginity/
├── public/
│   ├── images/                     # Pre-optimized WebP product assets
│   ├── llms.txt                    # AI crawler catalog summary
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── AdminDashboard.jsx      # Product CRUD + Canvas WebP compression
│   │   ├── AdminLoginModal.jsx     # Password gate for Admin Dashboard
│   │   ├── CustomDesignBanner.jsx  # Bespoke commission callout
│   │   ├── FeaturedSection.jsx     # Horizontal featured product strip
│   │   ├── Footer.jsx              # Theme Studio & footer © admin trigger
│   │   ├── HeroSection.jsx         # Scroll-driven CoreXY 3D printer chamber
│   │   ├── ImaginityLogo.jsx       # Custom SVG brand mark
│   │   ├── ModelUploadModal.jsx    # Client-side STL 3D viewer & BLEND inspector
│   │   ├── Navbar.jsx              # Top navigation, Instagram DM & Admin trigger
│   │   ├── ProductCard.jsx         # Multi-angle card with copy code & DM order
│   │   ├── ProductCatalog.jsx      # Searchable & filterable full catalog
│   │   ├── ProductDetailModal.jsx  # Product modal with dimensions & material
│   │   ├── StudioFaq.jsx           # Studio FAQ accordion
│   │   ├── ThemeStudioModal.jsx    # Live 3-color theme customizer
│   │   └── ToastContainer.jsx      # Toast notifications
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── ProductContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── ToastContext.jsx
│   ├── services/
│   │   ├── authService.js          # Demo sessionStorage authentication
│   │   ├── cloudinary.js           # Canvas WebP compression & unsigned upload
│   │   └── productService.js       # localStorage product CRUD
│   ├── utils/
│   │   └── clipboard.js
│   ├── App.jsx
│   ├── config.js
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Deployment

### Render (Static Site or Blueprint)
This repo includes a [`render.yaml`](./render.yaml) Blueprint configured for Render's free Static Site tier with an SPA rewrite rule (`/* → /index.html`) so `/admin` routes work on refresh.

1. Sign in at [dashboard.render.com](https://dashboard.render.com/).
2. **Blueprint deploy:** Click **New + → Blueprint**, connect `goelaryan03/imaginity`, and click **Apply**.
3. **Or manual Static Site:** Click **New + → Static Site**, select `goelaryan03/imaginity` (`main` branch), set:
   - **Build Command:** `npm ci && npm run build`
   - **Publish Directory:** `dist`
   - **Redirects/Rewrites:** Source `/*` → Destination `/index.html` → Action `Rewrite`
4. *(Optional)* Add `VITE_*` variables from `.env.example` under **Environment**.

### Vercel
1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Framework Preset: **Vite** (`npm run build`, output directory `dist`).
3. Add any `VITE_*` environment variables under **Project Settings → Environment Variables**.

### Netlify
1. Import the repository at [app.netlify.com](https://app.netlify.com/).
2. Build command: `npm run build` | Publish directory: `dist`.
3. Add a `public/_redirects` file with `/* /index.html 200` if you want direct `/admin` URL refreshes to resolve to the SPA.
