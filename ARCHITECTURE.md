# How this project works

A guided tour for reading the code. Follow it with the files open.

## The folders

```text
index.html               The single HTML template
vite.config.ts           Build settings: base path, plugins
scripts/
  static-routes.ts       Writes one HTML file per page after the build
  build-images.mjs       Downloads and optimises photographs
  images.json            Which photographs to use
public/                  Files copied to the site unchanged (images, favicon)
src/
  main.tsx               Starts React
  App.tsx                Routes, page transitions, motion settings
  data/                  All content: projects, services, site details
  pages/                 One component per page
  components/
    layout/              Page frame, footer, transition
    navigation/          Header, mobile menu, wordmark
    sections/            Large blocks that make up pages
    ui/                  Small reusable pieces
  hooks/                 Reusable behaviour (scroll, form, metadata)
  lib/                   Plain functions without React
  styles/index.css       Design tokens and base styles
```

**The rule:** dependencies point downwards. Pages use sections, sections use UI pieces, and all of them read from `data`. A UI piece never imports a page.

## Follow one page from start to finish

Open `/projects/casa-solis/` and this happens:

1. The host returns `dist/projects/casa-solis/index.html`. It already contains the right title, description and a hint to preload the main photograph.
2. `main.tsx` starts React. `App.tsx` matches the address to `ProjectPage`, whose code is loaded only now (`lazy`).
3. `ProjectPage` reads `casa-solis` from the address with `useParams` and looks it up in `data/projects.ts`.
4. The page passes that data to sections. No text about Casa Solis exists inside a component.

So **adding a project means adding an object** to `projects.ts`, a plan to `plans.ts` and photographs to `images.json`. The gallery, filter counts, project page, sitemap and metadata follow.

## Ideas worth studying

### Content is typed data
`data/types.ts` describes what a project must contain. Forget the alt text or misspell an image name and TypeScript stops the build. `ImageName` is generated from the real files, which is why it can catch typing errors.

### State lives in the right place
- **The filter is in the URL** (`ProjectsPage.tsx`). It survives a reload and can be shared, and needs no `useState`.
- **Form errors are calculated, not stored** (`useInquiryForm.ts`). They come from the current values on every render, so they can never be out of date.
- **Validation is a plain function** (`lib/inquiry.ts`). It knows nothing about React, so it is easy to read, test and reuse.

### Effects are rare
`useEffect` is for reaching outside React: the document title, the scroll position, opening a dialog. If a value can be calculated during rendering, it is.

### One component owns each hard problem
- `Picture` decides image formats and sizes. It always sets width and height, so the page never jumps while loading.
- `RevealImage` is the only place that knows how the sliding panel works. The panel takes its colour from the CSS variable `--plane`, set by the section around it.
- `ActionLink` exports `actionClass`, so links and buttons share one look.

### The browser does the work where it can
The mobile menu is a native `<dialog>` opened with `showModal()`. The browser traps focus, handles Escape and disables the page behind. Radio buttons are real radio buttons with styled labels.

## Why GitHub Pages needs extra care

GitHub Pages can only return files that exist, which causes two classic problems for React sites.

**1. Reloading a deep link gives a 404.** The address `/studio/` exists only inside JavaScript. `static-routes.ts` solves this by writing a real `studio/index.html` for each route listed in `data/routes.ts`. A `HashRouter` would also work, but gives addresses like `/#/studio` and one shared title for every page.

**2. Files are missing under `/repository-name/`.** Three settings share one base path:

| What | Where |
| --- | --- |
| Scripts, styles and fonts | `base` in `vite.config.ts` |
| Links between pages | `basename` in `main.tsx` |
| Images in `public/` | `asset()` in `lib/assets.ts` |

Never write `/images/photo.avif` directly in a component. It would work on your machine and break on GitHub Pages.

## How page transitions work

`AnimatePresence` in `App.tsx` keeps the old page on screen until its exit animation ends. A panel covers the old page, React swaps the pages, and the panel slides away.

Client-side navigation loses things a browser normally does for you. `usePageScroll` puts them back: new pages start at the top, Back returns to your previous position, and focus moves to the new content so that screen reader and keyboard users know the page changed.

## Good exercises

1. Add a ninth project. Notice how little you need to touch.
2. Change `--color-lichen` in `styles/index.css` and see where the accent appears.
3. Set `ease.wall` in `lib/motion.ts` to `[0, 0, 1, 1]` (linear) and feel why easing matters.
4. Connect the form to a real service. Only `submit` in `useInquiryForm.ts` and the text in `InquiryReady.tsx` need to change.
