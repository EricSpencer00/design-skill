# DESIGN.md — design-skill

## Theme

**Scene sentence:** A design-literate engineer scrolling this on a 14-inch Retina laptop in a warm-lit room at 10pm, expecting another dev portfolio and instead getting the feeling of leafing through a printed magazine.

Light theme. Warm paper, not white. Refuses the "dev = dark + neon" reflex without overcorrecting into "luxury black serif on cream" (which is its own training-data cliché — addressed by motion + asymmetry below).

## Color (OKLCH, all values tinted toward the warm ochre hue)

Strategy: **Committed.** One ink-black headline color paired with one warm ochre accent that earns ~8–12% of surface area through numbered section markers, link underlines, and a single hero accent. Body sits on warm paper, never pure white.

```
--paper:    oklch(97.5% 0.012 75)    /* warm off-white, tinted toward ochre */
--paper-2:  oklch(95.5% 0.014 75)    /* second-tier surface, sidebar/footer */
--ink:      oklch(18% 0.012 65)      /* near-black, warm undertone */
--ink-2:    oklch(38% 0.012 65)      /* secondary text */
--ink-3:    oklch(58% 0.010 65)      /* tertiary / metadata */
--rule:     oklch(82% 0.012 65)      /* hairlines */
--ochre:    oklch(58% 0.140 65)      /* accent, single use */
--ochre-soft: oklch(88% 0.060 70)    /* highlight wash, sparingly */
```

No `#000`, no `#fff`. Every neutral is tinted toward ochre at chroma 0.010–0.014.

## Typography

Type stack pulls two Google Fonts only (single network round trip, weight pruned):

- **Fraunces** (variable, opsz 9..144, wght 300..900, ital 0..1) — display + editorial body. Carries the magazine register. Used for masthead, all section titles, project titles, and the long-form About/CV body where serif rhythm reads well.
- **Inter** (variable, wght 400..700) — metadata, captions, tags, navigation, code-adjacent labels. Tight, neutral, modern.
- **JetBrains Mono** (system fallback only, via `ui-monospace`) — never loaded, used only where the OS has it for the issue number / kicker if mono is desired. Otherwise Inter at small caps.

Scale (ratio 1.333 — perfect fourth, editorial-restrained, not aggressive):

```
--step--2:  0.703rem  /* metadata / tags */
--step--1:  0.937rem  /* captions */
--step-0:   1.125rem  /* body — 18px at root */
--step-1:   1.500rem  /* lead paragraphs */
--step-2:   2.000rem  /* h3 / project titles */
--step-3:   2.667rem  /* h2 / section titles */
--step-4:   3.556rem  /* h1 sub */
--step-5:   5.000rem  /* masthead display */
--step-6:   7.500rem  /* hero treatment, single use */
```

Body line length capped at 64ch in the editorial column. Display headlines run to 14–16ch by line for poster-grade ragged-right setting.

Tracking:
- Display (≥3rem): -0.022em
- Body serif: -0.005em
- All-caps metadata: +0.10em

Hierarchy through scale + weight contrast ≥1.5x at every step.

## Layout

Asymmetric editorial grid, 12 columns, 24px gutter, 96px max edge padding on wide screens. Major elements straddle column boundaries deliberately — featured project images break the grid; section titles hang into the left margin.

Rhythm uses a 4px base unit. Padding values: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192. Vary deliberately; same padding everywhere is monotony (impeccable law).

Sections are numbered (`№ 01`, `№ 02`, …) in ochre, all-caps, at small step. The number is the section's identity; the title sits below.

No containers wrapping everything. The main column is 11/12 on desktop, but individual sections decide their own width — the CV uses full 12, the hero uses 7/12, project cards alternate alignment.

## Components

**Masthead** — top of page, full-width. `EricSpencer.us — design-skill` set in Fraunces light italic. Issue number and date set in Inter caps right-aligned. A hairline rule beneath.

**Hero** — editorial lede. Display Fraunces at step-6, a single ochre underline beneath one word (the word "renders"). Subhead at step-1 in Fraunces regular italic. No image. No CTA.

**Project feature card** — asymmetric. Project number top-left in ochre caps. Title in Fraunces semibold at step-3. Description at step-0 in Fraunces regular. Tags at step--2 in Inter caps with a leading hairline divider. Image hangs to the right or left, alternating, sized 5/12 of the grid. Hover: image scales 1.02 with 600ms ease-out-quart; title weight shifts from 600 → 700; subtle ink-shift on description. No box, no shadow, no border.

**CV timeline** — single-column editorial list, not a card grid. Each role: a date range in Inter caps + small at left, organization in Fraunces semibold at step-1, role in Fraunces regular italic, then bullets in Fraunces regular at step-0. Hairline rule between roles. Logos shown only at organization cluster level (companies he's currently founding) — most roles are typeset-only.

**Studio block** — for FROM AMERICA LLC + Picaius + instxnt + Stock Genie. Four-up grid with light ochre wash background. Each cell: brand name in Fraunces, one-line positioning, URL.

**Colophon** — footer block. "Set in Fraunces and Inter. Rendered as a single page of HTML, CSS, and JavaScript. Animation by Motion. Hosted on GitHub Pages. Built by Claude Opus 4.7 inside Claude Code, using the impeccable, motion-dev, and 21st-dev skills, inspired by Nutlope/hallmark."

## Motion

Library: Motion (the vanilla JS API at `motion`, not `motion/react`). Loaded via ESM import from a CDN, no build step.

Easing: only ease-out-quart (`cubic-bezier(0.25, 1, 0.5, 1)`) or ease-out-expo (`cubic-bezier(0.16, 1, 0.3, 1)`). No spring with bounce. No elastic. Durations 300–800ms.

Specific motions:

1. **Masthead character reveal** — on load, the display title characters animate from `y: 24, opacity: 0` to `y: 0, opacity: 1` with a 22ms stagger. Total ~600ms.
2. **In-view section reveals** — section titles + leads fade up 16px on entry with `useInView` analog (Motion's `inView()`). Once-only.
3. **Project card hover** — image scale + title weight shift, as specified above.
4. **Scroll-linked ochre rule** — a 1px ochre line traces down the left margin, length tied to `scrollYProgress`. Pure progress bar treatment, not parallax.
5. **Section number entry** — numbers count up from 0 to their target as they enter view, in Inter caps. Cheap delight.

All motion is wrapped in a `prefers-reduced-motion` check at the JS entry. If `reduce`, the page renders fully static, no JS animations run.

## Don'ts (recap of register-specific bans)

- No cards-with-shadows. The page uses hairlines and ochre marks.
- No tile grids of skill badges.
- No "Get in touch" footer CTA.
- No animated number ticker on a hero metric.
- No theme toggle. The page commits to its scene.
- No "made with [react/nextjs]" sticker. Honesty is in the colophon, not a badge.
