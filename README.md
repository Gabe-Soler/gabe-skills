# gabe-skills

Skills for Claude Code that help it design better interfaces. They are all in [`design`](design), one folder each.

## Install

Download the repo:

```sh
git clone https://github.com/Gabe-Soler/gabe-skills.git
cd gabe-skills
mkdir -p ~/.claude/skills
```

Copy in one skill:

```sh
cp -R design/gsdesign ~/.claude/skills/
```

Or copy in all of them, after reading [the note about the two `design-system` skills](#before-you-install). This replaces files in any skill folder of the same name that you already have, so check first:

```sh
cp -R design/* ~/.claude/skills/
```

Claude Code should pick them up straight away. If not, type `/reload-skills` or start a new session. Use a skill by typing its name, such as `/gsdesign`, or by asking for that style in your own words.

Some skills include scripts that Claude can run on your computer, so look through a folder before you install it.

## Website styles by Gabe

Made by Gabe with Claude. Each one restyles a site in a design language measured from a public website. They copy the visual system, not the brand: use your own name, logo and pictures.

**These styles aren't affiliated with, sponsored by or endorsed by the companies they study.** Company names and trademarks belong to their owners.

| Skill | What it does |
|---|---|
| [`gsdesign`](design/gsdesign) | Calm, light product pages with rounded grey cards and one blue accent. Based on citypin.pages.dev |
| [`google-uiux`](design/google-uiux) | Black, white and grey sites and dashboards with pill buttons. Based on deepmind.google |
| [`citadel-style`](design/citadel-style) | Institutional finance look in royal blue and cyan. Based on citadelsecurities.com |
| [`embodied-style`](design/embodied-style) | Friendly rounded white panels on warm grey. Based on embodiedai.ch |
| [`genesis-style`](design/genesis-style) | Quiet, precise lab look for sites, slides and posters. Based on genesis.ai |

## Skills by other people

Each keeps its author's licence in its own folder. They are unmodified unless noted under the table.

| Skill | What it does | Made by | Licence |
|---|---|---|---|
| [`frontend-design`](design/frontend-design) | Helps Claude make distinctive pages that don't look templated | [Anthropic](https://github.com/anthropics/claude-code) | Apache 2.0 |
| [`apple-design`](design/apple-design) | Reviews and improves interfaces using Apple's Human Interface Guidelines | [Peilin Wu](https://github.com/dickwu/apple-design-skill) | MIT, except Apple's text (see below) |
| [`ui-ux-pro-max`](design/ui-ux-pro-max) | Searchable library of styles, palettes, font pairings and UX rules. Needs Python 3 | [Next Level Builder](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT |
| [`design`](design/design) | Logos, brand mockups, icons, social images and slides. Making images needs your own API key | Next Level Builder (author listed as claudekit) | MIT |
| [`design-system`](design/design-system) | Design tokens, component specs and slides | Next Level Builder (author listed as claudekit) | MIT |
| [`brand`](design/brand) | Brand voice, visual identity and assets. Used by `design` and `design-system` | Next Level Builder (author listed as claudekit) | MIT |
| [`ui-styling`](design/ui-styling) | Interfaces with shadcn/ui and Tailwind. Includes open-licence fonts | Next Level Builder (author listed as claudekit) | MIT and Apache 2.0, fonts under OFL |
| [`banner-design`](design/banner-design) | Banners for social media, ads, websites and print | Next Level Builder (author listed as claudekit) | MIT |
| [`ux-design`](design/ux-design) | UX pass for a Mac app feature: names, flow, states, accessibility | [Dave Ebbelaar, bama](https://github.com/daveebbelaar/bama) | MIT |
| [`mac-design`](design/mac-design) | Rules that make a SwiftUI app feel native on the Mac | Dave Ebbelaar, bama | MIT |
| [`bama-design-system`](design/bama-design-system) | Accent colour and design tokens for a Mac app. Named `design-system` in bama | Dave Ebbelaar, bama | MIT |
| [`layout-grid`](design/layout-grid) | Grid and alignment checks for a SwiftUI app | Dave Ebbelaar, bama | MIT |
| [`design-kit`](design/design-kit) | Custom component kit for a Mac app | Dave Ebbelaar, bama | MIT |
| [`design-from-app`](design/design-from-app) | Rebuilds the look of an app from its screenshots | Dave Ebbelaar, bama | MIT |
| [`app-icon`](design/app-icon) | Makes a Liquid Glass Mac app icon | Dave Ebbelaar, bama | MIT |

Changes from the originals:

- `ui-ux-pro-max`: the search commands in `SKILL.md` now find the script in the skill's own folder, so they work when the folder is copied on its own.
- `apple-design`: the author's plugin and GitHub setup folders are left out. The skill itself is unchanged.
- `bama-design-system`: only the folder name is different.
- `ui-styling`: a leftover test coverage file is removed.

### Apple's material

The guideline text in `apple-design/references/hig` belongs to Apple Inc. It is reproduced from the public [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/), and the MIT licence doesn't cover it. This repo isn't affiliated with or endorsed by Apple.

## Before you install

- **Two skills share the name `design-system`.** The folders `design-system` and `bama-design-system` both use it inside `SKILL.md`. Install only one, or change the `name:` line in one of them.
- **`design`, `design-system` and `brand` work together.** Install all three side by side. `design` also uses `ui-styling`.
- **Some skills expect files from your own project.** `brand`, `design`, `design-system` and `ui-styling` read or create brand guidelines and design tokens there. `design-system` also mentions a slide animation stylesheet and a sample deck that its original doesn't include.
- **The bama skills expect a Mac app project made with the bama plugin.** `app-icon`, `bama-design-system`, `layout-grid` and `mac-design` refer to its build scripts or Swift files. For those, install the [original plugin](https://github.com/daveebbelaar/bama).

## Licence

There is no single licence for this repo.

- Gabe's five skills, `gsdesign`, `google-uiux`, `citadel-style`, `embodied-style` and `genesis-style`, are under the MIT licence, copyright (c) 2026 Gabe Soler. The licence file is in each of those five folders and covers only that folder.
- Every other skill belongs to its author and keeps the licence in its own folder.
