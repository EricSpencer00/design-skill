# PRODUCT.md — design-skill

**register**: brand

## Product Purpose

This site is the showcase, not the portfolio. It exists at `ericspencer.us/design-skill` as a single-page editorial rendition of Eric Spencer's dev site (dev.ericspencer.us), produced by a stack of three Claude Code skills — `impeccable`, `motion-dev`, and `21st-dev` — informed by the anti-slop ethos of Nutlope/hallmark.

The page must demonstrate, on first glance, that an AI-generated portfolio doesn't have to look AI-generated. The content (projects, CV, studio, about) is Eric's; the craft is what's on trial.

It is not:
- A canonical home for Eric (that's ericspencer.us)
- A multi-page Hugo replica
- A SaaS landing template with a portrait dropped in
- A "design system showcase" in the boring tile-of-components sense

It is a single page of editorial design, end-to-end.

## Users

Primary: design-literate engineers and recruiters who already know what generic AI output looks like — they should pause, read, and remember the site. Secondary: Eric, who uses it as a portable proof point ("here's what my skill stack produces") to send to anyone who asks.

## Brand

Editorial, not promotional. Magazine confidence, not LinkedIn cheer. The page reads like a printed issue — masthead, issue number, numbered sections, set type. Eric is the subject; the page is the editor.

Vibe anchors: *Eye Magazine*, *Works That Work*, *Wallpaper\* features*, *It's Nice That* longform, the Nicely Made In China site, the older Frank Chimero homepage, Tim Robinson-era Sagmeister.

## Tone

- Confident, dry, specific. No hedging, no exclamation marks, no "passionate about" filler.
- Verbs over nouns. Concrete over abstract.
- Editorial neutrality where appropriate ("Eric Spencer founded FROM AMERICA LLC in October 2025") and first-person only where it earns its keep.
- Headlines do work. They are not labels.

## Anti-references (categorical refusals)

- No SaaS-cream + sans-serif + 12px-card-grid template. This is the dominant AI-portfolio reflex. Refuse it.
- No dark-mode-by-default with neon accents and a hero metric. Second-order trap for "dev portfolio."
- No gradient text. No side-stripe borders. No glassmorphism. No hero metric blocks. No identical card grids.
- No "Hi, I'm Eric ✨" hero. No "Currently building 🚀" status line. No tag-soup of every technology he has ever touched.
- No `<em>--em--dash</em>` punctuation. No `--` either.
- No "Let's build something amazing together" CTA. There is no CTA. The page is the artifact.

## Strategic principles

1. **The page is the resume.** If the craft is unconvincing, the content is unconvincing. The craft must earn the right to present the content.
2. **One page, deeply made, beats five pages of templates.** This is a showcase URL — depth, not breadth.
3. **Type does the heavy lifting; color and motion accent.** Editorial discipline.
4. **Self-contained, no build step.** GH Pages serves it raw. The simplicity of the deploy is part of the message: this is what hand-written HTML can do.
5. **Reduced motion is non-negotiable.** Animations are decorative. They must degrade to nothing under `prefers-reduced-motion: reduce`.
6. **Credit the stack honestly in the colophon.** The point of the page is to show what the stack produced.

## Source content

All copy and structure originate from `dev.ericspencer.us` (the Hugo build at `github.com/EricSpencer00/dev.EricSpencer00.github.io`). Project preview images and the avatar are referenced from that origin until/unless we cache them locally.
