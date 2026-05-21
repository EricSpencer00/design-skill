# design-skill

A single-page editorial rendition of [dev.ericspencer.us](https://dev.ericspencer.us), published at [ericspencer.us/design-skill](https://ericspencer.us/design-skill).

A specimen page. One issue. One designer's brief, set in type.

## What this is

A showcase of what happens when a small stack of Claude Code design skills, working together, renders Eric Spencer's dev portfolio as a magazine issue rather than a SaaS landing template. The content is real (projects, CV, studio brands); the craft is what's on trial.

Built with three skills, in conversation with one repo:

- [`impeccable`](https://github.com/EricSpencer00) — design discipline, anti-slop preflight, register-aware shaping
- [`motion-dev`](https://github.com/EricSpencer00) — motion via the [Motion](https://motion.dev) library, ease-out only, reduced-motion respected
- [`21st-dev`](https://github.com/EricSpencer00) — component registry skill for sourcing UI when needed
- inspired by [Nutlope/hallmark](https://github.com/Nutlope/hallmark) — "a design skill that refuses to look AI-generated"

## Stack

Hand-written HTML, CSS, and JavaScript. No build step.

- `index.html` — the markup, semantic and accessible
- `styles.css` — OKLCH tokens, Fraunces + Inter, asymmetric 12-column editorial grid
- `motion.js` — Motion library via CDN, char-split reveals, in-view fades, scroll-linked rule, count-up section numbers
- `.nojekyll` — GitHub Pages serves it raw
- `PRODUCT.md` and `DESIGN.md` — the brief the skills worked from

## Local preview

```bash
python3 -m http.server 4173
# then open http://localhost:4173
```

Or any other static server.

## Deploy

The site is served by GitHub Pages from `main` at the repository root. Because [`EricSpencer00.github.io`](https://github.com/EricSpencer00/EricSpencer00.github.io) carries the `ericspencer.us` custom domain, this project page resolves automatically at `https://ericspencer.us/design-skill/`.

## License

MIT. See [LICENSE](LICENSE).
