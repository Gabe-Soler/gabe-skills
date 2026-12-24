---
name: citadel-style
description: Refactor or build web UI to look like citadelsecurities.com — an institutional finance / market-maker aesthetic with a saturated royal blue (#1c409b), electric cyan (#6ee8e9) pill CTAs, huge regular-weight grotesk headlines with tight tracking, full-bleed media overlapped by a blue text panel with a cyan accent bar, blue bands whose photo hangs half out the bottom, giant blue stat numbers separated by hairline column rules, a grey news panel with circular arrow buttons, and a deep indigo footer. Square corners everywhere except pills and circles. Use when the user invokes /citadel-style, asks to make a site look "like Citadel", "like Citadel Securities", "like a trading firm / hedge fund / market maker site", or wants this corporate-finance look applied to existing HTML, React, Vue, Svelte, Tailwind, or CSS.
---

# Citadel Style

A design language measured from the live citadelsecurities.com homepage (rendered at 1440px and 390px, Sep 2026). It reads as **confident, institutional, and quiet**: big regular-weight headlines, lots of white, and flat colour blocks instead of cards and shadows. There's one saturated blue and one electric cyan.

When refactoring an existing site, **keep the site's own content, brand name, logo, and information architecture**. Replace the visual system (tokens, type, layout patterns, components, motion) and tighten the copy toward the voice below.

## 0. Brand boundary (always)

Copy the **visual system**, not the brand. Never use the Citadel / Citadel Securities name, logo, bar mark, photography, stats, or copy in the output, and never make a page that could pass as theirs. Use the project's own name and logo. If the project has no logo, use the lockup *pattern* in §5 (serif wordmark | serif sub-brand) with the project's name and a neutral mark.

## 1. The six things that make it recognisable

1. **Royal blue + cyan, nothing else.** `#1c409b` fills big flat areas: the hero panel, full-width bands, stat numbers, and the primary button. Cyan `#6ee8e9` appears only on CTA pills placed on blue, on hover fills, on the play button, and as the 4px hero accent bar. No other hues.
2. **Big, regular-weight headlines.** A neo-grotesk at 64px, weight **400** (hero 500), tracking −0.02 to −0.03em, line-height 1–1.15. Never bold. Section titles are often two short sentences in title case, each ending in a period ("Proven Innovators. Trusted Partners.").
3. **Split layout on a 24-column grid.** The headline sits in columns 1–11 on the left. The lede (20px) and CTA start at column 13 on the right. Nearly every text section uses this.
4. **Overlap motifs.** (a) The hero is a full-bleed photo or video with a blue text panel anchored bottom-right that extends 80px below the media. (b) A blue band ends halfway down its photo, so the image hangs out onto white.
5. **Huge blue stat numbers** (90px, or 144px for three-up) in columns separated by 1px vertical hairlines, with a 20px ink label underneath. Superscript `+`, `%`, `$` sit small at the top.
6. **Square everything, except pills and circles.** Images, panels, and bands have radius 0 and no shadows. Buttons are 43px-radius pills. Icon buttons are 40px outlined circles.

## 2. Tokens

Copy `references/tokens.css` into the project or map it to the project's token system. Values were measured from computed styles.

| Token | Value | Use |
|---|---|---|
| `--cs-blue` | `#1c409b` | Hero panel, bands, stat numbers, blue pill button |
| `--cs-blue-link` | `#144aa5` | Inline links, arrow-circle outline, nav underline |
| `--cs-blue-hover` | `#1258cd` | Link hover |
| `--cs-navy` | `#08225a` | Nav links, logo on white, text on cyan hover |
| `--cs-footer` | `#181739` | Footer (deep indigo, not black) |
| `--cs-cyan` | `#6ee8e9` | CTA on blue, hover fills, play button, hero accent bar |
| `--cs-ink` | `#101213` | Headlines, ledes, stat labels, card titles |
| `--cs-text` | `#373a3c` | Default body text |
| `--cs-meta` | `#696969` | Secondary byline text (source names) |
| `--cs-line` | `#bfc2c5` | List row dividers |
| `--cs-line-soft` | `#d0d1d4` | Stat column rules |
| `--cs-panel` | `#efefef` | Inset grey panel (news/insights) |
| on-dark muted | `rgba(255,255,255,.62)` | Copyright text in footer |
| on-dark line | `rgba(255,255,255,.3)` | Footer hairlines, social circle borders |

**Colour rules**
- The page is white. Colour arrives as **full-width flat blocks** (blue band, grey panel, indigo footer), never as tints, gradients, or tinted cards.
- Buttons swap colour on hover and don't darken: blue → cyan with navy text, and cyan → white.
- On blue, text is pure white and CTAs are cyan. On white or grey, the CTA is blue.
- No dark mode on the source. If one is required, use `--cs-footer` as the page background, `#23224a` for panels, keep blue bands and cyan as they are, and set ink to white.

## 3. Typography

The source uses **Aktiv Grotesk** (commercial; Adobe Fonts family `aktiv-grotesk`) at weights 400 and 500 for everything. If the project has an Adobe Fonts kit, load it with `<link rel="stylesheet" href="https://use.typekit.net/<kit>.css">`. Otherwise use **Inter** (Google Fonts, optical sizes) as the substitute. It's already in the token fallback stack:
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400;14..32,500&family=Libre+Caslon+Text&display=swap">
```
Don't substitute a condensed face (Inter Tight, Archivo Narrow), because it squashes the headlines. Only weights **400 and 500** exist, so there's no bold anywhere. Emphasis comes from size and colour.

| Role | Size (desktop → mobile) | Weight | Line-height | Tracking | Colour |
|---|---|---|---|---|---|
| H1 (hero panel) | 64 → 38px | 500 | 1 | −.02em | white |
| H2 section (on white) | 64 → 36px | 400 | 1.15 | −.03em | ink |
| H2 section (on blue) | 64 → 36px | 400 | 1 | −.02em | white |
| H2 medium (panel intro) | 48 → 32px | 400 | 1.2 | −.01em | ink |
| Stat number (4-up) | 90 → 56px | 400 | 1.1 | −.02em | blue |
| Stat number (3-up, large) | 144 → 72px | 400 | 1 | −.02em | blue |
| Lede / stat label / list title | 20 → 18px | 400 | 28px | −.02em | ink (white on blue) |
| Hero paragraph | 20px | 400 | 24px | 0 | white |
| Nav link | 18px | 400 | 26px | 0 | navy |
| Button | 16px | 400 | 1.2 | −.02em | — |
| Body | 16px | 400 | 1.5 | 0 | text |
| Meta, byline, footer legal | 14px | 400 | 20px | −.01em | ink / meta |

Use sentence-length measures: headline columns about 616px, lede columns about 656px.

## 4. Layout & spacing

- **Container:** `max-width: 1440px`, gutter `56px` at desktop fluidly down to `24px` on phones (`clamp(24px, 3.9vw, 56px)`), with safe-area insets.
- **Grid:** 24 columns, 16px column gap. Split = left `1 / 12`, right `13 / -1`. At ≤900px, collapse to one column (the grid gaps would otherwise overflow a phone).
- **Section rhythm:** about 104px between white sections (`clamp(56px, 7vw, 104px)`). Inside blue bands, 80px top padding. Media starts 64px below the split text.
- **Header:** white, 112px tall (72px on mobile). The logo is on the left, nav links sit in the centre with 32px gaps, and search plus language are on the right. The header is sticky and hides on scroll down (`translateY(-105%)`, `.3s ease-in`), then returns on scroll up.
- **Hero:** media is 620px tall (`clamp(320px, 43vw, 620px)`), full-bleed. The panel is `min(45.4%, 653px)` wide, pinned to the right gutter, and extends 80px below the media, with padding `56px 54px 56px 56px`. There's 40px from the H1 to the paragraph and 34px to the button. On mobile the panel drops below the media with a −48px overlap and spans the width minus one gutter.
- **Stats:** columns with `padding: 0 12% 56px 24px` (40px left for the large variant) and a 1px left rule running the full column height. The label sits 48px under the number. Use 4 → 2 → 1 columns at 1100 / 640px.
- **Grey panel:** sits inside the container (not full-bleed) with 80px/56px padding. Columns are about 446 : 703 with a 67px gap. The list is on the right.
- **Footer:** 80px top padding. The top row has the logo and two link columns. Below it, a hairline-bordered bar holds legal links, the copyright, and social circles, followed by a footnote link.

## 5. Components

Full CSS is in `references/components.css`. Complete working markup is in `references/example.html`. Open it to see every pattern together.

- **Logo lockup (only if the project lacks a logo):** a navy mark, then an uppercase serif wordmark (Libre Caslon Text 30px), a 1px × 30px vertical rule, and a title-case serif sub-brand. Gap 12px. It turns white in the footer.
- **Nav link:** 18px navy. On hover it turns blue and a 2px underline grows left to right (`background-size 0 → 100%`, .3s).
- **Pill button** `.cs-btn`: `padding 14px 24px 15px; radius 43px; 16px/1.2; border 0`, with only a `.15s ease-out` background/colour transition. Use `--blue` on white and `--cyan` on blue. Put one CTA per text block, directly under the lede. On phones the button goes full width.
- **Arrow circle** `.cs-arrow`: 40px, 1px `--cs-blue-link` border, 24px thin right-arrow. When its row is hovered it fills cyan and the arrow goes navy (.4s).
- **Hero panel** `.cs-hero__panel`: a blue block with a 4px cyan bar at its left edge, spanning the H1's height. The bar draws in with `scaleY` 0→1.
- **Split** `.cs-grid.cs-split`: H2 on the left, lede plus optional CTA on the right.
- **Stats** `.cs-stats`: set `--cols`. Rules draw downward on reveal (`1s cubic-bezier(.5,0,.1,1)`).
- **Blue band** `.cs-band`: its background covers everything except the bottom `--cs-overhang`, so the media hangs half out. `.cs-band__media--inset` (83% wide, 16:9) suits video, and a round 112px cyan play button `.cs-play` is centred on it. `.cs-band--flat` is a band without media.
- **List panel** `.cs-panel` + `.cs-list`: each row has a byline (date `|` source, 14px, 1px black divider with the source in grey), then a 20px title, with the arrow circle on the right. There's a 1px `--cs-line` bottom border and 40px space below the row. On hover the title gets a 1px underline that grows in.
- **Footer** `.cs-footer`: indigo background with white 16px links (14px legal). Links hover to cyan. Social icons are 40px circles with a 30% white border that fill cyan on hover.
- **Forms (not on the source; normalise to this):** square inputs with a 1px `--cs-line` border and 0 radius, 16px text, padding 14px 16px. On focus the border turns `--cs-blue` with a 2px cyan outline. Labels are 14px ink above the field. Submit is a blue pill.
- **Cards (not on the source; normalise to this):** avoid card grids. If needed, use a square image (0 radius), then a 20px ink title and a 16px text line, with no border, background, or shadow. Group cards under a 1px top rule.
- **Tables / data:** use 14–16px ink, 1px `--cs-line` row borders, no zebra striping, and figures in blue at larger size when they're the point.

## 6. Motion

- Sections fade in: `opacity 0 → 1`, `.4s cubic-bezier(.39,.57,.56,1)`, triggered by an IntersectionObserver (see the script in `example.html`). No slide-up or scale.
- Decorative lines draw in: the hero accent bar (`scaleY`, .6s, .4s delay) and stat rules (`scaleY`, 1s).
- Hovers change colour or background only. Underlines grow in. Nothing moves or lifts.
- The header hides on scroll down.
- Always honour `prefers-reduced-motion` (already handled in components.css) and keep content visible without JS (`.no-js` class).

## 7. Imagery

- Use real, candid, documentary photography of people at work, offices, trading screens, and city views. The palette should be cool and blue-leaning with natural light. No illustrations, no 3D, no gradient blobs, no stock handshakes.
- Keep images large and square-cornered. Hero and band media use `object-fit: cover`. Video gets the cyan play button.
- If the project has no photography, fill media slots with `--cs-blue` and don't use random placeholders in shipped work.

## 8. Copy voice

- Headlines are short, parallel, title-case sentences ending with periods: "Extraordinary Talent. Exceptional Teamwork." Or use a single noun phrase without a period: "Where Careers Accelerate", "More Than 20 Years of Trailblazing".
- The H1 is a sweeping mission line in title case: "Forging the Future of Global Capital Markets".
- Ledes are one or two sentences, plain and assured, usually in "we/our" voice with a short list of three: "Incredible people. Powerful predictive models. Systems that scale."
- CTAs follow "Explore …" in title case: "Explore What We Do", "Explore Career Possibilities".
- Stats are specific figures with ~, +, $, %, or x, plus a plain label. Keep the project's real numbers and never invent figures.
- No exclamation marks, emoji, or hype words.

## 9. Refactor workflow

1. **Audit.** Read the target's styles and markup. List its colours, fonts, weights, radii, shadows, button variants, and section types.
2. **Install tokens.** Add `tokens.css` and `components.css` (or map them to Tailwind, see below). Load fonts. Set the body to 16/1.5, `--cs-text`, on white.
3. **Map old → new:**
   - The primary brand colour becomes `--cs-blue`, and any secondary accent becomes `--cs-cyan`. Drop every other hue (success/error states may keep muted functional colours).
   - Remove all shadows, gradients, and border-radius on surfaces. Buttons become pills, icon buttons become circles, and everything else is square.
   - Bold (≥600) becomes 400, or 500 for the H1. Headings get negative tracking and the size scale above.
   - Card grids become split sections, stat rows, or the list panel. Feature grids become a stat row or a list.
4. **Recompose sections** in this order where content allows: header → hero (media + panel) → split + stats → blue band with overhanging media → split + stats (large) → blue band with CTA + media → grey list panel → footer. Alternate white and blue so no two blue bands touch.
5. **Responsive.** Apply the 1100 / 900 / 640px breakpoints, fluid `clamp()` sizes, a mobile menu, full-width CTAs on phones, and single-column grids.
6. **Verify.** Render at 1440px and 390px (headless Chrome `--screenshot`, or Puppeteer with `fullPage`). Compare against `example.html` and run the checklist. Check `document.documentElement.scrollWidth === innerWidth` at 390px.

**Tailwind mapping:**
```js
theme: { extend: {
  colors: { blue:{DEFAULT:'#1c409b', link:'#144aa5', hover:'#1258cd'}, navy:'#08225a', indigo:'#181739', cyan:'#6ee8e9', ink:'#101213', text:'#373a3c', meta:'#696969', line:{DEFAULT:'#bfc2c5', soft:'#d0d1d4'}, panel:'#efefef' },
  fontFamily: { sans:['Aktiv Grotesk','aktiv-grotesk','Inter','Helvetica Neue','Arial','sans-serif'], logo:['Libre Caslon Text','Georgia','serif'] },
  borderRadius: { pill:'43px' },
  maxWidth: { wrap:'1440px' },
  gridTemplateColumns: { 24:'repeat(24, minmax(0, 1fr))' },
  letterSpacing: { h:'-.03em', h1:'-.02em', ui:'-.02em' },
  transitionTimingFunction: { cs:'cubic-bezier(.39,.57,.56,1)', draw:'cubic-bezier(.5,0,.1,1)' },
}}
```
- Blue pill: `inline-flex items-center rounded-pill bg-blue text-white hover:bg-cyan hover:text-navy px-6 pt-3.5 pb-[15px] text-base leading-[1.2] tracking-ui transition-colors duration-150 ease-out`.
- H2: `text-[clamp(36px,4.45vw,64px)] leading-[1.15] tracking-h font-normal text-ink`.
- Split: `grid grid-cols-1 md:grid-cols-24 gap-x-4` with children `md:col-[1/12]` and `md:col-[13/-1]`.

## 10. Checklist (reject the refactor if any fail)

- [ ] No Citadel name, logo, mark, photos, or copy. The project's own brand is used.
- [ ] Only blue `#1c409b` / `#144aa5`, cyan `#6ee8e9`, navy, indigo footer, ink, and greys appear (plus functional form states).
- [ ] Cyan CTAs only on blue backgrounds, and blue CTAs only on white/grey.
- [ ] No font-weight above 500. Headlines are 400 with negative tracking.
- [ ] No shadows, no gradients, and no radius except pills (43px) and circles.
- [ ] Hero uses full-bleed media with the overlapping blue panel and cyan bar.
- [ ] At least one blue band has media hanging out of its bottom edge.
- [ ] Stats (if the project has numbers) are big blue figures with hairline column rules.
- [ ] Text sections use the 24-column split (left headline, right lede from column 13).
- [ ] Footer is indigo `#181739` with hairline-bordered legal bar and circular social icons.
- [ ] No horizontal scroll at 390px. The mobile menu works. CTAs are full width on phones.
- [ ] Reveal animations respect `prefers-reduced-motion`, and content shows without JS.
