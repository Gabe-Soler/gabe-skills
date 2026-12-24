---
name: genesis-style
description: Apply the design language of genesis.ai (Genesis AI, the robotics lab) to any artifact — website, landing page, slide deck, poster, social tile, report/one-pager, dashboard, email, or a .pptx/Keynote/Figma file. The look is a quiet, lab-precise "instrument panel": content lives in large 16px-radius cards (warm off-white #f6f6f4, pale mist #dee8eb, deep navy #1a1d34, or full-bleed media) inset on a white page; tiny 14×1px registration ticks mark the thirds of every card; type is small and calm (32px regular grotesk headlines with tight -0.05em tracking in navy, 14px grey body) paired with a 10px medium monospace for labels, timecodes and 24px-tall 6px-radius chip buttons; near-monochrome, no shadows, generous emptiness. Use when the user invokes /genesis-style, asks for something "like genesis.ai", "Genesis AI style", "in the Genesis look", a "robotics lab / deep-tech research" aesthetic, or wants this language applied to existing HTML, React, Vue, Svelte, Tailwind, CSS, or a deck/poster/document.
---

# Genesis Style

This design language was measured from the live genesis.ai homepage in Oct 2026, rendered at 1440px and 390px. It comes from the site's computed styles and stylesheets. The page reads as **a research instrument's panel**:

- Every block of content sits in a big rounded card on white.
- Small dashes mark the card's grid like registration marks.
- Text is small and quiet, and most of each card is left empty.
- Two type voices do all the work: a grotesk speaks, and a monospace labels.

The system is defined in a scale unit (`--g-u`), so it applies to any format: web, slides, posters, print, and native tools. Section 9 has a recipe for each format.

## 0. Brand boundary (always)

Copy the **visual system**, not the brand. Never use these in the output:

- The Genesis or Genesis AI name, or the product and model names (Eno, GENE, Genesis World).
- The ring logo.
- Their robot footage or renders.
- Their copy.

Never make something that could pass as theirs. Use the project's own name, logo, and imagery. If the project has no logo, use the wordmark alone in 22u sans with a simple neutral mark, as in `example-web.html`. Don't use a ring.

## 1. The seven things that make it recognisable

1. **Cards on white.**
   - The page is white. All content sits in rounded cards (radius **16u**), inset **34u** from the page edge (14px on phones), with **40u** between cards.
   - There are four card skins: off-white `#f6f6f4` (the default), mist `#dee8eb` (mission, about, partners), navy `#1a1d34` (footer, dividers, closers), and full-bleed **media** (a photo or video fills the card, with white type on top).
   - No borders and no shadows.
2. **Registration ticks.**
   - A **14u × 1u dash** in ink sits above every text block, 14u above it (10px on phones).
   - A row of four ticks marks the **thirds** (columns 1, 5, and 9 of 12, plus the right edge) along the top and bottom of each card, and often across its middle.
   - This is the signature. Never omit it.
3. **Thirds grid.**
   - Inside each card is a 12-column grid with 22u padding and a 16u gap (4 columns, 18px padding and a 14px gap on phones).
   - Content is placed by thirds. Text takes one third, usually the first. Media takes thirds 2–3 or a single third. A full-width line is reserved for one mission statement.
4. **Small, calm type.**
   - The biggest headline on the site is only **32u**, set in a regular-weight grotesk (400) with tracking −0.05em, line height 1.02, and navy ink `#1a1d34`.
   - Body text is **14u grey** `#8a8a8a`. Scale comes from emptiness, not font size.
5. **The mono voice.**
   - **10u monospace, weight 500**, in sentence case (not uppercase), handles everything that labels, counts, or acts: eyebrows ("Capabilities", "About"), item numbers (01 02 03), item titles, timecodes (`00:01:28`), version tags (`MODEL-26.5`), table cells, footer links, and buttons.
6. **Chips, not buttons.**
   - Buttons are 24u tall with a 6u radius and 8u side padding, in 10u mono.
   - Variants: grey `#ebebeb` with navy text on light cards; dark `#282828` with white text on light media; white on dark media; `#cad4d9` on mist; glass (white at 20% with a 7px backdrop blur) on video.
   - On hover the right padding grows to 30u and a → fades in. Never use pills, and never use large buttons.
7. **Near-monochrome.**
   - The only colours are navy ink, greys, warm off-white, and pale mist.
   - Colour comes from **photography**: documentary footage of real environments, and high-key monochrome studio renders.
   - There is no accent hue.

## 2. Tokens

Copy `references/tokens.css`, or map its values into the project's token system. All sizes are `calc(N * var(--g-u))`, where 1u = 1px on the web.

| Token | Value | Use |
|---|---|---|
| `--g-page` | `#ffffff` | Page behind the cards |
| `--g-card` | `#f6f6f4` | Default card |
| `--g-card-mist` | `#dee8eb` | Mist card |
| `--g-card-navy` | `#1a1d34` | Navy card (footer, dividers) |
| `--g-ink` | `#1a1d34` | Headlines, card titles, ticks |
| `--g-ink-hard` | `#111516` | Type on light photos |
| `--g-mono-ink` | `#000` | Mono labels on light cards |
| `--g-text` | `#8a8a8a` | Body and descriptions |
| `--g-text-mist` | `#7c828f` | Body on mist |
| `--g-on-dark` | `#dee8eb` | Text on navy (faded version at 60%) |
| `--g-on-media` | `#fff` | Text on photos (faded version at 60% for timecodes) |
| `--g-rule` | `#cacaca` | Table and list hairlines |
| chips | `#ebebeb` / `#282828` / `#fff` / `#cad4d9` / `rgba(247,247,245,.2)` | See §1.6 |
| dark mode | page `#07070d`, card `#0e0f19`, mist `#10132a`, text `#c1c9cc`, ticks `#dee8eb` | Taken from the site's own dark scheme |

**Colour rules**
- Headlines are **navy, never black**. Mono labels are black, which is the one place pure black appears. Body text is grey. On media, all type is white, or `#111516` when the image is high-key.
- Never use gradients, tints, accent colours, or coloured buttons. If the project's brand colour must appear, use it only in imagery or as one chip fill, never in type or card backgrounds.
- Data visualisation uses navy `#1a1d34`, then `#7c828f`, `#cad4d9`, and `#dee8eb`. When a categorical series needs more than four values, use ordinal lightness steps of navy rather than new hues.

## 3. Typography

The originals are commercial fonts: **Scto Grotesk A** (Schick Toolbox; Regular for all display and body) and **Aeonik Mono** Medium (CoType). If the project licenses them, use them with the measured tracking (titles −0.05em, body −0.03em). Otherwise, load the free stand-ins. The token tracking is already tuned for them.
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400;14..32,500&family=Geist+Mono:wght@500&display=swap">
```
Avoid Inter Tight: −0.05em on top of its already-tight spacing collapses the headlines. The sans only ever uses weight **400**; 500 is allowed only for a bold run inside article text. The mono only ever uses **500**.

| Role | Size (desktop → phone) | Font | Line-height | Tracking | Colour |
|---|---|---|---|---|---|
| Card title (the "big" headline) | 32u → 22px | sans 400 | 1.02 → 1.08 | −.04em (Scto −.05) | ink |
| XXL (rare: a hero statement, slide dividers) | 40u | sans 400 | 1.02 | −.05em | ink |
| Statement (**off-site extension**: posters, covers) | 64u | sans 400 | 1.0 | −.055em | ink |
| Large (footer tagline, article body) | 18u | sans 400 | 1.12 | −.035em | ink |
| Body / description / nav | 14u → 13.5px | sans 400 | 1.12 | −.015em (Scto −.03) | grey |
| Mono: eyebrow, label, chip, cell, timecode | 10u | mono 500 | 1.18 | 0 | black / white |
| Key figure (**extension**: decks, reports) | 64u | sans 400 | 1.0 | −.06em | ink, with the unit as a small superscript |

Body text has a measure of about **330u** (one third). Headlines break by hand into two short lines ("Built for the / places it's needed."). Use `text-wrap: balance` on headings and `pretty` on paragraphs.

## 4. Layout

- **Page:** `padding: 0 34u` (14px on phones). Cards stack with a **40u** gap.
- **Card anatomy:** the card is a flex column of rows. The pattern is:
  1. Tick row
  2. Label row, sitting 14u under the ticks: eyebrow on the left, timecode or tag on the right
  3. Content row, which grows to fill the space
  4. A middle tick row, optional
  5. Bottom tick row
- **Padding:** each row is padded 22u. Large empty bands of 140–220u between a card's title row and its lower tick row are normal and intended.
- **Header:**
  - The logo spans the first third, about 26–36u tall.
  - Nav links are 14u grey with a 60u gap, right-aligned in columns 5–10. The last link (Contact) sits alone at the far right.
  - On phones: 58px top padding, the logo on the left, and a two-line burger on the right.
  - There is no bar background and no sticky chrome.
- **Hero:**
  - A media card 720u tall (16:9 on wide screens, 9:16 on phones).
  - The eyebrow ("Meet …") sits top-left and a timecode top-right.
  - The text block starts at the card's **vertical midpoint** in the first third: title, then a 14u ink paragraph, then two chips.
- **Split:** text in the first third, pushed toward the bottom; media across thirds 2–3 at radius 4u.
- **Trio:** three items on the thirds. Each has an image (radius 4u, about 3:2), then a grey mono number, a black mono title, and a 16u gap before a grey description.
- **Table:** column headers in mono, then rows with 20u padding and 1px `#cacaca` hairlines. Columns follow the thirds (the last third splits 3+1). A secondary line under a cell is grey mono. A small ▸ sits at the right end of each row. On hover, the other rows dim to 45%.
- **Footer:** a navy card. Logo in the first third, an 18u tagline in the second, mono links in the third (an email address at the far right). About 200u of empty space, then the © line and legal links in faded mono.

## 5. Components

`references/components.css` provides all of these. `references/example-web.html` shows them assembled.

| Class | What |
|---|---|
| `.g-site`, `.g-stack` | Page padding and card stack |
| `.g-card` + `--mist` `--navy` `--media` (+ `.g-light`, `.g-difference`) `--tall` `--169` | Card skins |
| `.g-row`, `.g-row--tight`, `.g-grow` | Card rows |
| `.g-grid`, `.g-t1/.g-t2/.g-t3`, `.g-t23`, `.g-t12`, `.g-t1-narrow`, `.g-t3a/.g-t3b`, `.g-full`, `.g-end` | Thirds placement |
| `.g-m-l/.g-m-r` | Keep a label pair on one line on phones |
| `.g-ticks` (four `<i class="g-tick">`), `.g-tick` | Registration ticks |
| `.g-eyebrow`/`.g-mono`, `.g-title`, `.g-xxl`, `.g-statement`, `.g-l`, `.g-body` (`--ink`), `.g-figure` | Type |
| `.g-chip` + `--dark` `--white` `--blue` `--glass`, `.g-arrow` | Buttons |
| `.g-feature`, `.g-img` | Trio item, nested media |
| `.g-table` (`.g-sub`) | Mono table |
| `.g-field` | Underline-only input (18u, 1px rule, no box) |
| `.g-link` | Grey → ink, with a 1px underline growing from the centre |
| `.g-reveal` + `.g-fade` (`--i`) | Reveal motion |
| `.g-canvas`, `.g-slide`, `.g-narrow` | Fixed formats |

Patterns the source doesn't have, normalised to the system:
- **Forms:** use underline-only fields. Answer choices are chips: glass on dark, grey on light, white when active. Submit is a chip.
- **Cards within cards:** never nest. Use thirds and ticks instead.
- **Icons:** avoid them. If unavoidable, use 1px-stroke line icons at 10–14u in ink.
- **Alerts and status:** use a mono label with a coloured 6u dot. This is the only place a functional colour appears.
- **Charts:**
  - Hairline axes only, with mono 10u tick labels and no gridlines.
  - Use the series colours from §2.
  - A chart sits in a third, or across thirds 2–3, with a tick and a mono label above it.
  - Load the `dataviz` skill for the method, and keep this palette.

## 6. Motion

- **Cards:** fade in from opacity 0 to 1 over `.6s ease-out` when they enter the viewport.
- **Text inside a card:** each item fades in over `.4s ease-out`. Delays start at **.6s** and add **.1s** per item (`--i`).
- **Ticks:** draw left to right with `scaleX(0→1)` over `.4s ease-in-out`, staggered by .1s.
- **Hover:** colour changes take `.35s ease-in-out`. Link underlines grow outward from the centre at 50% opacity. Chips widen and show an arrow.
- **Carousels:** slide with `.6s cubic-bezier(.33,1,.68,1)`.
- **Never** use slide-ups, scaling, parallax, or bounce.
- Respect `prefers-reduced-motion`, which `components.css` already handles. Content must stay visible without JS: the `.g-js` class gates the hidden states.

## 7. Imagery

- **Two kinds of image:**
  - High-key monochrome studio renders: soft-focus product forms on white-grey, very close up.
  - Documentary footage of real places (kitchens, labs, offices) in natural light, slightly desaturated.
- No illustration, 3D gradients, abstract blobs, or stock smiles.
- **Placement:**
  - Media cards are full-bleed with `object-fit: cover`.
  - Nested images use radius 4u.
  - Video gets a top-right timecode instead of a play button. Text sits directly on the footage. Use `mix-blend-mode: difference` (`.g-difference`) when the footage is busy.
- **No imagery?** The `.g-ph*` classes are soft greyscale placeholders for **examples and drafts only**. In shipped work, use the project's own photos, or swap media cards for off-white or mist cards.

## 8. Copy voice

- **Headlines:** short declarative sentences ending in a period, in sentence case. "Built for the places it's needed." "Designed to extend capability." "Have a hand in writing the future." A single proper noun is fine as an H1 ("Atlas").
- **Body:** one to three plain sentences. Concrete lists of places or things ("Factories, laboratories, hospitals, and homes."). Use "we/our", with an engineering tone and no hype.
- **Mono labels:** nouns of one or two words ("Capabilities", "Roles", "Location"). Numbers are zero-padded (01). Timecodes are `00:00:00`. Versions are `NAME-26.5` or `Name 1.0`.
- **Chips:** verb phrases in sentence case ("Learn more", "Join the waitlist", "View all open roles").
- **Taglines** use a parallel turn of phrase, like "Made by humans, for humans."
- No exclamation marks, emoji, or superlatives. Keep the project's real facts and never invent figures.

## 9. Applying it to each artifact type

The **same rules apply everywhere**: cards on white, ticks on the thirds, the sans and mono pairing, navy ink, chips, emptiness. Each format changes only `--g-u` and the canvas. Set `class="g-fixed"` on `<html>` for any fixed canvas. This turns off the phone breakpoints and auto dark mode.

| Format | Canvas | `--g-u` | Notes |
|---|---|---|---|
| Website / landing page | fluid | 1px | `example-web.html`. Breakpoint at 900px (4 columns, ticks at the edges only). |
| Slide deck (HTML) | 1920×1080 | 2px | `example-slides.html`. One card per slide (occasionally two stacked), inset 48px. |
| Slide deck (.pptx / Keynote / Google Slides) | 13.33×7.5in (960×540pt) | 1pt | Section 9b. |
| Poster / social 4:5 | 1080×1350 | 1.5px | `example-poster.html`. Media card on top, mist or off-white card below. |
| Square / story / banner | 1080×1080 / 1080×1920 / any | width ÷ 720 | Add `.g-narrow` on portrait canvases narrower than 720u to collapse the thirds. |
| Print poster (A-series) | e.g. A2 420×594mm | width ÷ 720 (A2 ≈ .583mm) | Use `@page{size:A2;margin:0}`. Keep the statement at 64u or less. |
| Report / one-pager / doc (A4, Letter) | 595×842pt | .75pt | Section 9c. |
| Dashboard / app UI | fluid | 1px | Cards are panels. Data in mono tables, figures in sans. |
| Email | 600px | 1px | Section 9d. |

**9a. Slide deck rules**
- **Every slide is one card.** Pick the skin from the content:
  - Media for the cover and for pictures.
  - Navy for section dividers and the closing slide.
  - Mist for the mission or for key figures.
  - Off-white for everything else.
- **Bottom chrome row** on every slide except the cover: brand (mono, faded) in the first third, section name in the second, `03 / 12` at the right. Ticks sit along the top.
- **Type at 1920:**
  - Card title 64px, body 28px, mono 20px.
  - The cover may use `.g-statement` (128px). Dividers use `.g-xxl` (80px).
  - Never go bigger. Express emphasis with emptiness.
- **Content limits:**
  - One idea per slide. A maximum of three items (one per third), or a table of three to five rows.
  - Key figures use `.g-figure`, one per third, each with a mono label underneath.
- **Print:** `@page{size:1920px 1080px;margin:0}`, one `.g-slide` per page.

**9b. Native decks (.pptx via python-pptx/pptxgenjs, Keynote, Google Slides, Figma)**
- Work in points with 1u = 1pt on a 960×540pt slide.
- **Card and padding:**
  - Slide background `#FFFFFF`.
  - The card is a rounded rectangle inset 24pt, with corner radius 16pt (in pptx, `adj = 16 / min(w,h)`), filled `#F6F6F4`, `#DEE8EB`, or `#1A1D34`, with no line and no shadow.
  - Inner padding 22pt.
- **Ticks:** 14×1pt rectangles filled `#1A1D34` (or white/`#DEE8EB` on dark), at x = card padding, ⅓, ⅔, and the right edge minus 14pt.
- **Fonts:**
  - Sans: Inter, falling back to Helvetica Neue or Arial. Mono: Geist Mono, falling back to JetBrains Mono or Menlo. Embed them, or tell the user which ones to install.
  - Title 32pt with character spacing −1.3pt. Body 14pt in `#8A8A8A`. Mono 10pt.
- **Chips:** rounded rectangles 24pt tall with a 6pt radius, mono 10pt text, and 8pt side insets.
- **Images:** cropped to fill, with 4pt corners when nested inside a card.
- If the `pptx` skill is in use, apply these values through it.

**9c. Documents and reports (print or PDF)**
- **Page:** white, with a 34u margin.
- **Cover:** one media or mist card filling about 60% of the page, with the statement in the lower card.
- **Section heading:** a tick, then a mono section number and label ("02 · Results"), then a 32u title.
- **Body text:**
  - Prose in 14u grey with an 18u Large lead paragraph. Article body can use 18u Large in grey with 1.32 line height (the site's article style), with `#1a1d34` 500 for bold.
  - Body columns run one or two thirds wide.
- **Callouts:** off-white or mist cards.
- **Tables:** `.g-table`.
- **Footer:** page numbers in mono at the bottom right, `04 / 18`.
- **Pagination:** avoid page breaks inside cards (`break-inside: avoid`).

**9d. Email**
- Use table-based layout, 600px wide, with the cards as `<td>`s using `border-radius:16px` (Outlook degrades them to square, which is acceptable).
- Mono labels come from `Menlo, Consolas, monospace` because web fonts aren't reliable in email. Sans: `Inter, Helvetica, Arial`.
- Make ticks with `<div style="width:14px;height:1px;background:#1a1d34">`.
- Make chips with bulletproof `<a>` tags styled like `.g-chip`.

## 10. Workflow

1. **Identify the artifact type.**
   - Pick the canvas and `--g-u` from §9.
   - For an existing project, audit its colours, fonts, weights, radii, shadows, buttons, and section types.
2. **Install the system.** Load the fonts and include `tokens.css` and `components.css`, or translate the values for native tools (§9b–9d). Set the body to 14u grey, the headings to navy 400, and the page to white.
3. **Map old → new:**
   - **Colour:** drop brand hues and gradients. The primary colour survives only in imagery, or at most in one chip.
   - **Surfaces:** every section becomes a card. Remove all shadows. Images get 4u corners inside cards and none when full-bleed.
   - **Weights and headings:** every bold above 500 becomes 400. Big hero type becomes a 32–40u title. Eyebrows, labels, buttons, and metadata become 10u mono.
   - **Buttons:** become chips. Pills and big CTAs are removed.
   - **Grids:** card grids and feature grids become thirds trios or mono tables.
4. **Compose** (for a page):
   1. Header
   2. Hero media card
   3. Split card
   4. Trio card
   5. Media card
   6. Mist statement card
   7. Table card
   8. Navy footer
   Alternate skins so two media or two navy cards never touch.
5. **Add ticks to every card**: top, bottom, and under the label row. Put a tick above every text block.
6. **Verify by rendering.**
   - Web: render at 1440px and 390px, and check `scrollWidth === innerWidth`.
   - Fixed formats: render at their exact canvas size.
   - Use headless Chrome (`--screenshot`, or Puppeteer with `fullPage`). Compare against the matching `example-*.html` and run the checklist.

**Tailwind mapping**
```js
theme: { extend: {
  colors: { page:'#fff', card:{DEFAULT:'#f6f6f4', mist:'#dee8eb', navy:'#1a1d34'}, ink:{DEFAULT:'#1a1d34', hard:'#111516'},
            grey:{DEFAULT:'#8a8a8a', mist:'#7c828f'}, rule:'#cacaca', chip:{DEFAULT:'#ebebeb', dark:'#282828', blue:'#cad4d9'} },
  fontFamily: { sans:['"Scto Grotesk A"','Inter','Helvetica Neue','Arial','sans-serif'], mono:['"Aeonik Mono"','"Geist Mono"','ui-monospace','monospace'] },
  fontSize: { mono:['10px','1.18'], body:['14px','1.12'], l:['18px','1.12'], title:['32px','1.02'], xxl:['40px','1.02'] },
  letterSpacing: { title:'-.04em', body:'-.015em' },
  borderRadius: { card:'16px', media:'4px', chip:'6px' },
  spacing: { site:'34px', card:'22px', stack:'40px', tick:'14px' },
}}
```
- Card: `rounded-card bg-card overflow-hidden`. Grid: `grid grid-cols-4 md:grid-cols-12 gap-x-[14px] md:gap-x-4 px-[18px] md:px-card`.
- Tick: `block w-[14px] h-px bg-ink mb-[10px] md:mb-tick`.
- Chip: `inline-flex items-center h-6 px-2 rounded-chip bg-chip font-mono text-mono text-ink hover:pr-[30px] transition-[padding,color,background-color] duration-[350ms]`.

## 11. Checklist (reject the output if any item fails)

- [ ] No Genesis name, product names, ring logo, footage, or copy. The project's own brand is used.
- [ ] Page is white, and every piece of content sits in a 16u-radius card with 40u between cards.
- [ ] Ticks (14×1u) sit on the thirds at the top and bottom of each card, and above every text block.
- [ ] Only the sans at 400 and the mono at 500 appear. Headlines are navy, at most 40u (64u on posters and covers only), with negative tracking.
- [ ] Mono 10u is used for every label, number, timecode, table cell, and button, in sentence case.
- [ ] Buttons are 24u chips with a 6u radius. No pills, no large CTAs.
- [ ] No shadows, gradients (except in photos and placeholders), or accent hues.
- [ ] Text blocks stay within one third (~330u measure). Large empty bands are kept, not filled.
- [ ] Copy uses short declarative sentences with periods and no hype. No invented figures.
- [ ] Web: no horizontal scroll at 390px, 4-column fallback works, and the reveal respects reduced motion with content visible without JS.
- [ ] Fixed formats: rendered at exact canvas size, `g-fixed` set, nothing clipped, and the chrome row (brand · section · page) is on every slide.
