# Graphic design system

A portable visual language first built for **Macicola** (macicola.com) and meant to be
carried, by hand, into **maciasreynaud.com** and **pobepoxo.com**.

It is mid-century editorial graphic design translated to the web: heavy display type,
solid and outlined lettering, oversized cropped concentric circles, asymmetric poster
compositions, generous negative space, small tracked annotations, restrained motion and
an occasional trace of print grain.

It is **not** a retro theme, and it is not a template. Each site keeps its own palette,
logo, typography, content and tone. The three sites should look like the work of the same
designer, not three skins of one product.

This folder is self-contained. Nothing here imports from the rest of the Macicola
repository, and there is no package, monorepo or cross-repository dependency. To use it
elsewhere, copy the folder and adapt it.

## What's in here

| Path | What it is |
| --- | --- |
| `styles/tokens.css` | Brand-neutral design tokens (`--g-*`). Never edited per brand. |
| `styles/graphic.css` | The shared classes: circles, titles, labels, posters, grain, reveals, utilities. Uses tokens only. |
| `themes/macicola.css` | Macicola's token values: the theme the live site loads. |
| `themes/_template.css` | Every overridable token, annotated, to start a new brand theme. |
| `react/` | React components and hooks (no dependencies beyond React). |
| `examples/plain-html.html` | The language used without React or a build step. |
| `examples/react-page.tsx` | A small page composed from the React components. |
| [`DESIGN_TOKENS.md`](DESIGN_TOKENS.md) | Every token, its purpose and Macicola's value. |
| [`COMPONENTS.md`](COMPONENTS.md) | Components, props, recipes from the live site, accessibility. |
| [`BRAND_GUIDELINES.md`](BRAND_GUIDELINES.md) | How Macicola, Macias Reynaud and Pobe Poxo differ. |
| [`MIGRATION_PROMPT.md`](MIGRATION_PROMPT.md) | A standalone brief to hand to a coding agent in another repository. |

## How Macicola uses it

Macicola consumes this folder directly, so the reference can't drift from the real site:

```ts
// src/app/layout.tsx
import "@design-system/styles/tokens.css";   // 1. neutral defaults
import "@design-system/themes/macicola.css"; // 2. brand values
import "@design-system/styles/graphic.css";  // 3. shared classes
import "./globals.css";                      // 4. the site's own layouts
```

`@design-system/*` is a TypeScript path alias in `tsconfig.json`. Components are imported
from `@design-system/react`. Macicola-only compositions (game spreads, project showcases,
the featured game, the experiments index) live in `src/components/` and are built
*from* the system. They are examples, not part of it.

## Design principles

These come from the Macicola redesign, including what was tried and taken back out.

1. **Inspiration, not imitation.** The references (record sleeves, Saul Bass title
   sequences, mid-century posters) are a graphic method: big shapes, strong type,
   asymmetry, flat colour. Don't reproduce period props: no fake wear, no torn paper,
   no "vintage" filters, no retro clip art.
2. **Not every section needs circles.** Circles are the strongest element, so ration them.
   On Macicola they anchor the hero, the catalogue header and each major game. The
   homepage's featured game deliberately has none: its artwork carries it.
3. **Expressive and readable at once.** Display type is for a few words at poster size.
   Body text, descriptions and navigation stay plain, legible and at a comfortable
   measure. Irregular baselines and rotated letters belong to one line of one heading,
   not to a whole page.
4. **No decorative numbering, artificial metadata or unnecessary labels.** "No. 01",
   "Fig. 2", numbered feature lists and invented specs all read as pitch-deck filler.
   Use a label only for real information: a genre, a status, a platform. Counts are fine
   only when they report a true total.
5. **No generic SaaS cards or marketing filler.** Replace rounded card grids with
   editorial spreads, indexes and posters. Cut feature bullet lists that repeat the
   description.
6. **Don't repeat content across pages.** Each page has its own job. The Macicola
   homepage features one game and links to the catalogue; it doesn't duplicate it.
7. **No arbitrary branding devices.** A decorative dot, a mixed-weight wordmark or an
   invented logo makes a brand look like a consumer product. Use existing logos as they
   are; where there is no logo, typography is the identity.
8. **Let artwork and content breathe.** Use negative space on purpose. Let the work's
   own art (a game capsule, a photograph) do the talking, and frame it rather than
   decorate it.
9. **One vocabulary, many moods.** The same circles and type can be loud (the Macicola
   hero), nocturnal (Filibustero's dark showcase) or sober (/copyfarleft). Change the
   palette, ring weight, scale and motion, not the vocabulary.
10. **Match the tone to the subject.** A philosophical or political statement should not
    look like a bubblegum advertisement. /copyfarleft uses ink on paper, a serif text,
    hairline rings confined to the header and a single pink accent.
11. **Simplicity over decoration without purpose.** If an element doesn't compose, carry
    meaning or guide the eye, remove it.
12. **The footer is a signature.** The brand's name or logo, an optional short descriptor
    or year, and no ©, "All rights reserved" or other ownership statement. See
    [BRAND_GUIDELINES.md](BRAND_GUIDELINES.md#footers-a-signature-not-a-declaration).

## Accessibility and performance (non-negotiable)

- Decorative circles, grain and letter-split art are `aria-hidden`; titles always expose
  their plain text to screen readers.
- Body text never uses the bright accent. Use `--g-accent-strong`, which has to meet
  WCAG AA on `--g-paper`.
- All motion respects `prefers-reduced-motion`, and content is visible without
  JavaScript (hidden "before" states only apply once `MotionProvider` has run).
- No horizontal overflow: poster pages use `overflow: clip`, and circles are cropped by
  their section, not by the viewport's scrollbar.
- No animation library. The motion here costs a few small hooks and CSS. On Macicola,
  replacing framer-motion saved about 32 kB on every page.
