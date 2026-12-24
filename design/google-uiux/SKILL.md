---
name: google-uiux
description: Refactor or build websites, web apps and dashboards in Google's current product-site design language, measured from the live deepmind.google site. It is monochrome and media-led, with light and dark themes from one blue-tinted ladder (#ffffff/#121317). The primary button is the inverse of the surface, never a brand colour, and every control is a pill. Type is Google Sans Flex at weights 400 / 450 / 500 only. Structure comes from 1px hairlines, with no shadows. Media cards carry text on the image with blurred glass buttons. Includes a compact density for dashboards (sidebar shell, KPI panels, tables, forms, charts). Use when the user invokes /google-uiux, asks for "Google style", "Google UI/UX", "like DeepMind", "like a Google site", "like Gemini's site", a "Google AI / research lab" look, or wants this look applied to existing HTML, React, Vue, Svelte, Tailwind, CSS, dashboards or app screens.
---

# Google UI/UX

This design language was measured from the live deepmind.google site in Nov 2026: its stylesheet (774 custom properties), and computed styles from pages rendered at 1440px and 390px in both themes. The page reads as **quiet confidence**:

- The interface itself is black, white and grey. Colour comes from the media.
- One sans-serif does everything, at three close weights.
- Every control is a pill, and the main one is simply the inverse of the page.
- Hairlines and space organise the page. Nothing floats and nothing has a shadow.

When refactoring an existing UI, **keep its content, brand name, logo, information architecture and behaviour**. Replace the visual system (tokens, type, layout patterns, components, motion), apply the interaction rules in §6, and tighten the copy toward §8.

Reference files, all in `references/` next to this file:

| File | What it is |
|---|---|
| `tokens.css` | Every value as `--g-*` custom properties. Colours are written once with `light-dark()`, so themes can be nested |
| `components.css` | `.g-*` classes for every pattern below, including the dashboard shell |
| `behavior.js` | Dependency-free header, drawer, carousel, tabs, scroll-spy and theme toggle |
| `example.html` | A full marketing page assembled from the components (dark theme) |
| `example-app.html` | A dashboard built from the same system at compact density (light theme) |

## 0. Brand boundary (always)

Copy the **visual system**, not the brand. Never use any of these in the output:

- The Google, DeepMind or Gemini names, the Google "G", the Google wordmark, or the four-colour blue-red-yellow-green sequence used as a logo or wordmark treatment.
- The Gemini spark, or any Google product icon or product name.
- Their photography, video, illustrations or copy.

Never make a page that could pass as a Google property. Use the project's own name, logo and imagery. If the project has no logo, use a 500-weight wordmark next to a simple geometric mark, as in `example.html`.

Fonts: **Google Sans Flex** is served by the public Google Fonts API. The source's icon font (Google Symbols) is not public, so use **Material Symbols Rounded** at weight 300, which is the same drawing style.

## 1. The ten things that make it recognisable

1. **Monochrome interface, inverse primary.**
   - The primary button is `on-surface` filled with `surface` text: black on a light page, near-white on a dark page.
   - There is no brand-coloured button, link or heading anywhere. Colour belongs to media, to icon glyphs and to data.
2. **Two themes from one tonal ladder.**
   - Light is `#ffffff` with ink `#121317`. Dark is `#121317` with ink `#f8f9fc`. The dark is blue-tinted, never pure black.
   - Fills step up the ladder: container → high → higher → highest. Greys are cool (`#f8f9fc`, `#eff2f7`, `#e6eaf0`).
   - Themes nest. A card that sits on dark media carries the dark theme even on a light page.
3. **Google Sans Flex at 400 / 450 / 500.**
   - No bold. Headings are 500 or 450. Buttons and links are 450. Body is 400.
   - Large type is tight: line height 0.98–1.06 and tracking down to −0.027em. Small type is slightly open (+0.012em).
   - Body is **17.5px** and small text is **14.5px**. Keep the half pixels.
4. **Pills, in two sizes.**
   - Buttons, nav links, inputs, chips and segmented controls all have a 9999px radius.
   - Default controls are 48px tall (12px 24px padding, 17.5px text). Compact controls are 34px (8px 16px, 14.5px).
5. **The two-tone section header.**
   - A title, then a subtitle at the *same size and weight* in the grey variant colour, stacked with no gap.
   - One outlined compact pill ("View all") sits at the top right.
6. **Hairlines, not boxes.**
   - Sections and list rows are separated by 1px lines at 6% opacity. Button outlines and tab rules use 12%.
   - There are **no shadows**. An outline is a 1px ring, and focus is a 2px + 2px double ring.
   - A block is either a filled container or outlined, never both.
7. **Media carries the colour.**
   - The cover is full-bleed media with a centred headline and the actions pinned low.
   - Promo cards are 2:3 with a 24px radius. Title and text sit directly on the media, top left, with buttons bottom left.
   - Buttons on media are **glass**: 18% surface fill, 6px blur and a 1px ring.
8. **Outlined icon tiles.**
   - A 100px square with a 24px radius and a hairline border holds a 56px glyph in a blue gradient (`#3186ff → #3279f9 → #3c90ff`).
   - A small square badge ("New") overlaps the tile's top-right corner.
   - Under it: a title, one grey sentence, a 10px uppercase label, and a list of text links with chevrons.
9. **Text links are grey until touched.**
   - Links outside prose are 14.5px / 450 in the variant colour with a trailing chevron, and move to full ink on hover. They are not underlined and not blue.
10. **Space is generous and stepped.**
    - Page margins are 72px on desktop. Sections are 72px apart, with 180px before the footer.
    - Radii step by role: 9999 controls, 24 cards and tiles, 16 media, 8 badges.

## 2. Tokens

Copy `references/tokens.css`, or map its values into the project's token system.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--g-surface` | `#ffffff` | `#121317` | Page |
| `--g-container` | `#f8f9fc` | `#18191d` | Cards, inputs, tonal buttons, quote blocks |
| `--g-container-high` | `#eff2f7` | `#212226` | Hover of a container, controls inside a panel |
| `--g-container-higher` | `#e6eaf0` | `#2f3034` | Tracks, avatars |
| `--g-container-highest` | `#e1e6ec` | `#45474d` | Strongest neutral fill (switch off-state) |
| `--g-on-surface` | `#121317` | `#f8f9fc` | Headings, labels, primary fill |
| `--g-on-surface-variant` | `#45474d` | `#b2bbc5` | Body copy, subtitles, meta, resting links |
| `--g-outline` | ink at 12% | light at 12% | Button rings, tab rules, table rules |
| `--g-outline-variant` | ink at 6% | light at 6% | Section and row hairlines, tile borders |
| `--g-surface-glass` | white at 18% | `#121317` at 18% | Glass button fill |
| `--g-surface-veil` | white at 80% | `#121317` at 80% | Scrolled header, backdrops |
| `--g-on-media` / `-variant` | `#ffffff` / white at 72% | same | Text on dark media |
| `--g-accent` | `#3279f9` | same | Icon glyphs and data only |
| `--g-accent-gradient` | `45deg, #3186ff, #3279f9, #3c90ff` | same | Glyphs in icon tiles |
| `--g-info` / `--g-on-info` | `#dcf1ff` / `#1e2867` | `#1e2867` / `#dcf1ff` | Status chips and notices |
| `--g-success` / `--g-on-success` | `#daf9d4` / `#005143` | `#005143` / `#daf9d4` | |
| `--g-warning` / `--g-on-warning` | `#fcffad` / `#9e3d02` | `#d05600` / `#fcffad` | |
| `--g-error` / `--g-on-error` | `#ffeef7` / `#7d0304` | `#990d0e` / `#ffeef7` | |
| `--g-data-1…6` | `#3c90ff` `#0ebc5f` `#ffcf03` `#ff4c45` `#7372fe` `#ff88d3` | purple `#6a64fd`, pink `#ff69c3` | Chart series, in this order |

"Ink" is `rgb(33 34 38)` and "light" is `rgb(230 234 240)`.

**State layers.** Hover, focus and press never change the fill colour. A translucent layer is painted over the control: 4% / 12% / 6% of ink on light, 6% / 16% / 12% of light on dark. On the primary button the layer is 12% of the opposite tone. Disabled is the container fill with text at 20%.

**Colour rules**
- The interface uses neutrals only. Do not tint buttons, links, headings, nav or section backgrounds with a brand hue.
- Blue appears in exactly three places: glyphs inside icon tiles, the first data series, and the info status.
- Tinted fills are allowed only for status (chips, notices) and, at most once per page, a tinted section (`--g-tint-*`).
- If the project has a brand colour, put it in the logo and the imagery. It may replace `--g-accent` for glyphs and data. It never becomes the button colour.
- Gradients appear only inside media (`.g-atmos`) and icon glyphs. Never on buttons, text or section backgrounds.
- Charts take the series colours in order, with grey (`--g-data-neutral`) for baselines and "other". Load the `dataviz` skill for method and keep this palette.

**Themes**
- Set `data-g-theme="light" | "dark" | "auto"` on `<html>`. Any element can carry its own `data-g-theme`, which is how cards and covers on media get correct button colours.
- Choose by content. A media-led marketing home page suits dark. Documentation, long reading and data entry suit light. For a dashboard, keep the theme the product already has and offer the toggle.
- `light-dark()` needs Chrome 123, Safari 17.5 or Firefox 120. For older targets, write the two columns above as two rule blocks.

## 3. Typography

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,1..1000&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block">
```
Fallback stack: `"Google Sans Flex", "Google Sans", "DM Sans", system-ui, Arial, Helvetica, sans-serif`. Leave `font-optical-sizing: auto` on.

| Role | Class | Size (≤768 → ≥1280) | Weight | Line-height | Tracking |
|---|---|---|---|---|---|
| Giant numeral (rare) | `.g-display-2` / `.g-display-1` | 38 → 148 / 36 → 124 | 400 | 1.06 → .98 | −.006 → −.023em |
| Home hero | `.g-hero`, `.g-cover__title` | 34 → 98 | 500 | 1.06 → .98 | −.009 → −.027em |
| Landing headline, big stat | `.g-h1` | 32 → 72 | 450 | 1.06 → 1 | −.011 → −.024em |
| Page title, large section header | `.g-h2` | 30 → 54 | 500 | 1.06 → 1.04 | −.006 → −.0225em |
| Medium section header, feature post, quote, KPI | `.g-h3` | 28 → 42 | 450 | 1.06 → 1.04 | −.008 → −.023em |
| **Section header (default)** and its subtitle | `.g-h4`, `.g-head__title` | 26 → 32 | 500 | 1.08 → 1.06 | −.009 → −.017em |
| List post title | `.g-h5` | 24 → 28 | 500 | 1.08 | −.006 → −.007em |
| Lead paragraph, small heading | `.g-h6` | 22 → 24 | 500 | 1.12 → 1.08 | −.007em |
| Large title | `.g-title-l` | 20 → 22 | 400 | 1.14 → 1.12 | −.004 → −.007em |
| Card title, tab title, panel title | `.g-title` | 18 → 20 | 500 | 1.45 | −.004em |
| Body | `.g-body` | 17.5 | 400 | 1.45 | +.012em |
| Meta, caption, compact UI text | `.g-small` | 14.5 | 400 | 1.45 | +.011em |
| Button and link label | `.g-btn`, `.g-link` | 17.5 / 14.5 | 450 | 24px / 1.25 | +.012 / +.0145em |
| Nav link, badge | `.g-nav__link`, `.g-badge` | 14.5 | 500 | 1.45 / 1 | +.009em |
| Micro label | `.g-eyebrow` | 10 UPPER | 400 | 1.45 | +.009em |

**Rules**
- Only weights 400, 450 and 500. `<strong>` inside prose is 600. Never use 700 or more.
- Headings are sentence case with no trailing period. Uppercase exists only in the 10px micro label.
- Headings are ink. Body copy, subtitles and meta are the variant grey. This two-tone split is the main source of hierarchy, so do not add a third text colour.
- The source snaps from the small scale to the large one at 1280px. The tokens interpolate between 768px and 1280px instead, so tablets do not get phone-sized headlines.
- Size floors: body copy at least 14.5px. The 10px micro label is for one- or two-word labels above link lists and for legal lines, never for sentences a user must read to complete a task.
- Use `text-wrap: balance` on hero and page titles and `pretty` on the rest. Measures: 624px for prose and ledes, 848px for section titles, 1034px for the hero.
- Numbers in tables, KPIs and stats use `font-variant-numeric: tabular-nums`.

## 4. Layout

- **Grid.** 12 columns. Margin and gutter are 28 / 28px below 1024px, 40 / 40px from 1024px, 72 / 48px from 1280px, and 72 / 64px from 1728px. Content is 1296px wide at 1440px (`.g-container`).
- **Section rhythm.** Each `.g-section` has 72px above and 60px below on desktop (28 / 16px on phones). A full-bleed `<hr class="g-divider">` sits between sections. The last section before the footer adds 180px (`.g-section--last`).
- **Section header.** `.g-head` puts 60px between itself and the content (36px on phones). Sizes: default 32px, `--md` 42px, `--lg` 54px. Use one size per page for peer sections.
- **Header.**
  - Fixed, 64px tall, transparent at the top of the page. After 8px of scroll it gets an 80% surface veil with a 12px blur. No border and no shadow.
  - Logo at the left margin, then nav links 48px later. Nav links are 14.5px / 500 pills (8px 16px) set 4px apart, and show a 1px ring on hover.
  - At most four or five nav links. Two compact glass or outlined pills sit at the right, 8px apart.
  - Over a cover, add `.is-over-media` so the header takes the dark theme until it scrolls.
  - Below 1024px the nav collapses to a 34px circular menu button placed **left of the logo**, which opens a full-screen `.g-drawer` of ruled 24px links.
- **Cover (hero).** `.g-cover` fills the first viewport (up to 900px). The headline is centred both ways with a 1034px measure. Actions are a primary pill plus a glass pill, pinned 36px from the bottom on desktop and stacked under the headline on phones. The source hero has no eyebrow and no paragraph.
- **Page cover.** Inner pages use `.g-cover--page`: no media, a body-size grey line above a centred 54px title, then optional jump links as a sticky `.g-segment--sticky`.
- **Footer.** In order: a "Follow us" row of 48px icon buttons, a full-width pill sign-up field with a compact primary button inside it, a 32px statement beside three link columns, then a hairline and a legal row with the logo at the left. It stays on the page surface, with no dark band.
- **Page composition**, in source order:
  1. Header
  2. Cover
  3. Rail of promo cards that bleeds off the right edge, with a prev/next stepper under it
  4. Section: header, then one feature post (6 columns) beside a ruled list of posts (6 columns)
  5. Divider, then a section of four feature columns with icon tiles
  6. Divider, then a section with vertical tabs (4 columns) driving a media panel (8 columns)
  7. Quote block or closing statement
  8. Footer
  Only the header, one cover and the footer are required. Pick the rest to fit the content.
- **Breakpoints.** 768px (rows un-stack), 1024px (nav appears, 12-column spans apply, sidebar docks), 1280px (full margins and type scale), 1728px (wider gutters).

## 5. Components

`references/components.css` defines all of these, and the two example files show them in use.

| Class | What |
|---|---|
| `.g-page` | Opt-in root on `<body>` or the app root: surface, ink, font, body type |
| `.g-container`, `.g-main` (`--under-header`), `.g-section` (`--last`, `--tint`), `.g-divider` | Page layout |
| `.g-grid` + `.g-span-3…9`, `.g-cols-2/3/4`, `.g-stack`, `.g-row` (`--between`) | 12-column grid, self-collapsing equal columns, flex helpers |
| `.g-btn` + `--primary`, `--tonal`, `--outlined`, `--glass`, `--text`; `--compact`, `--lg`, `--icon`, `--block`; `.g-actions` | Buttons. Icons inside a button take 4px less padding on their side |
| `.g-link` (`--strong`, `--body`), `.g-icon` (`--fill`, `--sm`, `--lg`, `--accent`) | Text link with chevron; Material Symbols glyph |
| `.g-header` (`__bar`, `__menu`, `__actions`, `--solid`, `--ruled`, `.is-over-media`), `.g-logo` (`__mark`), `.g-nav` (`__link`), `.g-drawer` (`__link`) | Header and small-screen drawer |
| `.g-head` (`__text`, `__title`, `__sub`, `__action`; `--md`, `--lg`, `--center`) | Two-tone section header |
| `.g-cover` (`__media`, `__scrim`, `__body`, `__eyebrow`, `__title`, `__lede`, `__actions`; `--page`, `--start`) | Hero and page title |
| `.g-atmos` (`--violet`, `--green`, `--warm`, `--rose`, `--ink`) | CSS-only soft gradient field for covers and media slots with no photography |
| `.g-media` (`--16x9`, `--3x2`, `--4x3`, `--1x1`, `--4x5`, `--2x3`, `--lg`), `.g-play`, `.g-caption` | Rounded media frame with hover zoom inside links |
| `.g-card` (`--outline`, `--link`; `__title`, `__text`, `__foot`) | Tonal card: filled container, 24px radius, 24px padding |
| `.g-promo` (`__media`, `__scrim`, `__title`, `__text`, `__actions`; `--light`, `--wide`) | Media card with text on the image. Give it `data-g-theme="dark"` (or light) to match the image |
| `.g-post` (`--feature`, `--row`; `__title`, `__body`), `.g-meta`, `.g-post-list` | Article teaser with no container; ruled list with 176px thumbnails |
| `.g-feature` (`__title`, `__text`), `.g-tile` (`--sm`, `__badge`), `.g-eyebrow`, `.g-linklist` | Icon tile, title, sentence, labelled link list |
| `.g-stat` (`__value`, `__label`) | 72px number with a grey label |
| `.g-rail` (`--4`), `.g-stepper` (`__btn`) | Horizontal snap carousel that peeks the next card; prev/next pill pair |
| `.g-segment` (`__item`; `--compact`, `--sticky`) | Pill of pills. The active item is inverse. For view switches and jump links |
| `.g-vtabs` (`__list`, `__tab`, `__title`, `__desc`, `__panel`) | Ruled vertical tabs. Only the selected tab shows its description and gets a full-ink rule |
| `.g-tabs` (`__tab`), `.g-acc` (`__body`) | Underline tabs for dense tools; `<details>` accordion with hairline rows |
| `.g-field`, `.g-label`, `.g-hint`, `.g-input`, `.g-textarea`, `.g-select`, `.g-input-group`, `.g-check`, `.g-switch` | Forms. Pill fields on the container fill, labels above. Checked states are inverse, not coloured |
| `.g-badge` (`--sm`), `.g-chip`, `.g-status` (`--info`, `--success`, `--warning`, `--error`, `--plain`), `.g-delta` (`--up`, `--down`) | Square neutral badge; outlined filter pill that inverts when selected; tinted status |
| `.g-table` (`--hover`; `.g-n`), `.g-table-wrap` (`--inset`) | Hairline table |
| `.g-app` (`__main`, `__body`), `.g-side` (`__brand`, `__label`, `__link`, `__end`), `.g-topbar` (`__title`, `__end`) | Dashboard shell |
| `.g-panel` (`--outline`; `__head`, `__title`, `__sub`), `.g-kpi` (`__label`, `__value`, `__foot`), `.g-progress`, `.g-avatar`, `.g-legend`, `.g-chart`, `.g-chart-scroll`, `.g-empty` | Dashboard content |
| `.g-menu` (`__item`), `.g-dialog` (`__title`, `__body`, `__actions`), `.g-notice` (+ status modifiers), `.g-bar`, `.g-tooltip` | Overlays and messages |
| `.g-quote` (`__text`, `__name`, `__role`), `.g-prose` (`.g-lead`), `.g-footer` (`__social`, `__signup`, `__main`, `__statement`, `__cols`, `__col`, `__heading`, `__link`, `__legal`) | Quote block, article body, footer |

**Button roles**

| Variant | Where |
|---|---|
| `--primary` | The one main action of a view or card |
| `--glass` | Any button on top of media, and header actions over a cover |
| `--outlined` | Section header action ("View all"), secondary actions on the surface |
| `--tonal` | Secondary action inside a white area, dismissive action in a bar |
| `--text` | Tertiary action, icon buttons, "Cancel" |

**Dashboards and tools (extension).** The source is a marketing site. These patterns extend it with the same tokens, and `example-app.html` shows them together.
- Put `data-g-density="compact"` on the app root. Body text becomes 14.5px and every control becomes 34px. Use `.g-btn--lg` to get a 48px button back.
- **Shell.** `.g-app` is a 264px sidebar on the page surface with a hairline at its right, beside a main column. The sidebar never gets its own fill. Nav items are pills in the variant grey, and the current item gets the `container-high` fill. Group labels are the micro label. Below 1024px the sidebar becomes a scrolling row of pills above the top bar.
- **Top bar.** 64px, sticky, veil and blur, hairline below. Page title at the left as `.g-title`. At the right: icon buttons, one outlined action and exactly one primary action.
- **Panels.** `.g-panel` is a filled container with a 24px radius and 24px padding. Use `--outline` for panels that hold a table or a ruled list, so hairlines sit on the page surface. Mix filled and outlined panels, but never nest a filled panel in a filled panel.
- **KPIs.** Label in small grey text, value in `.g-kpi__value` (42px / 450, tabular), then a `.g-delta` and a grey comparison. No icons, sparkline backgrounds or coloured tiles.
- **Toolbars.** A `.g-segment` for the view or period, `.g-chip` filters after it, and a `.g-input-group` search at the far end.
- **Tables.** Grey 14.5px header row, 12px 16px cells, 12% hairlines, first column in ink at 500. Numbers right-aligned and tabular. Status is a `.g-status` chip. Row actions are `.g-link`s. No zebra stripes and no vertical rules.
- **Forms.** Labels above fields in 14.5px / 450. Fields are pills on the container fill with no border. Focus adds a 1px ring in the variant grey. Errors add a 1px ring in the error colour and a message below. One primary button per form, with "Cancel" as a text button.
- **Charts.** 2px lines, round joins, a dot on the last point, hairline gridlines, 12px grey axis text and a `.g-legend` of 8px squares. Series take `--g-data-1…6` in order. Wrap wide charts in `.g-chart-scroll` on phones.
- **Empty states.** A small outlined tile, a 24px title, one grey sentence and one action.
- **Dialogs and menus.** Dialogs have a 24px radius, the page surface and a 1px ring over a veiled, blurred backdrop. Menus have a 16px radius on a 95% veil with a 20px blur and 8px-radius items.

## 6. Interaction and motion

**Interaction rules**
- **One primary action per view.** A card has at most two buttons: the primary and one glass or outlined partner ("Learn more" and "Try").
- **Shallow navigation.** Four or five top-level links. Everything else is reachable from the footer columns. A "Skip to main content" link comes first in the tab order.
- **Show the overflow.** A carousel always shows part of the next card, and its stepper disables at each end. Never hide overflow behind dots.
- **Disclose progressively.** In vertical tabs and accordions only the selected item shows its description. A section header's action links to the full index.
- **Every teaser reads the same way.** Title, then a meta row in the fixed order date → category → "Learn more ›".
- **Whole-card links.** A post or card that links somewhere is one `<a>`. Its image zooms on hover and its text link darkens.
- **Long pages get jump links.** A sticky centred `.g-segment--sticky` tracks the section in view (`data-g-spy`).
- **Targets.** Default controls are 48px tall. Use 34px compact controls inside cards, headers and dense tools, and keep 8px between neighbours.
- **Focus is always visible.** A 2px surface ring inside a 2px ink ring (`--g-focus-ring`). Do not remove it.
- **Icon-only buttons need an `aria-label`.** Status never relies on colour alone: the chip always carries a word.
- **Both themes must work.** Check each screen in light and dark. Respect `forced-colors` (the stylesheet adds real borders) and `prefers-reduced-motion`.

**Motion.** `references/behavior.js` is a classic script with no dependencies. Load it with `defer`; it works on `file://`.

| Effect | How | Values |
|---|---|---|
| Colour change (links, tab titles) | CSS | `color .2s` |
| State layer on buttons, chips, cards | CSS | `background-color .3s ease` |
| Image inside a link | CSS | `scale 1.05` with `contrast(1.05) brightness(.975)`, `.3s cubic-bezier(.4,0,.2,1)` |
| Link chevron | CSS | moves 2px right on hover, `.2s` |
| Expand and collapse (tabs, accordion) | CSS | `.15s` |
| Header veil | `.g-header` | `.is-scrolled` after 8px, background fades in `.2s` |
| Drawer, menus | `data-g-drawer-toggle="#id"` | opacity and 8px rise, `.3s cubic-bezier(.16,1,.3,1)`. Escape closes |
| Carousel | `data-g-rail` + `data-g-rail-prev/next` | Scroll-snap, steps one card |
| Tabs | `data-g-vtabs` / `data-g-tabs` + `aria-controls` | Arrow keys move, panels toggle `hidden` |
| Scroll spy | `data-g-spy` | Sets `aria-current` on the link whose section is in view |
| Theme toggle | `data-g-theme-toggle` | Flips `<html data-g-theme>` and remembers it |

- There is no scroll-reveal, parallax, bounce or stagger in the source. Do not add them.
- Content is fully usable without JS: the script only adds state.
- **In a SPA**, import the script once and call `window.GoogleUIUX.init(containerEl)` after each mount. `init` is idempotent. Keep `is-scrolled` and `is-open` out of the framework's `className`, or manage them in state and skip those attributes.

## 7. Imagery and icons

- **Media style.** Abstract, atmospheric and saturated against the neutral interface: soft blurred gradients, close-up renders, calm photography with one dominant hue per image. Each image owns one hue, and neighbouring cards differ.
- **Treatments.** Media sits in rounded frames (16px, or 24px when it is the whole card) with `object-fit: cover`. Text on media is white with 72% white for the second line, over a light top-and-bottom scrim. Video is muted, loops and plays inline, with a 48px glass play button centred on posters.
- **No imagery?** Use `.g-atmos` fields, one hue each, for covers and media slots. They are part of the system, not placeholders, but swap in the project's real imagery where it exists. Never use stock-smile photos, 3D blobs, or illustrations with outlines.
- **Icons.** Material Symbols Rounded at weight 300, outlined by default and filled inside icon tiles. Sizes: 18px in compact buttons and links, 24px in default buttons, 56px in tiles. Icons take the text colour, and only tile glyphs take the blue gradient. Never use emoji as icons.

## 8. Copy voice

- **Section titles:** one to three plain words ("Latest updates", "Models", "Field notes"). The grey subtitle is one short statement of benefit ("Pick the resolution your decision needs"). Sentence case, no trailing period.
- **Hero:** one statement of five to eight words that breaks onto two balanced lines. No paragraph under it.
- **Card text:** a title of one to three words and a single phrase with no period ("Rainfall at one-kilometre resolution").
- **Buttons and links:** one or two words, verb first, sentence case: "Learn more", "Try", "View all", "Sign up", "Read the docs". Section actions name the collection ("View models").
- **Micro labels:** two or three words that head a list ("Use it in").
- **Meta:** month and year ("November 2026"), then a one-word category.
- **Badges:** one word ("New").
- **Body:** short paragraphs, plain verbs, "we" and "you". State what something does before why it matters. No exclamation marks and no hype words.
- Keep the project's real facts. Never invent figures, customers or quotes.

## 9. Refactor workflow

1. **Audit** the existing UI. List its colours, fonts and weights, radii, shadows, button types, section and screen types, form controls, tables, icon set, motion library and current theme support.
2. **Install.**
   - Add the two font links, then `references/tokens.css` and `components.css`, or translate the tokens into the project's system (CSS variables, Tailwind theme, CSS-in-JS theme).
   - Put `.g-page` on `<body>` or the app root, and `data-g-theme` on `<html>`. For an app, add `data-g-density="compact"`.
   - Load `behavior.js` with `defer`. In React, use `className` and call `GoogleUIUX.init(ref.current)` in a `useEffect`.
3. **Map old → new:**

| Existing | Becomes |
|---|---|
| Brand-coloured primary button | `.g-btn--primary` (inverse of the surface). The brand colour moves to the logo and imagery |
| Secondary, ghost or outline button | `--outlined` on the surface, `--glass` on media, `--text` for tertiary |
| Any button or input radius | 9999px pill |
| Blue or underlined standalone links | `.g-link`: variant grey, 450 weight, trailing chevron. Underlines stay only inside `.g-prose` |
| Bold headings (600–800) | Weight 500 or 450 with the tracking in §3 |
| Heading with an eyebrow above and a paragraph below | `.g-head`: title plus same-size grey subtitle, action at top right |
| Coloured or gradient section backgrounds | Page surface with `.g-divider` hairlines between sections |
| Cards with shadows or borders plus fills | `.g-card` (fill only) or `.g-card--outline` (hairline only). Shadows are removed everywhere |
| Image-top cards with text below | `.g-post` (no container) or `.g-promo` (text on the media) |
| Feature grid with coloured icon circles | `.g-feature` with an outlined `.g-tile` and a gradient glyph |
| Hero with side image, eyebrow, paragraph and three buttons | `.g-cover`: centred statement on full-bleed media, two buttons at most |
| Carousel with dots or arrows over the images | `.g-rail` with a `.g-stepper` below it |
| Horizontal tabs with content panels | `.g-vtabs` for storytelling sections, `.g-segment` for view switches, `.g-tabs` in dense tools |
| Badges and coloured tags | `.g-badge` (neutral) or `.g-status` (tinted, with a word) |
| Bordered or underlined inputs | `.g-input` pills on the container fill, label above |
| Coloured checkbox, radio, switch | `.g-check` / `.g-switch`: inverse when on |
| Striped or boxed tables | `.g-table` with hairline rows |
| Sidebar with a dark or coloured fill | `.g-side` on the page surface with a hairline |
| KPI tiles with icons and coloured backgrounds | `.g-panel` + `.g-kpi` |
| Alerts with coloured left borders | `.g-notice` with a status fill and 16px radius |
| Modal with shadow | `.g-dialog` with a 1px ring over a veiled backdrop |
| Dark or brand-coloured footer | `.g-footer` on the page surface with a statement and link columns |
| Font Awesome, Heroicons, emoji | Material Symbols Rounded at weight 300 |
| Scroll-reveal and parallax libraries | Removed. Keep only the transitions in §6 |
| Existing dark mode toggle | `data-g-theme` on `<html>` with `data-g-theme-toggle` |

4. **Compose** using §4's order for sites and the shell in §5 for apps. Apply the interaction rules in §6 while composing: count the primary actions per view, cut nav links to five, and give every teaser the same meta order.
5. **Verify by rendering.**
   - Use headless Chrome at 1440px and 390px and wait for `document.fonts.ready`. Check that `document.documentElement.scrollWidth === innerWidth` at 390px.
   - Render **both themes**. Nested `data-g-theme` cards must keep their own button colours when the page theme flips.
   - Scroll 600px and confirm the header veil. Open the drawer at 390px. Tab through the page and confirm every focus ring.
   - Compare against `example.html` or `example-app.html`, then run the checklist.

**Tailwind (v4 `@theme`; for v3 put the same keys under `theme.extend`)**
```css
@theme {
  --color-surface: #ffffff; --color-container: #f8f9fc; --color-container-high: #eff2f7; --color-container-higher: #e6eaf0;
  --color-ink: #121317; --color-variant: #45474d; --color-outline: rgb(33 34 38 / .12); --color-hairline: rgb(33 34 38 / .06);
  --color-accent: #3279f9;
  --font-sans: "Google Sans Flex", "Google Sans", "DM Sans", system-ui, Arial, sans-serif;
  --text-body: 1.09375rem; --text-small: 0.90625rem; --text-micro: 0.625rem;
  --radius-badge: 8px; --radius-media: 16px; --radius-card: 24px;
}
@layer base {
  [data-g-theme="dark"] {
    --color-surface: #121317; --color-container: #18191d; --color-container-high: #212226; --color-container-higher: #2f3034;
    --color-ink: #f8f9fc; --color-variant: #b2bbc5; --color-outline: rgb(230 234 240 / .12); --color-hairline: rgb(230 234 240 / .06);
  }
}
```
- Body: `bg-surface text-ink font-sans text-body leading-[1.45] tracking-[.012em] antialiased`.
- Primary button: `inline-flex items-center gap-2 rounded-full bg-ink text-surface px-6 py-3 text-body font-[450] leading-6`. Compact: `px-4 py-2 text-small leading-tight`.
- Outlined: `rounded-full ring-1 ring-outline hover:bg-ink/[.04]`. Glass: `rounded-full bg-surface/[.18] ring-1 ring-outline backdrop-blur-[6px]`.
- Section header: `text-[26px] xl:text-[32px] font-medium leading-[1.06] tracking-[-.017em]`, with the subtitle in `text-variant`.
- Card: `rounded-card bg-container p-6`. Tile: `size-[100px] rounded-card border border-hairline grid place-items-center`.
- Hairline: `h-px bg-hairline`. Link: `inline-flex items-center gap-2 text-small font-[450] text-variant hover:text-ink transition-colors`.
- Input: `h-12 w-full rounded-full bg-container px-6 focus-visible:ring-1 focus-visible:ring-variant outline-none`.

## 10. Checklist (reject the refactor if any item fails)

- [ ] No Google, DeepMind or Gemini names, logos, product icons, four-colour logo treatment, imagery or copy. The project's own brand is used.
- [ ] The primary button is the inverse of the surface in both themes. No brand-coloured buttons, links or headings.
- [ ] Only Google Sans Flex, at weights 400, 450 and 500. Body is 17.5px (14.5px in compact regions). No uppercase except the 10px micro label.
- [ ] Every button, input, chip and segment is a pill. Controls are 48px or 34px tall.
- [ ] No shadows anywhere. Blocks are filled or outlined, never both. Sections are separated by 6% hairlines, not background changes.
- [ ] Section headers use the two-tone title and subtitle with one outlined action at the top right.
- [ ] Buttons on media are glass, and media cards carry a `data-g-theme` that matches the image.
- [ ] Standalone links are variant grey with a chevron and darken on hover. Underlines appear only in prose.
- [ ] Blue appears only in tile glyphs, the first data series and info status. Tinted fills appear only in status chips and notices.
- [ ] Each view has one primary action. Cards have at most two buttons. Top navigation has five links or fewer.
- [ ] Carousels peek the next card and have a stepper. No dots, no scroll-reveal, no parallax.
- [ ] Both themes render correctly, and focus rings are visible on every control.
- [ ] At 390px there is no horizontal scroll, the menu button sits left of the logo and opens the drawer, and cover actions stack under the headline.
- [ ] Icon-only buttons have labels, status chips carry a word, and content works without JS and with reduced motion.
- [ ] Copy is short and plain, with no hype and no invented facts.
