# Atelier Noma design system

The tokens below live in [`src/styles/index.css`](src/styles/index.css) (colour, type, spacing) and [`src/lib/motion.ts`](src/lib/motion.ts) (timing). Change them there and the whole site follows.

## 1. Philosophy

**The page is built like a building: flat planes, placed with care, that slide to reveal what is behind them.**

Three ideas follow from that.

1. **The wall.** Headings sit on plain plaster-coloured planes that cut into photographs, the way a wall cuts into a view. The home hero, project heroes and hover states all use it.
2. **The sliding panel.** Photographs are uncovered by a panel moving sideways, like a Japanese sliding screen. Page transitions and the mobile menu use the same movement. It is the one signature motion.
3. **The drawing beside the photograph.** Every project has its own floor plan, drawn as SVG for this site. It appears on hover and on the project page. A photograph shows how a room feels; a plan shows how it was thought through.

Everything else stays quiet: no shadows, no rounded corners, no gradients, no decorative labels.

## 2. How the direction was chosen

The UI UX Pro Max skill was run with `--design-system --variance 8 --motion 4 --density 2` for an editorial architecture studio. Its output was used as advice.

| Recommendation | Decision | Reason |
| --- | --- | --- |
| Portfolio-grid pattern, filter by category, project card and footer CTAs | Kept | Fits the brief |
| Spacious density, asymmetrical layout | Kept | Fits the brief |
| Neutral base with one restrained accent | Kept | Lets photography lead |
| Focusable error summary, modal focus handling, focus not obscured by the header | Kept | WCAG 2.2 AA |
| "Brutalism" style, instant transitions | Rejected | Conflicts with the refined, premium brief. Sharp corners were kept |
| White, black and gold palette | Rejected | The brief asks for ivory, stone and sand |
| Cinzel with Josefin Sans | Rejected | Reads as generic luxury real estate |
| `back.out` overshoot on lists | Rejected | Bounce contradicts the Premium motion archetype |

## 3. Colour

| Token | Hex | Use | Contrast on plaster |
| --- | --- | --- | --- |
| `plaster` | `#EFEBE3` | Page background | |
| `paper` | `#F8F6F1` | Raised planes, form fields | |
| `sand` | `#DDD5C7` | Alternate sections, transition panel | |
| `rule` | `#C9C1B3` | Decorative separators only | |
| `stone` | `#857B6C` | Field borders, icons | 3.5:1 (non-text) |
| `umber` | `#5F574C` | Secondary text | 6.0:1 |
| `charcoal` | `#24211D` | Text, footer | 13.5:1 |
| `lichen` | `#50533A` | Accent: links on hover, focus ring, selection | 6.7:1 |
| `rust` | `#8A2F1D` | Errors only | 7.1:1 |

The accent is a grey-green taken from lichen on old stone. Terracotta was the obvious choice for this palette, and avoided for that reason.

## 4. Typography

| Role | Face | Notes |
| --- | --- | --- |
| Display, headings, quotes | **Hedvig Letters Serif** (variable optical size) | A Scandinavian serif with cut, chiselled joints. It gains contrast as it grows |
| Text, navigation, forms | **Instrument Sans** (variable weight) | Clean and slightly narrow, comfortable at small sizes |

Both are open source (SIL OFL) and self-hosted.

| Token | Size | Use |
| --- | --- | --- |
| `text-display` | 44 to 136px | Home headline, page titles |
| `text-title` | 36 to 80px | Section headings |
| `text-heading` | 26 to 40px | Project names, sub-headings |
| `text-lead` | 19 to 24px | Introductions |
| `text-base` | 17px | Body |
| `text-small` | 15px | Metadata, captions, navigation |

Rules: sentence case everywhere; body lines stay below about 65 characters; headings use `text-wrap: balance`; no text is smaller than 14px. The brand name is set in capitals only in the wordmark.

## 5. Spacing and grid

- 12 columns, 24px gutters (16px on mobile).
- Page margin `--gutter`: 20px on mobile, growing to 72px.
- Section rhythm `--section`: 88px on mobile, growing to 176px.
- Compositions start and end on different columns on purpose. Text aligns left.
- Corner radius is 0. Depth comes from overlap.

| Range | Behaviour |
| --- | --- |
| below 768px | One column. Images alternate between full-bleed and inset so the rhythm survives |
| 768 to 1023px | Two-column compositions, mobile menu |
| 1024px and up | Full 12-column layouts, inline navigation, hover plans |
| 1920px | Content stops at 1760px; hero images still reach the edge |

## 6. Components

| Component | File | Purpose |
| --- | --- | --- |
| `Picture` | `components/ui/Picture.tsx` | Responsive AVIF with WebP fallback, fixed dimensions, colour placeholder |
| `RevealImage` | `components/ui/RevealImage.tsx` | A `Picture` uncovered by the sliding panel |
| `RevealText` | `components/ui/RevealText.tsx` | Headline lines rising from behind a mask |
| `Reveal` | `components/ui/Reveal.tsx` | Small entrance for blocks of content |
| `ActionLink`, `actionClass` | `components/ui/ActionLink.tsx` | Primary (filled) and text actions |
| `PlanDrawing` | `components/ui/PlanDrawing.tsx` | Floor plan, optionally drawn on scroll |
| `ProjectCard` | `components/sections/ProjectCard.tsx` | Photograph, name, metadata, hover plan |
| `HeroPlane` | `components/sections/HeroPlane.tsx` | Photograph with a heading plane cut into it |
| `PageIntro` | `components/sections/PageIntro.tsx` | Title and introduction for inner pages |

Interactive targets are at least 44px high. Focus is a 2px ring with a 3px offset, always visible.

## 7. Motion

Defined with the LottieFiles Motion Design skill. **Archetype: Premium** (slow, controlled, 0% overshoot). Emotional target: calm and elegance.

| Constant | Value | Use |
| --- | --- | --- |
| `ease.wall` | `(0.65, 0, 0.15, 1)` | Signature curve for sliding panels |
| `ease.settle` | `(0.2, 0.7, 0.1, 1)` | Entrances: decelerate |
| `ease.leave` | `(0.4, 0, 1, 1)` | Exits: accelerate |
| `quick` | 200ms | Hover, press, colour |
| `standard` | 500ms | Text and block entrances, page panel in |
| `slow` | 900ms | Image reveals and the hero |

Rules:

1. Only `transform` and `opacity` move. (The plan drawing animates stroke length, once.)
2. Exits are shorter than entrances: 350ms out, 500ms in.
3. Total stagger stays below 500ms.
4. Entrances play once. Nothing loops.
5. Hover never hides information that touch users need.
6. With `prefers-reduced-motion`, panels, movement and smooth scrolling are removed. Only short fades remain.

**One departure from the skill:** it asks for a continuous ambient layer in every animation. The brief asks for no unnecessary continuous motion, so the brief wins.

**Lottie is not used.** The skill's principles were applied, but no available animation would have added anything the plans and panels do not. The library would have cost page weight for decoration.
