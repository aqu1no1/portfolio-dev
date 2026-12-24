# Design reference

The approved design is the set of numbered full-page screenshots in `screens/` (1440px wide):

| File | Page |
| --- | --- |
| `screens/01-home-en.png` | Home in English |
| `screens/02-home-pt.png` | Home in Portuguese |
| `screens/03-meu-setup.png` | `/setup` (shown in Portuguese) |
| `screens/04-404.png` | 404 page |

Responsive versions and states, captured from the running site (mobile 390px, tablet 768px):

| Files in `screens/` | Shows |
| --- | --- |
| `home-mobile-*`, `home-tablet-*` | Home in EN and PT |
| `menu-mobile-pt` | Navigation menu open |
| `setup-desktop-en`, `setup-tablet-pt`, `setup-mobile-pt` | `/setup` |
| `404-desktop-pt`, `404-tablet-pt`, `404-mobile-pt` | 404 page |
| `beecrowd-*` | Problem solving with the beecrowd tab selected |
| `foto-ampliada-*` | Event photo in the lightbox |
| `modal-tcc-*` | Final project modal |
| `form-erro-*`, `form-enviando-*`, `form-enviado-*` | Contact form: errors, sending and sent |

Read them as the spec for layout, spacing, colors and copy. Copy and placeholders are in `docs/content.md`.

Interactions to reproduce:

| Interaction | Where |
| --- | --- |
| EN \| PT toggle swaps all strings | Navbar, setup header |
| Hover/focus lifts one of the three isometric layers | From the database to the screen |
| Click a stop (or use ← →) to change the card; the line draws in | The road so far |
| LeetCode \| beecrowd tabs | Problem solving |
| Lightbox with prev/next and counter | Unect events |
| TCC modal with gallery | Mechatronics → "Open preview" |
| Infinite marquee, pauses on hover/focus | Recommendations |
| Topic chips + validated form | Contact |
| Reduced motion = no animation | Everywhere |

## Design tokens

| Token | Value |
| --- | --- |
| Background | `#000000` with a fixed starfield (`ui/Starfield.tsx`) |
| Terminal | `#050505` |
| Surface (cards) | `#0a0a0a` |
| Surface 2 (photo placeholders) | `#111111` |
| Border | `#1a1a1a` (strong: `#262626`) |
| Text | `#fafafa` (headings), `#e5e5e5`, `#b4b4b4` (body), `#8a8a8a` (muted), `#5c5c5c` (faint) |
| Accent | `#58A6FF` (soft: `#dbeafe`) |
| Success / live | `#4ade80`; GitHub greens `#0e4429` `#006d32` `#26a641` `#39d353` |
| Fonts | **Geist** (text, headings) + **Fira Code** (labels, code, tags, the "Projects"/"Technologies" headings) |
| Radius | cards 16–20px, buttons 12px or pill, tags 5px |

Headings are bold with tight letter-spacing (about -0.035em). Monospace is used for small labels,
dates, tags and the `Aquino DEV` logo (with a blinking cursor).
