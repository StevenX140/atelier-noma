# Atelier Noma

A concept website for a fictional architecture and interior design studio. It is a fully static React site: eight illustrated projects, a filterable portfolio, studio and services pages, and an inquiry form.

> Atelier Noma does not exist. The projects, people and testimonials are invented, and the photographs show real places designed by others. See [ASSETS.md](ASSETS.md).

## Screenshots

![Home page: a concrete hall behind the headline "Spaces shaped by intention."](docs/home.jpg)

| Projects, with the floor plan revealed on hover | Project page |
| --- | --- |
| ![Projects page](docs/projects.jpg) | ![Casa Solis project page](docs/project.jpg) |

| Home on mobile | Mobile menu |
| --- | --- |
| <img src="docs/mobile-home.jpg" alt="Home page on a phone" width="300"> | <img src="docs/mobile-menu.jpg" alt="Mobile menu" width="300"> |

## Features

- Editorial layouts on a 12-column grid, designed separately for phones, tablets and wide screens
- Eight projects with their own floor plan, material palette, gallery and previous/next links
- Category filter that updates instantly and is stored in the URL, so a filtered view can be shared
- Inquiry form with validation, an error summary, and an honest success state
- One consistent motion language that respects `prefers-reduced-motion`
- Real HTML file per route, each with its own title, description and social tags
- Responsive AVIF images with WebP fallback, self-hosted fonts
- Keyboard support, visible focus, skip link, native modal menu

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS 4, Motion for React, React Router, Lucide icons.

## Getting started

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm install
npm run dev
```

Open the address that Vite prints, usually `http://localhost:5173`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with live reload |
| `npm run build` | Type-checks, then builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Runs TypeScript only |
| `npm run images` | Rebuilds the optimised photographs (only after changing them) |

## Configuration

Both settings are optional. Copy `.env.example` to `.env.local` to change them on your machine.

| Variable | Purpose | Default |
| --- | --- | --- |
| `VITE_BASE_PATH` | Folder the site is served from | `/` |
| `VITE_SITE_URL` | Public origin, for canonical links, social tags and the sitemap | `https://ateliernoma.example` |

To try a GitHub Pages build locally, in PowerShell:

```powershell
$env:VITE_BASE_PATH = '/atelier-noma/'; npm run build; npm run preview
```

Then close that terminal, or run `Remove-Item Env:VITE_BASE_PATH`, so the setting does not affect later builds.

## Deploy to GitHub Pages

1. Create an empty repository on GitHub, for example `atelier-noma`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**. Do this before the first push, or the first run will fail.
3. Push the project:

   ```bash
   git init -b main
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR-NAME/atelier-noma.git
   git push -u origin main
   ```

4. Follow the run in the **Actions** tab. The address appears when it finishes, usually `https://YOUR-NAME.github.io/atelier-noma/`.

Every push to `main` publishes again. The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) reads the repository name and address from GitHub, so the site keeps working if you rename the repository or add a custom domain.

## Deploy to Vercel

1. Import the repository at [vercel.com/new](https://vercel.com/new). Vercel recognises Vite, so keep the suggested settings.
2. Add an environment variable `VITE_SITE_URL` with your final address, for example `https://atelier-noma.vercel.app`.
3. Deploy. Leave `VITE_BASE_PATH` unset, because Vercel serves the site from the root.

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md): how the code is organised, and why. Start here to learn from it.
- [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md): colours, type, spacing, components and motion.
- [ASSETS.md](ASSETS.md): photo credits and licences.

## Known limitations

- **The form does not send anything.** It opens a prepared draft in the visitor's email app. People without one can copy the message. A real studio would connect a form service.
- **Placeholders.** The email address uses the reserved `.example` domain, and the social links open each network's home page. Both are in `src/data/site.ts`.
- **JavaScript is required.** Each page's metadata is in its HTML, but the content is rendered in the browser. Search engines that do not run JavaScript see only the metadata.
- **`robots.txt` on a project site.** Crawlers read it only from the root of a domain, so under `/repository-name/` it has no effect. Submit `sitemap.xml` in Google Search Console instead.
- **English only**, and light theme only by design.
