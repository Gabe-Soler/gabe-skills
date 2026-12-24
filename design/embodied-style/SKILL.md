---
name: embodied-style
description: Refactor or build web and app UI in the design language of embodiedai.ch (Embodied AI, the Swiss physical-AI robotics startup). It is friendly precision on a warm grey page: big white slabs with 40px radius and concentric inner radii, soft geometric Satoshi type with light, tightly tracked headings, and Clash Display only for big 01/02/03 numerals. Primary CTAs are cyan (#74e4ff) uppercase pills with a black arrow circle. Icon tiles are teal (#2584ad) and the selected state is orange (#fa512e). The page fades to charcoal for media sections and the footer. Use when the user invokes /embodied-style, asks for something "like embodiedai.ch", "Embodied AI style", a "physical-AI / robotics startup" look, or wants this look applied to existing HTML, React, Vue, Svelte, Tailwind, CSS, dashboards or app screens.
---

# Embodied Style

This design language was measured from the live embodiedai.ch site in Nov 2026. It was rendered at 1440px and 390px and taken from the Webflow stylesheet, the computed styles and the inline scripts. The page reads as **friendly precision**:

- A warm grey page holds big white rounded slabs.
- One soft geometric sans does almost everything.
- A single cyan colour marks every action.
- The page fades to charcoal when imagery takes over.

When refactoring an existing UI, **keep its content, brand name, logo, information architecture and behaviour**. Replace the visual system (tokens, type, layout patterns, components, motion), and tighten the copy toward §8.

Reference files, all in `references/` next to this file:

| File | What it is |
|---|---|
| `tokens.css` | Every value as `--e-*` custom properties, fluid from 480px to 1440px, plus the dark sets |
| `components.css` | `.e-*` classes for every pattern below |
| `motion.js` | Dependency-free reveal, scroll, tab and marquee behaviour, with GSAP equivalents in its header |
| `example.html` | A full marketing page assembled from the components |
| `example-app.html` | A dashboard / app screen built from the same system |

## 0. Brand boundary (always)

Copy the **visual system**, not the brand. Never use any of these in the output:

- The Embodied AI name, its infinity-loop logo, or its robot footage and renders.
- Its product names (AIR, AIR01, Flex02, HELIX).
- Its copy, for example "Repeat. Repeat. Repeat.", "Leave it to us" or "Safe-by-Design".

Never make a page that could pass as theirs. Use the project's own name, logo and imagery. If the project has no logo, use a lowercase 700-weight wordmark next to a simple geometric mark, as in `example.html`. Don't use an infinity or loop symbol.

## 1. The eight things that make it recognisable

1. **White slabs on a warm grey page.**
   - The page is `#f5f4f2`. Every major block is a white slab with a 40px radius (24px on phones), no border and no shadow.
   - Slabs sit **8px from the viewport edge** (4px on phones), max width 1416px, so at 1440px they sit 12px in. Neighbouring slabs are 8px apart.
   - Section headings sit *outside* the slabs, on the grey.
2. **Concentric radii.**
   - Each level inside a slab steps down: slab 40, media and grey card 30, sub-card and logo card 24, field 20, header bar 16, icon tile 14, chip 8, checkbox 6.
   - Never use the same radius for parent and child.
3. **One soft sans, quiet weights.**
   - Satoshi does everything. Section headings are **weight 400** (52px, −0.05em, line height 0.96) in ink `#0c0c0c`.
   - Body is **weight 500 at 70% ink**: medium weight, softened by opacity.
   - Headings are sentence case. Uppercase is reserved for controls.
4. **The two-weight hero statement.**
   - The hero headline is a 74px **600** line ("Hands for the hard part.") over a **300** line about 80% of its size ("Automation that fits your floor").
   - On desktop it sits in white over the hero media. On phones it moves above the media in ink.
5. **Cyan pill CTA.**
   - `#74e4ff`, 58px tall, UPPERCASE 16px at weight 500 with +0.02em tracking, black text, and a soft teal-tinted shadow.
   - A 42px black circle holds a ↗ arrow. On hover the label rolls up to reveal a copy and the arrow slides out and back in.
   - The secondary button is slate `#546164`.
6. **Strict colour roles.** Each accent has exactly one job:
   - **cyan** = action
   - **teal** `#2584ad` = identity (icon tiles, connector dots)
   - **orange** `#fa512e` = selected state (active tab, open accordion, checked box, required `*`, icons in white tiles)
   - **sky** `#74d5ff` = progress lines and accents on dark
   - **slate** = secondary action
   Everything else is ink, its opacities, and greys.
7. **Dark moments.**
   - When a media-heavy section reaches the viewport, the whole page background crossfades over `.35s` to charcoal `#181a1b`, and free text turns white. White slabs stay white.
   - At the end of the page, a charcoal footer is revealed *underneath* the last slab, like a curtain.
8. **Clash Display numerals.**
   - Step numbers (01 02 03) use Clash Display at weight 400, 64px (`.e-num-xl`), tracking −0.03em. Stat figures and prices use it at 48px (`.e-stat__num`, `.e-num-l`).
   - A non-numeric value in a numeral slot, such as "Custom", is set in Satoshi `.e-h2`.
   - A gradient hairline with grey 8px dots runs under the numbers. This is the only place the second face appears.

**Deliberately excluded:** the source puts a small uppercase label with a teal dot above most headings (the tagline eyebrow). **Do not use it, or any eyebrow, kicker or overline label above a heading.** Headings stand alone. When refactoring a UI that has eyebrows, delete them. If the information matters, fold it into the heading or the lede.

## 2. Tokens

Copy `references/tokens.css`, or map its values into the project's token system. Each size interpolates from the mobile value at 480px or less to the desktop value at 1440px or more, through `--e-fl`.

The source rescales the root font size by `100vw/1440`, which shrinks body text to about 7–8px on tablets. **Never copy that root hack.**

| Token | Value | Use |
|---|---|---|
| `--e-c-page` | `#f5f4f2` | Page, grey cards and fields inside slabs |
| `--e-c-white` | `#ffffff` | Slabs, sub-cards |
| `--e-c-ink` | `#0c0c0c` | Headings, labels, button text, arrow circle |
| `--e-text-2` / `-3` / `-4` | ink at 70 / 60 / 40% | Body / secondary and inactive / placeholder |
| `--e-c-cyan` (hover `#55deff`, pressed `#3cd9ff`) | `#74e4ff` | Primary CTA only |
| `--e-c-slate` (hover `#435256`, pressed `#39474a`) | `#546164` | Secondary button, icon buttons |
| `--e-c-teal` | `#2584ad` | Icon tiles, pulse dots, teal chips |
| `--e-c-orange` | `#fa512e` | Selected state, required `*`, icons in white tiles. Tints at 5% and 10% for selected backgrounds |
| `--e-c-sky` | `#74d5ff` | Progress lines, active tab on media, selected state on dark |
| `--e-c-charcoal` | `#181a1b` | Dark page state, footer, chips, tooltips |
| `--e-c-night` | `#04060a` | Deepest dark (dark theme page) |
| `--e-c-stroke` / `-strong` | `#eeeeee` / `#cdcecf` | Card and field strokes / checkbox stroke |
| `--e-line-2` | ink at 10% | Tracks, hairlines |
| `--e-c-focus` | `#2265ad` | Focus outline and focused field border |
| `--e-c-error` | `#ff2b2b` | Errors |
| `--e-shadow-cta` | `0 2px 10px rgb(47 112 130 / .12)` | Buttons only |

**Colour rules**
- Colour arrives as **small accents on neutral surfaces**: a cyan pill, a teal tile, an orange selected tab. Never use tinted section backgrounds, never use gradient buttons, and never put colour in body text.
- **Don't swap roles.** Cyan is never a selected state. Orange is never a button. Teal is never text.
- If the project has a brand colour, it replaces **cyan** only when it reads as a light, saturated fill under black text. Otherwise keep cyan and use the brand colour in the logo and imagery.
- On dark backgrounds, text is white at 100 / 70 / 60%, strokes are white at 20%, and the selected state switches from orange to sky.
- **Dark theme** is an extension, since the source has none. Set `data-e-theme="dark"` on `<html>`: the page becomes `#04060a`, slabs `#181a1b`, and grey cards `#222526`. Cyan and teal stay the same.
- Charts use ink, teal, sky and slate, then lighter steps of the same hues. Orange highlights one series. Load the `dataviz` skill for method and keep this palette.

## 3. Typography

**Fonts.** Load the two faces with **separate** links: Fontshare's combined query returns the wrong families. Both are free (ITF FFL).
```html
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@1&display=swap">
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@1&display=swap">
```
If the host allows only Google Fonts, such as claude.ai artifacts, use **Figtree** for Satoshi and **Sora** at weight 300 for Clash Display. These were chosen by rendering the candidates side by side.
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@300..700&family=Sora:wght@300;400&display=swap">
```

| Role | Class | Size (≤480 → ≥1440) | Weight | Line-height | Tracking | Colour |
|---|---|---|---|---|---|---|
| Hero statement | `.e-statement` (`__strong` / `__light`) | 34 → 74 | 600 / 300 | .9 | −.04em | white on media, ink on phones |
| Page H1 (subpages, media hero) | `.e-h1` | 34 → 74 | 500 | .97 (1.05 on phones) | −.04em | ink, or white on media |
| Display XL (rare) | `.e-h1-big` | 60 → 110 | 500 | .97 | −.04em | ink |
| Section heading | `.e-h2` | 36 → 52 | 400 | .96 (1 on phones) | −.05em | ink |
| Card / sub-section title | `.e-h3` | 28 → 36 | 400 | 1 | −.02em | ink |
| Card heading | `.e-h4` | 20 → 28 | 400 | 1 (1.2) | −.02em | ink |
| Feature title | `.e-h5` | 18 → 24 | 400 | 1 (1.2) | −.02em | ink |
| Lede | `.e-lede` | 18 → 20 | 500 | 1.4 | 0 | ink at 70% |
| Body M / Body / XS | `.e-body-m` / `.e-body` / `.e-body-xs` | 16 → 18 / 14 → 16 / 12 → 14 | 500 | 1.5 / 1.4 / 1.35 | 0 | ink at 70% |
| Button label | `.e-btn` | 14 → 16 | 500 UPPER | 1.5 | +.02em | ink (white on slate) |
| Tab label on media, accordion | `.e-ctl-xl` | 16 → 18 | 500 UPPER | 1.5 | 0 | white / sky, or ink at 60% / orange |
| Chip, field label, footer column label | `.e-ctl-s` | 11 → 12 | 500 UPPER | 1.5 | .5px | per component |
| Numerals | `.e-num-xl` / `-l` / `-m` / `-s` | 44 → 64 / 40 → 48 / 32 → 40 / 24 → 28 | 400 Clash | 1.02 | −.03em | ink |

**Rules**
- **Uppercase only for controls**: buttons, chips, field labels, tab and accordion labels, and footer column labels. Headings, ledes and body are always sentence case.
- No bold. The sans uses 300 (statement light line only), 400 (headings), 500 (body, H1, controls) and 600 (statement strong line only).
- Small card titles (`.e-subcard__title`, a plan name in a list, a table's first column) are labels set in body-m at weight 500, not heading levels.
- Size floors: body copy stays at least 14px. Small meta (`.e-body-xs`: consent lines, captions, legal, field errors, tab notes) stays at least 12px. Chips and field labels stay at least 11px.
- Headings are short and usually break onto two balanced lines. Use `text-wrap: balance` on headings and `pretty` on body text.
- Lede and body measures are about 600px for centred ledes and about 400px for card text.

## 4. Layout

- **Shell.** `.e-shell` has an 8px side gutter and centres slabs at a 1416px max width. `.e-container` has a 40px gutter (20px on phones) with a 1360px max width, for free text on the grey such as split headings and steps.
- **Slab.** `.e-slab` has inner padding of 28px at the sides and top and 48px at the bottom (16 / 40 on phones). Use `--roomy` (40px) for form and contact slabs.
- **Rhythm.** Sections are 120px apart (60px on phones), using `.e-section`. A heading block sits 40px above its content.
- **Section heading.** `.e-head` is centred with a 620px max width: an H2, then a lede 24px below, and no label above. `.e-head-split` puts the H2 left and the lede bottom-right, and is used over full-bleed reels.
- **Sections without a heading.** A section that continues the one before it (stats after features, a quote after pricing) skips the heading and sits **8px below the previous slab**, by putting both slabs in `.e-slabs` or a flex column with an 8px gap. The contact slab is the one exception that keeps its H2 *inside* the slab.
- **Header.**
  - Fixed and transparent, 86px tall.
  - The logo is left. Nav links are 16px/500 at 70% ink with 40px gaps, followed by a **small cyan pill** (12px uppercase, 38px tall) and a 38px slate circle icon button.
  - After 1px of scroll, a white bar with a 16px radius and a 1px `#eee` border fades in behind it. The header hides on scroll down and returns on scroll up.
  - On phones: logo, small pill, and an outlined circle burger that opens a white menu sheet with a 20px radius.
  - The phone header row is tight. Keep the pill label to one or two words ("Start trial", not "Start free trial"). Wrap the wordmark in `.e-logo__word` so it hides below 380px, and give the logo link an `aria-label`.
- **Hero variants.** Use one of these three:
  - The **media hero**: statement over media, as in `example.html`.
  - The **intro hero**: `.e-hero__intro` inside the slab, a centred ink statement with a lede and actions, optionally followed by the media stage. Use it when there's a lede or no strong imagery.
  - The **full-bleed media hero** (`.e-hero-media`) for subpages.
  For a lede under the media, use `.e-hero__lede`. Never ship a placeholder hero: without real imagery, use the intro hero alone.
- **Footer.** It holds the logo, plus contact lines only if the project has a real phone or email (otherwise use a one-line tagline or the main nav links). The right side carries the legal links, a divider, and socials with the © line. Never invent contact details.
- **Page composition**, in source order:
  1. Header
  2. Hero slab: two-weight statement over 16:9 media at radius 30, then a trio of icon tiles, then centred CTAs, then a logo marquee that runs edge to edge inside the slab
  3. Centred heading, then a dark media card with tabs
  4. Centred heading and lede, then a product slab: pill tabs, then a grey card, then a flow of white sub-cards joined by pulse connectors, then a centred CTA
  5. Dark section (`data-e-dark`): split heading, then a portrait reel
  6. Split: a media slab next to a white slab
  7. Steps: 01 02 03
  8. Contact slab: intro left, form right
  9. Charcoal footer
  Only the hero and contact are required. Pick the rest to fit the content.
- **Breakpoints.** 991px (forms and flows stack), 767px (phone layout, burger menu), 479px (mobile line heights).

## 5. Components

`references/components.css` defines all of these, and `example.html` / `example-app.html` show them in use.

| Class | What |
|---|---|
| `.e-page` | Opt-in root (on `<body>` or the app root): page colour, font, body type, background crossfade |
| `.e-shell`, `.e-container`, `.e-section`, `.e-main` | Layout. `.e-main` wraps everything before the footer, which enables the curtain reveal |
| `.e-slab` (`--roomy`, `--flush`, `--dark`), `.e-slabs` | White slabs, and a row of slabs 8px apart |
| `.e-head`, `.e-head--wide`, `.e-head-split` | Section headings (never with an eyebrow) |
| `.e-header` (`__bar`, `__menu`, `__nav`, `__link`, `__actions`), `.e-header--on-media`, `.e-burger`, `.e-logo` | Header |
| `.e-btn` (`__label > span`, `__icon > __arrow > svg×2`) + `--secondary`, `--tertiary`, `--sm`, `--block`; `.e-actions`; `.e-icon-btn` (`--ghost`) | Buttons. The arrow needs **two** identical SVGs so it can swap |
| `.e-tile` (`--l`, `--xl`, `--white`) | Icon tiles: teal with a white glyph, or white with an orange glyph on grey |
| `.e-chips`, `.e-chip` (`--teal`) | 26px charcoal uppercase tags |
| `.e-hero` (`__slab`, `__stage`, `__title`, `__media-wrap`, `__media`, `__intro`, `__lede`), `.e-statement` | Slab hero: media variant or intro variant (§4) |
| `.e-hero-media` (`__bg`, `__top`, `__bottom`) + `.e-crumbs` | Full-bleed media hero for subpages: white H1, lede and secondary button at the bottom |
| `.e-trio` (`__item`, `__text`) | Three centred features with icon tiles |
| `.e-marquee` (`__track`, `--bleed`), `.e-logo-card` | Auto-scrolling logo strip in grey cards with a 24px radius |
| `.e-reel` (`__item`) | Portrait media cards (380×676, radius 24) spaced 5px apart, bleeding off both edges |
| `.e-mediacard` (`__panel`, `__bg`, `__box`, `__tabs`, `__tab`), `.e-progress` | Dark 660px media card with a radius of 40, a white info box, and uppercase tabs with a sky progress line |
| `.e-tabs__list`, `.e-tab` (`__name`, `__note`), `.e-tabpanel` | Pill tabs: ink at 60%. Selected tab = orange on a 5% orange tint |
| `.e-card`, `.e-card__head`, `.e-subcard` (`__media`, `__title`, `__text`), `.e-list`, `.e-stat__num/__label` | Grey card inside a slab, and a white sub-card with a `#eee` stroke inside that |
| `.e-flow`, `.e-pulse` (`__line`, `__dot`, `__track`, `__dash`) | Sub-cards joined by animated teal connectors |
| `.e-split` (`__media`, `__body`, `__text`) | Media slab next to a white slab |
| `.e-steps`, `.e-step`, `.e-step__content` | Clash numerals, then a gradient line with dots, then a white tile, an H3 and body |
| `.e-form`, `.e-field` (`__input`, `__label`, `__msg`, `.is-error`), `.e-req`, `.e-check`, `.e-switch` | Fields 92px tall with the label inside the top edge. The checkbox and switch turn orange when on |
| `.e-contact` (`__intro`) | Contact slab layout |
| `.e-acc` (`<details>`), `.e-acc__body` | Accordion. The open label is orange with a rotated chevron. It is the phone form of tab sets |
| `.e-table` (`-wrap`, `.e-n`), `.e-app` (`__nav`, `__link`, `__main`), `.e-notice` (`--error`), `.e-tip`, `.e-modal` (`__body`, `__close`) | Data and app UI. These are extensions normalised to the system (see below) |
| `.e-plans`, `.e-plan` (with `.e-card`; `__top`, `__price`) | Pricing tiers (extension) |
| `.e-quote` (`__text`, `__by`, `__avatar`, `__name`, `__role`) | Testimonial in a white slab (extension) |
| `.e-logo` (`__word`), `--e-c-brand` | Wordmark and mark. Brand colour goes on the mark only (`style="color:var(--e-c-brand)"`) |
| `.e-footer` (`__grid`, `__left`, `__contact`, `__label`, `__right`, `__col`, `__divider`, `__rights`) | Charcoal footer with column dividers in white at 20% |
| `.e-link-grow`, `.e-link`, `.e-prose` | Underline that grows from the left on hover; underlined inline link; styles for raw CMS HTML |
| `.e-ph`, `--teal`, `--warm`, `--dark`, `--angular` | Placeholder media for **examples and drafts only** |

**Extensions** (patterns the source doesn't have, kept consistent with it):
- **App shell (`.e-app`).**
  - The grey page shows as an 8px frame around white slabs.
  - Left nav links use pill-tab styling: ink at 60%, with the selected link orange on an orange tint.
  - The main area is a stack of slabs 8px apart. Never put sidebars or toolbars on coloured backgrounds.
- **Tables.**
  - They live inside a slab. Header cells use the 12px uppercase control style at 60% ink.
  - Rows have 20px padding, `#eee` dividers, and a grey background on hover. The first column is ink. Numbers use tabular figures and align right. Status is shown with a chip.
- **KPIs.** A Clash numeral (`.e-stat__num`) with a body label underneath, inside a grey card or a sub-card.
- **Selects.** Use `.e-field__input` on the `<select>` itself; it gets a chevron.
- **Toggles.** `.e-switch`, orange when on.
- **Modals.** A `<dialog class="e-modal">` with a 40px radius, white, over a backdrop of ink at 50% with a 4px blur. Close it with a ghost icon button.
- **Alerts.** `.e-notice`: a grey box with a 20px radius. Errors switch the stroke to `#ff2b2b`. Never use coloured alert backgrounds.
- **Icons.** Solid, simple 20px glyphs inside tiles. Bare icons elsewhere are 16–20px in `currentColor`. Never use emoji.
- **Empty states.** A centred H4, a body line, and one cyan CTA.
- **Pricing (`.e-plans`).** Grey `.e-card.e-plan` tiers sit inside one white slab.
  - Each tier: name (`.e-h4`), then the price (`.e-num-l`, or `.e-h2` for words) with its unit (`.e-body`), then features (`.e-list`, which turns white inside the grey card), then a button.
  - The featured tier gets a charcoal `.e-chip` ("Most popular") in `__top`, and is the **only tier with the cyan CTA**. The others use `--secondary` or `--tertiary`.
  - Never scale, raise, outline or colour a tier.
- **Testimonials (`.e-quote`).** One quote per white slab: `.e-quote__text` at H3 size in ink, sentence case, with curly quotes in the text and no decorative quote glyph. Attribution follows: name in ink, role at 60% ink, with an optional 48px round photo. Several quotes go in a `.e-marquee` of slabs, never a carousel with dots.
- **Signup / newsletter / CTA bands.** These become a white `.e-contact` slab (intro left, one field and a cyan button right), never a dark or gradient band. The footer is already the dark moment, and two dark blocks must never touch.

## 6. Motion

`references/motion.js` is a classic script with no dependencies. Load it with `defer`; it works on `file://`. It reads data attributes, and its header comment lists the exact GSAP, SplitText, ScrollTrigger and Lenis parameters the source uses, for projects that already ship GSAP.

| Effect | How | Values |
|---|---|---|
| Heading reveal | `data-e-split` on H1/H2 | Each word moves from 150% below to 0 inside a mask, over .5s with `power2.out` easing, starting .1s in, staggered across .4s. It fires when the heading is 40px above the viewport bottom |
| Entrance | `data-e-animate="fade-up"` (+ `data-e-delay`) | y 60px → 0 and opacity 0 → 1 over .8s with `power2.out`. `fade-in`: 1s. `slide-left` / `slide-right`: x ±100px over .9s |
| Dark page | `data-e-dark` on a section | The page goes charcoal while the section's top is above 30% of the viewport and its bottom below 55%. Background crossfades over .35s |
| Footer curtain | `.e-main` + `.e-footer` | The footer is `position: sticky; bottom: 0` under `.e-main` (on desktop, when the viewport is at least 700px tall). The page goes dark as the footer is revealed |
| Hero media | `data-e-hero-expand` | The media widens to the slab edges, scrubbed to scroll with about .5s of smoothing |
| Header | `.e-header` | `.is-scrolled` after 1px. Hides on scroll down, returns on scroll up (`transform .5s ease`) |
| Logo strip and reel | `data-e-marquee` (+ `data-e-speed`, px/s) | A linear loop at about 30px/s that pauses on hover |
| Tabs | `data-e-tabs` (+ `data-e-autoplay` ms) | Arrow-key navigation. With autoplay, a sky line fills under the active tab (2px, linear), then the next tab starts |
| Button | CSS | Label rolls up and arrow swaps over .3s with `ease`. Background swaps over .3s |
| Links | `.e-link-grow` | A 1px underline grows from the left over .5s, and retracts to the right |
| Tab panel, menu, modal | CSS | `fade-up-min`: 1rem up and opacity in, over .5s |

- Nothing bounces, scales or parallaxes. The only scrubbed effect is the hero media.
- Respect `prefers-reduced-motion`: the script skips everything and the CSS turns animations off.
- Content is fully visible without JS, because hidden states are gated behind `.e-motion`, which the script adds.
- **In a SPA:**
  - Import the script once, then call `window.EmbodiedMotion.init(containerEl)` after each route change or mount (`useEffect`, `onMounted`, `onMount`).
  - `init` is idempotent. The header, dark-page and hero-expand logic is one global controller that re-queries the DOM on every scroll tick, so repeated inits never stack handlers.
  - **Render split headings yourself**: `.e-word > .e-word__in` spans with `--e-wd` delays, plus `aria-label` and `data-e-split data-e-split-done` on the heading. The script then only observes them and never rewrites text nodes the framework owns.
  - Keep scroll classes (`is-scrolled`, `is-hidden`) out of the framework's `className`, and manage `is-open` in state.

## 7. Imagery

- **Photography** shows real working environments in natural light: workshops, labs, factory floors and offices. People and machines appear together at human scale. Colour is soft and slightly desaturated, with pale backgrounds.
- Product shots are clean and high-key, with the object large in frame.
- **Treatments:**
  - Media always sits in rounded containers (radius 30 inside slabs, 40 when it is its own slab, 24 for reel cards).
  - Use `object-fit: cover`.
  - Text on media is white, over a dark gradient scrim or a bottom gradient foot (`--e-gr-media-foot`).
  - Video is muted, looping and plays inline.
- Never use stock-smile photos, illustrations, 3D blobs, or gradient-mesh backgrounds as content. The angular gradient token (`--e-gr-angular`) is only for small decorative fills.
- **No imagery?** Use `.e-ph*` placeholders in drafts only. For shipped work, use the project's real images, or replace media slabs with white slabs that hold a statement or numbers.

## 8. Copy voice

- **Headings:** short, plain and concrete, often a place or an outcome. "Where Loomwork runs today", "How a rollout works", "Built by a small team". Sentence case with no trailing period. The hero statement *does* end in a period on its strong line.
- **Hero statement:** a punchy strong line ("Hands for the hard part.") and a calm, light line that explains it ("Automation that fits your floor").
- **Body:** one to three short sentences, with fragments allowed ("No new conveyors, no cages."). Use "we/you", concrete nouns, no hype words and no superlatives. One light, playful line per page at most.
- **Steps:** zero-padded numbers (01 02 03), each with a two- or three-word title ("Site visit", "Four-week pilot") and one or two sentences.
- **Buttons:** short verb phrases ("Book a site visit", "Talk to an engineer", "Meet the team"). The CSS uppercases them, so write them in sentence case in the markup.
- **Chips:** one or two nouns ("Kitting", "Packing").
- Keep the project's real facts. Never invent figures, partners or quotes.

## 9. Refactor workflow

1. **Audit** the existing UI. List its colours, fonts and weights, radii, shadows, button types, section and screen types, form controls, tables, icon set, motion library and dark mode.
2. **Install.**
   - Add the two font links and `references/tokens.css` and `components.css`, or translate the tokens into the project's system (CSS variables, Tailwind theme, CSS-in-JS theme).
   - Put `.e-page` on `<body>` or the app root. Load `motion.js` with `defer` at the end of `<body>`.
   - In React, use `className`, and call `EmbodiedMotion.init(ref.current)` in a `useEffect`.
3. **Map old → new:**

| Existing | Becomes |
|---|---|
| Brand-coloured or gradient section backgrounds | Grey page plus white slabs. For a dark section, add `data-e-dark` |
| Cards with shadows or borders | Grey `.e-card` inside a white slab, or a white `.e-subcard` (`#eee` stroke) inside a grey card. Shadows are removed |
| Any radius | The concentric scale in §1.2, chosen by nesting depth |
| Bold headings (600–800) | Weight 400 (H2 to H5) or 500 (H1), with negative tracking |
| Eyebrow, kicker or overline labels | **Deleted**, with their information folded into the heading or lede |
| Primary button | Cyan pill with arrow circle (`.e-btn`). One per view region |
| Secondary or outline button | `.e-btn--secondary` (slate) or `--tertiary` (outline) |
| Nav CTA | `.e-btn--sm` pill plus optional `.e-icon-btn` |
| Feature grid with icons | `.e-trio`, or sub-cards with teal `.e-tile--xl` |
| Badges, tags, status pills | `.e-chip` |
| Active tab, segmented control, selected nav item | Orange on a 5% orange tint, with a 40px pill radius |
| Text inputs, selects, textareas | `.e-field` with the label inside |
| Checkbox / switch | `.e-check` / `.e-switch` (orange when on) |
| Stats / KPIs | Clash `.e-stat__num` with a body label |
| Numbered process | `.e-steps` |
| Partner / customer logos | `.e-marquee` of `.e-logo-card` items |
| Testimonial | `.e-quote` in a white slab |
| Pricing tiers | `.e-plans` (see Extensions): featured tier marked with a chip and the only cyan CTA |
| Newsletter / signup / dark CTA band | White `.e-contact` slab with one field |
| FAQ | `.e-acc` accordions inside a white slab |
| Hero with no real imagery | `.e-hero__intro` alone (no placeholder media) |
| Footer | Charcoal `.e-footer` with the curtain reveal |
| Existing motion library | Keep it if it is GSAP, and use the parameters in the `motion.js` header. Otherwise replace it with `motion.js` |
| Existing dark mode | `data-e-theme="dark"` on `<html>` |

4. **Compose** using §4's order. Alternate grey-page headings with slabs. Never place two dark sections next to each other.
5. **Verify by rendering.**
   - Use headless Chrome at 1440px and 390px, and wait for `document.fonts.ready`. Check that `document.documentElement.scrollWidth === innerWidth` at 390px.
   - Full-page screenshots never show the sticky footer; it looks missing even when it works. Check it, and the dark crossfade, with **viewport** screenshots after scrolling to the dark section and to the bottom.
   - Check the hover state of the primary button.
   - Load with JS disabled and with reduced motion: everything must be visible. Compare against `example.html`, then run the checklist.

**Tailwind (v4 `@theme`; for v3 put the same keys under `theme.extend`)**
```css
@theme {
  --color-page: #f5f4f2; --color-ink: #0c0c0c; --color-cyan: #74e4ff; --color-cyan-hover: #55deff;
  --color-sky: #74d5ff; --color-teal: #2584ad; --color-orange: #fa512e; --color-slate: #546164;
  --color-charcoal: #181a1b; --color-stroke: #eeeeee;
  --font-sans: "Satoshi", "Figtree", Arial, sans-serif; --font-num: "Clash Display", "Sora", sans-serif;
  --radius-slab: 2.5rem; --radius-media: 1.875rem; --radius-card: 1.5rem; --radius-field: 1.25rem; --radius-tile: .875rem; --radius-chip: .5rem;
  --shadow-cta: 0 .125rem .625rem rgb(47 112 130 / .12);
}
```
- Body: `bg-page font-sans font-medium text-ink/70`.
- Slab: `bg-white rounded-[24px] lg:rounded-slab p-4 lg:p-7 lg:pb-12`.
- H2: `text-[36px] lg:text-[52px] font-normal leading-[.96] tracking-[-.05em] text-ink`.
- Button: `inline-flex items-center gap-3 h-[58px] pl-6 pr-2 rounded-full bg-cyan hover:bg-cyan-hover text-ink uppercase tracking-[.02em] font-medium shadow-cta`, with the icon circle `size-[42px] rounded-full bg-ink text-white grid place-items-center`.
- Selected tab: `bg-orange/5 text-orange rounded-slab`.
- Chip: `h-[26px] px-2 rounded-chip bg-charcoal text-white text-xs uppercase font-medium tracking-[.5px]`.
- Field: `h-[92px] w-full rounded-field bg-page border border-stroke px-4 pt-8 pb-8 text-xl` with an absolute label `top-4 left-4 text-xs uppercase font-medium`.
- For motion, keep the `data-e-*` attributes and load `motion.js`.

## 10. Checklist (reject the refactor if any item fails)

- [ ] No Embodied AI name, logo, product names, footage or copy. The project's own brand is used.
- [ ] **No eyebrow, kicker or overline labels above headings**, including none carried over from the old UI.
- [ ] The page is `#f5f4f2`, content sits in white slabs with a 40px radius (24px on phones) 8px from the edge, and radii step down with nesting.
- [ ] Only Satoshi, plus Clash Display for numerals. Headings are 400 (H1 500), sentence case, with negative tracking. Body is 500 at 70% ink. Uppercase appears only on controls.
- [ ] Colour roles hold: cyan is used only for primary actions, teal only for tiles and dots, orange only for selected state and required marks, sky only for progress and on-dark accents.
- [ ] No shadows except the CTA shadow (and menus and dialogs). No gradient buttons. No tinted section backgrounds.
- [ ] Primary buttons are 58px cyan pills with the black arrow circle, and the label roll and arrow swap work on hover.
- [ ] Fields are 92px tall with the label inside the top edge, and focus shows `#2265ad`.
- [ ] There is a dark moment (a `data-e-dark` section or the footer curtain), and the charcoal footer is revealed under the last slab.
- [ ] Type floors hold at every width: body at least 14px, small meta at least 12px, chips and labels at least 11px. The root font-size hack is not used.
- [ ] No `.e-ph*` placeholders in shipped output. Real imagery is used, or the media-free variant is.
- [ ] At 390px there is no horizontal scroll, the burger menu works, and the hero statement moves above the media.
- [ ] Content is visible without JS and with reduced motion. Focus rings are visible.
- [ ] Copy is short and concrete, with no hype and no invented facts.
