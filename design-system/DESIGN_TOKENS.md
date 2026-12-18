# Design tokens

All tokens are CSS custom properties with the `--g-` prefix, defined in
`styles/tokens.css` with **brand-neutral defaults**. A brand overrides them in its own theme
file, loaded after `tokens.css` (see `themes/macicola.css` and `themes/_template.css`).

Names describe a **role**, never a hue: `--g-accent`, not `--pink`. Pink is Macicola's
value for `--g-accent`; it isn't part of the system.

```
tokens.css  →  themes/<brand>.css  →  graphic.css  →  the site's own CSS
(defaults)     (brand values)          (shared classes)   (page layouts)
```

## Colour

| Token | Role | Neutral default | Macicola |
| --- | --- | --- | --- |
| `--g-paper` | Page background | `#f5f2ec` | `#F8F6F2` |
| `--g-paper-2` | Alternate surface: art plates, quiet bands, ring cores | `#e9e4db` | `#EEEAE4` |
| `--g-ink` | Foreground: display type, outlines, strong rules | `#1d1c1a` | `#262626` |
| `--g-ink-strong` | Serif headings, text on an accent fill | `#111` | `#171717` |
| `--g-text` | Body copy | `#4d4a45` | `#525252` |
| `--g-muted` | Captions, secondary labels, footer | `#6b6862` | `#737373` |
| `--g-line` | Hairlines between rows and sections | `rgba(0,0,0,.1)` | same |
| `--g-accent` | **Primary accent**: ring bands, rules, CTA fill. Never body text. | `#3b5b8c` | `#F472B6` |
| `--g-accent-2` | **Secondary accent**: alternate bands, hover tints | `#a9b8cf` | `#e4aac7` |
| `--g-accent-strong` | The accent at text contrast (AA on paper) | `#2a4470` | `#a83170` |
| `--g-accent-hover` | Link hover | `var(--g-accent-strong)` | `#9b376a` |
| `--g-on-accent` | Text on an accent fill | `var(--g-ink-strong)` | `#171717` |
| `--g-focus` | Focus ring | `var(--g-accent-strong)` | `#a83170` |
| `--g-action` / `--g-on-action` | Primary call-to-action fill and its text | `var(--g-accent)` / `var(--g-on-accent)` | inherits pink |

A palette needs **one accent that works as a large flat shape** (`--g-accent`), a softer
companion (`--g-accent-2`) and a **darker variant that passes contrast as text**
(`--g-accent-strong`). Check `--g-accent-strong` and `--g-text` against `--g-paper`, AA at
minimum.

## Typography

| Token | Role | Default | Macicola |
| --- | --- | --- | --- |
| `--g-font-text` | Body, navigation, UI | `system-ui` | Inter |
| `--g-font-serif` | Long-form reading, statements, legacy headings | Georgia | Merriweather |
| `--g-display` | Heavy display face | Arial Black | Bricolage Grotesque (variable) |
| `--g-display-outline` | Face for **outlined** lettering | Arial Black | Archivo Black |
| `--g-display-weight` | Display weight | `800` | `800` |
| `--g-display-axes` | `font-variation-settings` for the display face | `normal` | `"wdth" 75, "opsz" 96` |
| `--g-outline-weight` | Outline face weight | `400` | `400` |
| `--g-display-leading` | Line height of stacked poster lines | `.84` | `.84` |
| `--g-display-tracking` | Display letter spacing | `-.012em` | same |
| `--g-outline-tracking` | Outline letter spacing | `-.02em` | same |

**Why two display faces:** a variable font's glyphs are drawn from overlapping contours.
Under `-webkit-text-stroke` those overlaps show as stray lines inside letters, so outlined
type uses a static face with clean contours (Archivo Black on Macicola). Test any candidate
outlined at large size before choosing it.

**Choosing faces:** prefer a display family with lowercase (Bowlby One SC was rejected for
Macicola because it has none, which kills the solid/outline contrast of "GAMES / by Maci")
and with `latin-ext` coverage for Spanish (á é í ó ú ñ ü ¿ ¡).

### Outline thickness

| Token | Use | Value |
| --- | --- | --- |
| `--g-stroke` | Outlined display lines | `max(1.5px, .022em)` |
| `--g-stroke-fine` | An outlined word set inside solid type | `max(1.25px, .016em)` |
| `--g-outline-color` | *Optional.* Unset by default, so outlines use the nearest `--g-ink`. | — |

Stroke widths scale with the type (`em`) but never drop below a hairline (`max(…px)`).

### Display scale (fluid, by role)

| Token | Role | Value |
| --- | --- | --- |
| `--g-display-xxl` | One-word page poster (/games "GAMES") | `clamp(5rem, 22vw, 17rem)` |
| `--g-display-xl` | Homepage hero | `clamp(4.5rem, 13.5vw, 12rem)` |
| `--g-display-l` | Section heading | `clamp(3.25rem, 11vw, 8.5rem)` |
| `--g-display-m` | Showcase title | `clamp(3.4rem, 8.5vw, 6.8rem)` |
| `--g-display-s` | Featured item title | `clamp(3.2rem, 6.6vw, 5.4rem)` |
| `--g-display-xs` | Spread title | `clamp(2.6rem, 5vw, 4rem)` |
| `--g-display-xxs` | Index row title | `clamp(1.9rem, 3.4vw, 2.6rem)` |
| `--g-title-size` | Size an `ExpressiveTitle` reads; set it per title from the scale | `clamp(3rem, 10vw, 9rem)` |

Body sizes are not tokenised: body text is a plain 16–18px with generous leading. Keep it
boring.

### Editorial labels

| Token | Value |
| --- | --- |
| `--g-label-size` | `11px` |
| `--g-label-weight` | `600` |
| `--g-label-tracking` | `.2em` |
| `--g-label-rule-width` | `28px` (the short accent rule before a `rule` label) |

## Layout and spacing

| Token | Role | Value |
| --- | --- | --- |
| `--g-max` | Content measure | `1024px` |
| `--g-gutter` | Page side padding | `24px` |
| `--g-cols` | Columns in `.g-grid` | `12` |
| `--g-col-gap` | Column gap | `24px` |
| `--g-meta-inset` | Corner labels' inset from a poster's edge | `32px` |

Compositions use the 12-column grid asymmetrically: art 7 columns / text 5, or text
starting at column 4 for a reading column (/copyfarleft). Section padding is set per
composition, not tokenised: rhythm should vary between sections.

## Borders

| Token | Value |
| --- | --- |
| `--g-rule` | `1px solid var(--g-line)` |
| `--g-rule-strong` | `2px solid var(--g-ink)` (top of an index) |
| `--g-rule-accent` | `2px solid var(--g-accent)` |
| `--g-radius-pill` | `99px`: the only radius, for buttons and toggles. No rounded cards. |

## Concentric circles

Ring **thickness and spacing** are component props in SVG units (outer radius = 100), so
each composition can have its own rhythm (see COMPONENTS.md). The tokens cover what is
shared:

| Token | Role | Value |
| --- | --- | --- |
| `--g-ring-opacity` | Opacity of a whole composition. Lower for quiet pages (/copyfarleft: `.55`, `.4` on mobile). | `1` |
| `--g-ring-hover-scale` | How far rings swell when their `.g-ring-host` is hovered | `1.04` (spreads `1.045`, index rows `1.08`) |
| `--g-ring-stagger` | Delay between rings opening on reveal | `40ms` |

Ring colours come from the palette tokens: pass `var(--g-accent)`, `var(--g-paper)` and
so on to `palette`.

## Motion

| Token | Role | Value |
| --- | --- | --- |
| `--g-ease` | The house curve: fast out, long settle | `cubic-bezier(.2,.75,.15,1)` |
| `--g-dur-quick` | Buttons, colour | `.25s` |
| `--g-dur-hover` | Type colour swaps | `.45s` |
| `--g-dur-move` | Artwork tilt and scale | `.6s` |
| `--g-dur-fade` | Reveal opacity | `.9s` |
| `--g-dur-rise` | Reveal travel | `1s` |
| `--g-dur-title` | Expressive title entrance | `.95s` |
| `--g-dur-rings` | Rings opening on load | `1.5s` |
| `--g-motion-intensity` | `0`–`1`: scales reveal travel and scroll drift. Use `.5` for a calmer brand. | `1` |
| `--g-rise-distance` | Default reveal travel (negative = drops into place) | `32px` |
| `--g-rise-delay` | Per-element reveal delay (set locally) | `0s` |

## Texture

| Token | Role | Value |
| --- | --- | --- |
| `--g-grain-opacity` | Strength of `PrintGrain`. `0` to switch it off. | `.05` |

## Responsive behaviour

CSS variables can't be used in media queries, so the system has **one fixed breakpoint**:
compositions stack below **900px** (`@media (max-width: 899px)`). Corner labels pin to the
poster corners at 900px and up, and stack above and below the content beneath it. Display
sizes are fluid (`clamp` with `vw`), so they scale continuously. Below 900px:

- Asymmetric grids collapse to one column, with the art first.
- Circle compositions get a smaller, re-anchored `--g-size`, `--g-x` and `--g-y` (they
  can be overridden from CSS).
- Titles get their own mobile `--g-title-size` where the desktop clamp would be too wide.

Always check 375px for horizontal overflow (`document.documentElement.scrollWidth ===
innerWidth`).

## Re-theming a section or page

A section can take on its own identity by overriding tokens locally, inline or with a
class:

```tsx
// Filibustero's dark showcase: the game's own palette takes over.
<article style={{ "--g-ink": "#f8f4fb", "--g-paper": "#040709", "--g-accent": "#7e4fa3", … }}>
```

```css
/* /copyfarleft: a sober variation, ink on paper. */
.cfl { --g-ink: #1c1b19; --g-muted: #5a5853; }
.cfl__rings { --g-ring-opacity: .55; }
```

**A caveat:** a token defined in terms of another (`--g-rule`, `--g-accent-hover`,
`--g-on-accent`, `--g-focus`, `--g-action`) is resolved **at `:root`**, where it's
declared. A section that re-themes `--g-ink` or `--g-accent` doesn't automatically change
these. That's deliberate for `--g-action`: Filibustero's purple section keeps Macicola's
pink "Wishlist" button. If a re-themed section needs one of the others to follow, declare
it again inside that section.
