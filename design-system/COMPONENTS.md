# Components

Everything in `react/` is plain React 18+/19 with no other dependency. Mark files
`"use client"` where they already are (Next.js App Router). Each component maps onto
classes in `styles/graphic.css`, so a non-React site can use the same markup (see
`examples/plain-html.html`).

```ts
import {
  ConcentricCircles, ExpressiveTitle, OutlineHeading, EditorialLabel,
  PosterSection, PrintGrain, Reveal, MotionProvider,
  useReveal, useInViewOnce, useScrollDrift, CopyleftMark,
} from "@design-system/react"; // or wherever the folder is copied to
```

## Setup: `MotionProvider` and `PrintGrain`

Wrap the app once. `MotionProvider` adds `html.g-motion` after hydration. Hidden
"before reveal" states only apply under that class, so **content is visible without
JavaScript**. `PrintGrain` is a fixed, static, non-interactive noise overlay.

```tsx
<MotionProvider>
  {children}
  <PrintGrain />            {/* strength from --g-grain-opacity; or opacity={0.03} */}
</MotionProvider>
```

| `PrintGrain` prop | Default | |
| --- | --- | --- |
| `opacity` | `--g-grain-opacity` | Overrides the token |
| `frequency` | `0.85` | Noise grain size; lower is coarser |

Grain should be barely perceptible: it gives flat colour a printed feel. If anyone
notices it, it's too strong.

## `ConcentricCircles`

The signature element. An absolutely positioned SVG of concentric bands or rings, centred
at (`x`, `y`) inside its positioned parent, often larger than the parent and cropped by
the section.

| Prop | Default | |
| --- | --- | --- |
| `variant` | `"bands"` | `"bands"`: stacked filled discs (record-sleeve target). `"rings"`: stroked circles. |
| `palette` | `[accent, paper]` | Colours cycled from the outermost ring inwards. Use tokens: `"var(--g-accent)"`. |
| `steps` | `[8]` | Spacing between rings, cycled. Units: outer radius = 100. **Vary it**: irregular spacing reads as designed. |
| `weights` | `[1.5]` | Stroke widths for `rings`, cycled. Alternate heavy and hairline. |
| `arcs` | `[1]` | Sweep per ring, 0–1. One or two partial arcs give the scroll drift something to show. |
| `count` | `12` | Maximum number of rings |
| `core` / `coreColor` | `0` / paper | A centre disc (a record label), radius in the same units. A logo sits on it. |
| `size` | `"100%"` | Diameter, any CSS length. Use `clamp()` so it stays oversized on every screen. |
| `x`, `y` | `"50%"` | Centre. Off-centre (`58%`, `92%`) makes the composition asymmetric. |
| `drift` | `0` | Degrees rotated across the element's pass through the viewport. 12–18 is plenty; 0 disables. |
| `reveal` | `false` | Rings open outward when scrolled into view |
| `className` | | Add `g-circles--intro` to open the rings on page load (above the fold) |
| `children` | | Centred content, e.g. a logo on the core |

CSS overrides (useful in media queries): `--g-size`, `--g-x`, `--g-y` (needs
`!important` because the component sets them inline), `--g-ring-opacity`,
`--g-delay`.

### Recipes from Macicola

**Hero target, logo on the label** (homepage). Irregular bands, one partial arc, cropped
by the viewport, slow drift:

```tsx
<ConcentricCircles
  className="g-circles--intro"
  size="clamp(540px, 92vw, 1080px)"
  palette={[A, PAPER, SOFT, PAPER, A, PAPER, STRONG, PAPER, SOFT, PAPER]}
  steps={[10, 2.5, 7, 2, 11, 3, 2.2, 3.5, 5, 3]}
  arcs={[1, 1, 1, 1, 1, 1, 0.62, 1, 1, 1]}
  core={37} x="58%" drift={14}
>
  <img src="/logo.png" alt="Macicola" />
</ConcentricCircles>
```
(`A = "var(--g-accent)"`, `SOFT = "var(--g-accent-2)"`, `STRONG = "var(--g-accent-strong)"`,
`PAPER = "var(--g-paper)"`.)

**Night rings for a dark, re-themed section** (Filibustero). Alternate thick and hairline
strokes, two partial arcs:

```tsx
<ConcentricCircles variant="rings" size="150%" drift={16} reveal
  palette={[A, SOFT, INK, SOFT]} weights={[5, 1, 0.5, 3]} steps={[9, 7, 6, 8]}
  arcs={[1, 0.7, 1, 0.45]} count={12} x="46%" y="52%" />
```

**Hairline rings for a sober page** (/copyfarleft). Ink with a single accent ring, confined
to the header corner, at reduced opacity:

```tsx
<ConcentricCircles className="quiet-rings" variant="rings" size="clamp(420px, 52vw, 720px)"
  x="92%" y="34%" count={9} steps={[7, 5, 9, 4]} weights={[0.35]}
  palette={[INK, INK, A, INK, INK, INK, INK, INK, INK]} />
/* .quiet-rings { --g-ring-opacity: .55 } */
```

**Small roundels in an index** (experiments list). The same element at thumbnail size,
behind each item's art: `size="100%"` with two-colour `steps={[12, 6]}`.

### Rules for circles

- Give each composition its own rhythm (`steps`, `weights`, `arcs`); don't reuse one
  config everywhere.
- Let them be cropped by the section (`overflow: clip` on the page or section).
- Circles sit **behind** or **beside** content, never under body text. Type or artwork may
  overlap them deliberately, as with the hero logo and the game posters.
- Some sections get none. Not every image needs a target behind it.

## `ExpressiveTitle`

An oversized display heading built from **lines**, each with its own tone, scale and
offset. Screen readers get one plain sentence; the decorated letters are hidden from them.

| Prop | Default | |
| --- | --- | --- |
| `lines` | | `TitleLine[]` (below) |
| `as` | `"h2"` | Heading level: keep the document outline correct |
| `animate` | `"view"` | `"load"`: entrance on page load (above the fold). `"view"`: on scroll into view. `false`: static. |
| `amount` / `seed` | `5` / `7` | Maximum letter rotation (deg) and deterministic seed for `jitter` lines |
| `swapOnHover` | `false` | On hover, outlined lines fill in and solid lines take the accent |
| `label` | lines joined | Screen-reader text when the lines split a word, e.g. `"Copyfarleft"` |
| `className` | | Set `--g-title-size` here, from the display scale |

`TitleLine`: `text`, `tone` (`"solid"`, `"outline"`, `"accent"` or `"morph"`, which is
outlined and fills to solid on entrance), `jitter` (rotated letters and an irregular
baseline), `shift` (horizontal offset, e.g. `"1.1em"`), `scale` (relative size), `tracking`
and `upper`.

```tsx
// Homepage hero
<ExpressiveTitle as="h1" animate="load" className="hero-title" lines={[
  { text: "Games",   tone: "solid",   jitter: true, upper: true },
  { text: "by Maci", tone: "outline", scale: 0.42, shift: "1.1em" },
  { text: "Reynaud", tone: "accent",  scale: 0.62, upper: true, tracking: "0.02em" },
]} />
/* .hero-title { --g-title-size: var(--g-display-xl) } */
```

Use `jitter` on **one** line per title at most, and only on short words. Never use it on
body text, navigation, or anything the reader needs to parse quickly.

## `OutlineHeading`

A single oversized outlined word or phrase: a shortcut over `ExpressiveTitle`.

| Prop | Default | |
| --- | --- | --- |
| `text` | | |
| `fill` | `"view"` | `"view"`: fills to solid on entrance. `"hover"`: fills on hover. `"none"`: stays outlined. |
| `upper`, `as`, `id`, `className` | `true`, `"h2"` | |

## `EditorialLabel`

A small, uppercase, widely tracked annotation for **real metadata**: genre, status,
platform, a corner caption.

| Prop | Default | |
| --- | --- | --- |
| `tone` | `"ink"` | `"ink"`, `"accent"` (uses `--g-accent-strong`) or `"muted"` |
| `rule` | `false` | A short accent rule before the text, for a kicker above a heading |
| `as` | `"p"` | Use `"span"` inside running layouts |

There is intentionally no numbering prop. "No. 01" was removed from Macicola.

## `PosterSection`

A full-bleed section that composes like a poster: a decorative backdrop layer, content in
the measure, and up to four corner annotations.

| Prop | |
| --- | --- |
| `backdrop` | Circles or arcs positioned against the full-bleed section (`aria-hidden` automatically) |
| `corners` | `{ tl, tr, bl, br }`: pinned to the corners at 900px and up, stacked on mobile |
| `as`, `id`, `className`, `style`, `aria-*` | |

```tsx
<PosterSection className="hero" aria-label="Introduction" corners={{
  tl: <EditorialLabel>Tiny personal game studio</EditorialLabel>,
  tr: <EditorialLabel>/ˈma.si ˈko.la/</EditorialLabel>,
  br: <a href="#featured" className="g-label">Featured game ↓</a>,
}}>
  …
</PosterSection>
```

Corner labels must carry real information (a descriptor, a pronunciation, a jump link),
not ornament.

## `Reveal` and `.g-rise`: geometric reveals

A one-time entrance. Any `.g-rise` element inside a `Reveal` (or any element given
`useReveal` props) fades and travels into place when the host scrolls into view.

```tsx
<Reveal as="article" className="spread">
  <div className="spread__art g-rise" style={{ "--g-rise-delay": ".15s" }}>…</div>
  <div className="spread__text g-rise" style={{ "--g-rise-delay": ".25s" }}>…</div>
</Reveal>
```

Per element: `--g-rise-delay` and `--g-rise-distance` (negative drops into place). Keep
delays short (up to .3s) and sequence art before text. Circles have their own `reveal`
prop, where the rings open outward.

## Hooks

- `useReveal(ref, enabled = true, amount = .25)` returns `data-reveal` / `data-inview`
  props to spread on any element.
- `useInViewOnce(ref, amount, enabled)` returns `true` once the element is seen (never
  resets).
- `useScrollDrift(host, target, degrees)` writes `--g-drift` while the host is on screen,
  and does nothing under reduced motion.

## `CopyleftMark`

The copyleft symbol (a reversed ©) in SVG, so it renders with any font. Monochrome
(`currentColor`), sized in `em`. Pass `title` when it carries meaning; it is decorative
otherwise.

## Utility classes (`graphic.css`)

| Class | |
| --- | --- |
| `.g-wrap` | Content column: `--g-max` wide, centred, `--g-gutter` padding |
| `.g-grid` | `--g-cols`-column grid with `--g-col-gap` |
| `.g-display` | The display face, weight and axes. Size with a `--g-display-*` token. |
| `.g-outline` | Outlined lettering (`--g-stroke`, nearest `--g-ink`) |
| `.g-ring-host` | Its circles swell on hover by `--g-ring-hover-scale` |
| `.g-rise` | Reveal item (see above) |
| `.g-label` (+ `--accent`, `--muted`, `--rule`) | The label style without the component |
| `.g-sr` | Visually hidden, read by screen readers |

## Macicola compositions (built from the system, not part of it)

These live in Macicola's `src/components/`. They show how the pieces combine; another
site should build its own equivalents rather than copy them.

- **GameSpread**: art on a 7-column ring composition with an outlined catalogue numeral,
  and title, tagline and links in 5 columns, alternating sides. It uses `.g-grid`,
  `.g-ring-host`, `.g-rise` and `.g-outline`.
- **ProjectShowcase**: a full-bleed poster for a major release. It can re-theme itself
  with the game's own palette (inline tokens) and has artwork, a logo or
  `ExpressiveTitle`, description, CTA and screenshots.
- **FeaturedGame**: one capsule image, title, one-sentence summary, CTA and a link to the
  catalogue. **No circles**: the artwork carries it.
- **ExperimentIndex**: an exhibition-style index with small roundels, display-type
  titles, metadata labels and links. No cards.
