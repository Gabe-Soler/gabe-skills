---
name: gsdesign
description: Refactor or build web UI in the "GSDesign" language (derived from citypin.pages.dev) — a calm, editorial, product-landing style with light-weight Manrope display type, Inter body text, pill-shaped controls, soft grey 24px-radius cards, a cream-to-white hero gradient, one saturated blue accent, and generous vertical rhythm. Use when the user invokes /gsdesign, asks to restyle/refactor a site or component "in GSDesign" or "like CityPin", or wants a clean, minimal, Apple/Linear-adjacent landing-page look applied to existing HTML, React, Vue, Svelte, Tailwind, or CSS.
---

# GSDesign

A design language for quiet, confident product pages. Its character comes from **restraint**: big light headlines, lots of air, rounded grey surfaces, and exactly one accent colour used only for the primary action.

When applying it to an existing site, keep the site's content and information architecture. Change the visual system (tokens, type, components, spacing) and tighten the copy only where the rules below say to.

## 1. The five things that make it recognisable

If you only do five things, do these:

1. **Light display type with tight tracking.** Headlines use Manrope at weight **300–400**, negative letter-spacing (`-.02em` to `-.04em`), line-height ~1.0–1.1. Never bold headlines.
2. **Everything interactive is a pill.** Buttons, nav links, tags, and text inputs use `border-radius: 100px`.
3. **Soft grey cards, no borders or shadows.** `background: #f7f7f7; border-radius: 24px; padding: 24px`. Separate things with background tone, not lines or shadows.
4. **One accent.** Blue `#0098f6` appears only on the primary CTA and focus rings. Everything else is ink, grey, or white.
5. **Section headlines end with a period, paired with a tag.** For example "How it works." sits left and a pill tag ("Three steps") sits right on the same row.

## 2. Tokens

Copy `references/tokens.css` into the project, or map it to the project's token system (Tailwind config, CSS-in-JS theme, etc.). Summary:

| Token | Value | Use |
|---|---|---|
| `--gs-ink` | `#12110d` | Headlines, primary text, brand (a warm near-black, never pure `#000`) |
| `--gs-text` | `#4a4a4a` | Body paragraphs and card text |
| `--gs-muted` | `#434343` | Nav links and tag text |
| `--gs-grey` | `#6b6b6b` | Subheads, meta, labels, footer, stat labels |
| `--gs-placeholder` | `#a3a3a3` | Input placeholders |
| `--gs-line` | `#e5e5e5` | Hairlines, ghost-button and input borders |
| `--gs-line-soft` | `#ececec` | Dividers inside cards |
| `--gs-line-hover` | `#c4c4c4` | Ghost-button border on hover |
| `--gs-card` | `#f7f7f7` | Card surface |
| `--gs-segment` | `#f2f2f2` | Segmented nav track |
| `--gs-media` | `#e9e9e9` | Image placeholder |
| `--gs-cream` | `#faf6ef` | Top of the hero gradient |
| `--gs-cream-end` | `#fdfaf5` | Bottom of the hero gradient |
| `--gs-accent` | `#0098f6` | Primary CTA, focus |
| `--gs-accent-hover` | `#0086dc` | Primary CTA hover |
| `--gs-accent-ring` | `rgba(0,152,246,.16)` | 3px focus ring |
| `--gs-highlight` | `#fd9d24` | Rare inline highlight (e.g. a code/number prefix in a card heading) |

**Colour rules**
- Page background is white. The hero is the only coloured band: `linear-gradient(180deg, cream 0%, cream 42%, cream-end 100%)` that fades toward white.
- Orange is for small inline emphasis inside headings only, at most one span per card. It never goes on buttons or backgrounds.
- No gradients anywhere except the hero and edge fades over media.
- Dark mode is not part of the source. If a project needs it, invert the surfaces (bg `#0e0e0c`, card `#1a1a18`, line `#2a2a28`, ink `#f4f2ed`, grey `#9a9a96`) and keep the same accent.

## 3. Typography

Load both families:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Manrope:wght@300;400;500&display=swap">
```
- **Manrope**: display type only (brand, h1, h2, card titles, big numbers, statements).
- **Inter**: everything else. Base size 16px, weight 400, line-height 1.5.
- Only weights 300, 400, and 500 exist in this system. **No 600/700.** Emphasis comes from size and colour, not weight.

| Role | Family | Size | Weight | Line-height | Tracking |
|---|---|---|---|---|---|
| H1 (hero) | Manrope | `clamp(34px, 6.6vw, 64px)` | 400 | 1 | -.04em |
| H2 (section) | Manrope | `clamp(28px, 4.8vw, 40px)` | 300 | 1.08 | -.02em |
| Statement (pull-quote) | Manrope | `clamp(26px, 4.4vw, 40px)` | 300 | 1.1 | -.02em |
| Stat number | Manrope | `clamp(30px, 4.6vw, 44px)` | 300 | 1 | -.03em |
| Step number | Manrope | 40px | 300 | 1 | -.03em |
| Large card title | Manrope | `clamp(21px, 3.4vw, 32px)` | 500 | 1.15 | -.02em |
| Card heading | Manrope | 20px | 500 | — | -.02em |
| Brand wordmark | Manrope | 20px (18px on phones) | 500 | — | -.02em |
| Hero sub / long body | Inter | `clamp(16px, 2.2vw, 18px)` | 400 | 1.5 / 1.62 | 0 |
| Card text | Inter | 15px | 400 | 1.5 | 0 |
| UI (buttons, nav, tags, meta, labels) | Inter | 14px | 400–500 | 1 for buttons | 0 |
| Fine print (footer, control hints) | Inter | 13px | 400 | — | 0 |

Measure: H1 max-width about 660px, hero sub about 620px, both centred.

## 4. Layout & spacing

- **Container:** `max-width: 1040px; margin: 0 auto; padding-inline: max(20px, env(safe-area-inset-left/right))`.
- **Section rhythm:** each section has `padding-top: clamp(64px, 10vw, 120px)`. Sections have no bottom padding, so the next section's top padding does the spacing.
- **Hero:** `padding-top: clamp(44px, 7vw, 92px)`, `padding-bottom: clamp(26px, 5vw, 58px)`, centred text. The H1 has 22px below it, and the buttons sit `clamp(24px, 3.4vw, 34px)` below the sub.
- **Head row:** `display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px; margin-bottom: clamp(22px, 3.2vw, 36px)`.
- **Grids:** 2-up and 3-up with `gap: 16px`. Vertical card stacks also use 16px gaps.
- **Two-column statement:** `grid 1fr 1fr; gap: clamp(24px, 5vw, 64px); align-items:start`, with a light Manrope statement on the left and Inter body on the right.
- **Stats row:** 4 columns, `gap: 18px`, `border-top: 1px solid line`, `padding-top: 30px`, `margin-top: 34px`.
- Fluid sizes use `clamp()` throughout, which keeps breakpoints to a minimum.

**Breakpoints**
- `≤900px`: hide the centre segmented nav.
- `≤760px`: all grids and the two-column layout go to 1 column, and stats go to 2 columns.
- `≤460px`: pills get `padding: 11px 14px; font-size: 13px`, cards get `padding: 18px; radius: 20px`, and the brand shrinks to 18px.

## 5. Components

Full CSS is in `references/components.css` and markup is in `references/example.html`.

**Nav.** Sticky, white, 14px vertical padding, three zones:
- left: brand (pin/logo icon at 19px + Manrope 500 wordmark, gap 7px)
- centre: segmented link track (`bg #f2f2f2`, pill, `padding 5px`, `gap 2px`). Links are `14px #434343`, `padding 7px 13px`, and turn white pill + ink on hover.
- right: a ghost pill (secondary) and a primary pill, `gap 8px`.

**Pill button.** Inter 14/500, line-height 1, `padding: 12px 19px`, radius 100px, 1px border, `transition: background .15s, border-color .15s`.
- Primary: accent bg and border, white text, darker accent on hover.
- Ghost: white bg, `line` border, ink text, border goes to `#c4c4c4` on hover.
- Always use one primary and at most one ghost per group, with `gap: 10px`.

**Tag.** A non-interactive pill with Inter 14px `#434343`, white bg, `line` border, and `padding 10px 17px`. It sits beside section titles as a short summary ("Free · no account", "GeoJSON · CSV").

**Card.** `#f7f7f7`, radius 24px, padding 24px. No border and no shadow. Contents:
- optional light number (step) or media image (`aspect-ratio 16/7; radius 16px; object-fit: cover`)
- heading (Manrope 500, `margin: 16px 0 6px`; for a large title use `margin 20px 0 6px`)
- text (Inter 15px `#4a4a4a`) or meta (14px grey)

**Input.** A pill with `padding 13px 18px`, 16px text (prevents iOS zoom), 1px `line` border, and white bg. On focus the border becomes accent and gets `box-shadow: 0 0 0 3px accent-ring`. The label above it is 14px grey with 10px margin. The submit button sits inline as a primary pill.

**Stat.** A big light Manrope number over a 14px grey label (8px gap).

**Footer.** White, top padding same as a section, `border-top: 1px line` on the container, and 13px grey text split into two flex groups with `justify-content: space-between`.

**Modals/dialogs** (the source is inconsistent here, so normalise to this): white, radius 24px, padding 24px, a single soft shadow `0 24px 60px rgba(0,0,0,.18)`, and a scrim of `rgba(18,17,13,.45)`. Title is Manrope 500 20px. Actions are pill buttons on the right.

**Chips/filters/segmented selects:** reuse the nav segment track. The active item is a white pill on `#f2f2f2`, or ink bg with white text for a strong "on" state.

## 6. Motion

- Only use colour/border transitions at `.15s` for hovers and `opacity .25–.4s` for show/hide.
- No transforms on hover, no bouncing, no parallax, no scroll-triggered reveals.
- Respect `prefers-reduced-motion` by removing opacity fades if needed.

## 7. Copy voice

The visuals depend on the copy, so tighten copy while refactoring:
- H1 is one short declarative sentence ending with a period ("Pin the spot where the street fails.").
- Section titles are 1–4 words, sentence case, with a period ("Start walking.", "Open by default."), or a direct question ("Why not just call 311?").
- The sub/lede is concrete and specific, with short clauses and a punchy fragment at the end ("No meeting, no form.").
- Tags and meta use a middle dot ` · ` as the separator.
- Stats are honest small numbers with plain labels ("0 accounts").
- No exclamation marks, no emoji in UI, no "revolutionary/seamless/powerful".

## 8. Refactor workflow

1. **Audit.** Read the target's styles and markup. List its colours, fonts, radii, shadows, and button variants.
2. **Install tokens.** Add `tokens.css` (or map into Tailwind `theme.extend`, see below), load the fonts, and set the body to Inter 16/1.5 on white.
3. **Map old → new:**
   - All brand/primary colours become `--gs-accent`, but only on the single primary action per view. Demote other coloured buttons to ghost.
   - Borders and shadows on cards are removed and replaced with a `--gs-card` fill and 24px radius.
   - Square/rounded buttons become pills. Bold headings become Manrope 300/400 with negative tracking.
   - Font weights ≥600 become 500 (UI) or 300–400 (display).
4. **Restructure sections.** Wrap each one in the 1040px container, add head rows (title + tag), apply the section rhythm, and put the hero gradient on the first section only.
5. **Responsive.** Apply the three breakpoints, `clamp()` sizes, safe-area padding, and 16px inputs.
6. **Verify.** Render at 1280px and 390px wide (for example headless Chrome `--screenshot`) and check against the checklist below.

**Tailwind mapping** (if the project uses Tailwind):
```js
theme: { extend: {
  colors: { ink:'#12110d', text:'#4a4a4a', grey:'#6b6b6b', line:'#e5e5e5', card:'#f7f7f7', segment:'#f2f2f2', cream:'#faf6ef', 'cream-end':'#fdfaf5', accent:{DEFAULT:'#0098f6', hover:'#0086dc'}, highlight:'#fd9d24' },
  fontFamily: { display:['Manrope','system-ui','sans-serif'], sans:['Inter','system-ui','-apple-system','sans-serif'] },
  borderRadius: { card:'24px', media:'16px' },
  maxWidth: { wrap:'1040px' },
  letterSpacing: { display:'-.04em', h:'-.02em', num:'-.03em' },
}}
```
Primary pill: `inline-flex items-center rounded-full bg-accent hover:bg-accent-hover border border-accent text-white text-sm font-medium leading-none px-[19px] py-3 transition-colors`.
Card: `bg-card rounded-card p-6`.

## 9. Checklist (reject the refactor if any fail)

- [ ] Accent colour appears only on primary CTAs (the nav CTA plus at most one per section) and focus states
- [ ] No font-weight above 500 anywhere
- [ ] Headlines use Manrope with negative tracking; body uses Inter
- [ ] All buttons, inputs, tags, and nav links are full pills
- [ ] Cards have no border and no shadow, with a 24px radius and #f7f7f7 fill
- [ ] Section titles have periods, and most sit in a head row with a tag
- [ ] Container is 1040px max with a 20px minimum gutter and no horizontal scroll at 360px
- [ ] Hover states only change colour/border
- [ ] Ink is `#12110d`, not pure black; secondary text is grey, not a lighter opacity
- [ ] Focus is visible (accent border + 3px ring on inputs; add `:focus-visible` rings to pills)
