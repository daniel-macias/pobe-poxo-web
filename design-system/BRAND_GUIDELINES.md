# Brand guidelines

Three sites share one vocabulary (display type, outlined lettering, concentric circles,
editorial labels, poster compositions, restrained motion) and differ in everything that
makes a brand: palette, marks, typography choices, artwork, content, motion intensity and
tone.

They should look like the work of **the same designer**, not three instances of one
template. Before reusing a composition from another site, ask whether this brand would
make it. Often the answer is a different composition built from the same parts.

## What is shared, what is not

| Shared (the system) | Brand-specific (never shared) |
| --- | --- |
| Token *names* and roles | Token *values*: every colour |
| Circles, titles, labels, posters, reveals, grain | Logos and wordmarks |
| The 12-column asymmetric grid, the 900px stacking point | Brand fonts, where a brand has them |
| Accessibility and reduced-motion behaviour | Artwork and photography |
| The principles in README.md | Content and voice |
| | How much motion, grain and circle there is |

Pink is **Macicola's**. It must not appear on the other two sites as a default or a
leftover.

## Footers: a signature, not a declaration

All three sites follow one convention. The global footer signs the page; it doesn't claim
ownership.

- **Keep:** the brand's name or logo as it already appears, plus an optional short
  descriptor in the site's own voice. A year is optional: use it only if it works
  visually.
- **Leave out:** the copyright symbol (©), "All rights reserved", "Todos los derechos
  reservados" and any other ownership or intellectual-property statement, in every
  language.
- **Don't swap in a copyleft notice.** A copyleft mark is not a footer replacement. Where
  a site already has a Copyfarleft page (Macicola's /copyfarleft), keep that page and its
  existing footer link, and say nothing more in the footer.
- **Always preserve** legally required third-party notices, attributions and existing
  project licences, wherever they already live.
- Apply it to every page and every supported language at once. The footer is shared, so
  there should be one footer, not per-page variants.

## Macicola: macicola.com

**Character:** playful, artistic, expressive, experimental. A tiny personal game studio.

- **Palette:** the existing pink family (`#F472B6`, `#e4aac7`, `#a83170`), with ink
  `#262626` on warm paper `#F8F6F2`. Pink is a shape colour; text uses `#a83170`.
- **Marks:** the hand-drawn Macicola can logo (`/logo_macicola.png`). Never redrawn,
  recoloured or distorted; it often sits on the core of a ring target. The navigation
  shows "MACICOLA" in the display face, one weight, no dot.
- **Type:** Bricolage Grotesque condensed (`wdth 75`, `opsz 96`, 800) for display, Archivo
  Black for outlines, Inter for text, Merriweather for statements and older pages.
- **Circles:** generous. Big filled bands with a logo core on heroes, rings around major
  games, roundels in the index. Rationed elsewhere: the featured game has none.
- **Motion:** full (`--g-motion-intensity: 1`). Rings open on load, titles rise letter by
  letter, outlines fill in, art tilts on hover, arcs drift on scroll. Nothing spins
  continuously.
- **Grain:** `.05`.
- **Moods it already uses:** loud (hero), nocturnal and game-led (Filibustero re-themes its
  showcase with the game's own palette), sober (/copyfarleft: ink and paper, hairline
  rings, serif, a single pink initial and rule, no animation).

## Macias Reynaud: maciasreynaud.com

**Character:** restrained, editorial, personal and professional. A person's work and
thinking, not a studio's catalogue.

- **Palette:** take it from the site's **existing** colours. Expect ink and paper to
  dominate, with one accent used sparingly, closer to the /copyfarleft mood than to
  the Macicola hero. No pink.
- **Marks:** the site has **no logo, and it doesn't need one.** Don't invent a logo,
  monogram, emblem or wordmark device. The name set in the display face, at the right
  scale and position, is the identity. Composition and typography do the work.
- **Type:** carry over the site's existing faces where they exist. A serif for long-form
  writing suits this brand. Display type can be expressive at section openings but should
  rarely use `jitter`.
- **Circles:** few and fine. Hairline `rings` (weights around `0.3`–`1`), mostly ink, at
  reduced `--g-ring-opacity`, cropped into a corner or page edge. Perhaps one bolder
  composition on the home page. No filled targets behind every portrait or project.
- **Motion:** gentle (`--g-motion-intensity` around `.5`). Reveals and the occasional
  outline fill; little or no scroll drift.
- **Grain:** off or very faint (`0`–`.03`).
- **Labels:** real metadata only: role, year, client, medium. No "No. 01".

## Pobe Poxo: pobepoxo.com

**Character:** institutional, independent and technically oriented, while keeping an
artistic personality. Software and business, the publisher behind Filibustero.

- **Palette:** take it from the site's **existing** colours and from the animated logo.
  It can be more structured and higher-contrast than Macicola. No pink.
- **Marks:** Pobe Poxo **already has an animated logo**: an introductory sequence, then a
  final state that alternates between its last two frames. **Preserve that behaviour
  exactly.**
  - Don't flatten it to a static image, rebuild it in another technique, retime it,
    replace it with a wordmark or add a new one.
  - Read how it is implemented in that repository before touching anything near it, and
    make no assumptions about its format (sprite, GIF, video, CSS, canvas, SVG, JS).
  - Don't wrap it in a component that changes its timing or restarts it. Don't hide its
    intro behind a reveal animation.
  - Place the new compositions *around* it. It may sit on a quiet ring core, but only if
    that doesn't alter or crop it.
  - If it lacks reduced-motion handling, report that to the owner rather than changing
    its behaviour.
- **Type:** keep existing brand faces. The display face can be firmer and less condensed
  than Macicola's. Outlines suit technical headings well (versions, product names).
- **Circles:** structured. Even ring spacing and precise hairlines, sometimes paired with
  one heavy band, like a dial, a lens or a diagram, rather than a record target. Partial
  arcs can feel like gauges.
- **Motion:** moderate (around `.6`–`.8`). Crisp reveals, little hover play; let the logo
  be the main animated element.
- **Grain:** low or off.
- **Labels:** technical metadata (platform, version, status, licence) used precisely.

## A quick test for any page on any of the three sites

1. Would this page still be recognisable with the logo covered? (Composition and type are
   doing their job.)
2. Could this page be swapped onto one of the other two sites unchanged? If yes, it is
   too generic.
3. Remove every label, number and circle that carries no meaning. Does anything get
   worse? If not, leave them out.
4. Is the body text plain and comfortable to read at 375px?
5. With reduced motion turned on, is everything there and still composed?
