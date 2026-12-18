# Migration prompt

Copy this whole `design-system/` folder into the target repository (for example at
`design-system/` in its root), then give a coding agent the prompt below. Replace
`<SITE>` with **maciasreynaud.com** or **pobepoxo.com** before sending.

---

I want to apply a shared visual language to this website, **<SITE>**. A portable
reference for it is in `design-system/` in this repository. It was extracted from another
of my sites (Macicola), where it is in production. Read these first, in this order:
`design-system/README.md`, `BRAND_GUIDELINES.md`, `DESIGN_TOKENS.md`, `COMPONENTS.md`.
They explain the philosophy, the token system, the components, and how this brand
must differ from Macicola.

**This is an evolution of the existing site, not a redesign and not a re-skin of
Macicola.** The result must still be unmistakably <SITE>, with a stronger graphic identity,
and must look like the work of the same designer as Macicola, not like the same template.

### Before changing anything

1. Inspect this repository: framework, routing, styling approach (CSS, CSS modules,
   Tailwind, etc.), fonts and how they are loaded, existing components, assets,
   localization, animation code and responsive layouts. Report what you find briefly.
2. Extract the site's **existing** colour palette and typography from the current
   implementation. The brand theme must be built from these. Don't invent a new
   palette, and **don't use Macicola's pink** anywhere.
3. Identify the existing logo, wordmark or identity elements, and how they are implemented.
4. Tell me your plan (which pages and sections, which components, what will be removed or
   kept) and wait for my confirmation before making large structural changes.

### Brand rules for this site

- **If this is maciasreynaud.com:** the site has no logo. Don't create a logo, monogram,
  emblem or wordmark device. Typography and composition establish the identity. The tone
  is restrained, editorial, personal and professional: mostly ink and paper, a sparing
  accent, fine hairline circles, gentle motion (`--g-motion-intensity` about `.5`), little
  or no grain.
- **If this is pobepoxo.com:** the site has an **animated logo** with an introductory
  sequence, followed by a final state that alternates between its last two frames.
  **Preserve that animation's behaviour exactly.** Find out how it is implemented before
  touching anything near it, and make no assumptions about its format. Don't flatten it,
  retime it, rebuild it, restart it, crop it, hide it behind a reveal, or replace it with a
  wordmark. Build the new compositions around it. The tone is institutional, independent
  and technical, with an artistic personality: structured ring compositions (dial or lens
  rather than record), crisp moderate motion, low or no grain.

### How to integrate the system

- Load `design-system/styles/tokens.css`, then a new `design-system/themes/<brand>.css`
  (start from `themes/_template.css`, filled with the existing palette and fonts), then
  `design-system/styles/graphic.css`, then the site's own styles.
- If the site uses React, use the components in `design-system/react/` (they depend only
  on React). If it doesn't, use the same class names and markup shown in
  `design-system/examples/plain-html.html`, and port only the small pieces of behaviour
  you need (reveal on scroll, scroll drift) in the site's own idiom.
- Keep everything **copied into this repository**. Don't add a shared npm package,
  monorepo, git submodule or any dependency on the Macicola repository. Don't add an
  animation library; the system needs none.
- Prefer adapting existing components over adding new abstractions. Don't create
  components the site doesn't need.
- Put brand values in the theme file and use semantic tokens in components. No raw hex
  values in component CSS.

### Design principles (from the Macicola work)

- The reference is graphic design inspiration (mid-century editorial design, record
  sleeves, title sequences), not a literal retro theme. No fake ageing, no retro clip art.
- Not every section needs concentric circles. Ration them, and give each composition its
  own ring rhythm.
- Typography can be expressive without hurting readability. Keep body text, descriptions
  and navigation plain and legible. Use irregular or rotated lettering only in selected
  display lines.
- No decorative numbering ("No. 01", "Fig. 2", numbered feature lists), artificial
  metadata or unnecessary labels. Labels carry real information only.
- No generic SaaS cards, feature grids or corporate marketing filler.
- Don't repeat content across pages. Each page has its own purpose.
- No arbitrary branding devices (decorative dots, mixed-weight wordmarks, invented logos).
- Let artwork, photography and content breathe. Use negative space deliberately.
- Different pages can have different moods with the same vocabulary. Serious statements
  should look serious.
- Simplicity over decoration without purpose.

### Preserve

All existing content, links, navigation, functionality, localization, SEO metadata,
analytics, legal notices, human contributor credits and third-party licence notices.

The one exception is the global footer's own ownership line: the footer is a signature,
not a declaration. Remove the © symbol and "All rights reserved" (and translations such
as "Todos los derechos reservados") from it in every language, keep the brand name or
logo, and don't replace them with a copyleft notice or any other intellectual-property
statement. Keep an existing Copyfarleft page and its footer link, and keep required
third-party notices and project licences. See `BRAND_GUIDELINES.md`, "Footers".

### Quality bar

- Works on desktop and mobile. Check 375px especially, with no horizontal overflow
  (`document.documentElement.scrollWidth === innerWidth`).
- Respects `prefers-reduced-motion`, and content is visible without JavaScript.
- Decorative elements are `aria-hidden`. Headings built from split or decorated letters
  still expose plain text. Text colours meet WCAG AA.
- No noticeable increase in JavaScript size. Report bundle sizes before and after if the
  build prints them.
- Fonts cover the site's languages (Spanish: á é í ó ú ñ ü ¿ ¡). Test outlined type at
  large size for overlapping-contour artefacts.
- Start with the home page (hero, section headings, main showcase) and establish the
  direction there before extending it to other pages.
- Run the project's lint and build, fix anything you introduced, and check the result in a
  browser.

### Attribution

Don't add any AI tool, assistant or company to the website's credits, contributors,
acknowledgements, footer or documentation. Don't add "Built with AI" or similar
branding, and don't add AI co-author trailers to commits.

When you are done, summarise what changed, what you deliberately left alone, and anything
I need to decide.
