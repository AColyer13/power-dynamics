# Architecture of Influence

A library on power dynamics, Machiavellian literature, and strategic influence. The site treats influence as something to decode and defend against: historical texts, game-theoretic mechanisms, and psychological research, in a clinical voice.

The published pages are compiled from the research wiki in `research/`. Every concept reading uses the same four parts: The Principle, The Mechanism, The Historical / Real-World Case, and The Defense. Those parts quote the wiki. They do not add findings the files do not contain. Factual matches and non-corrections recorded in `research/wiki/syntheses/site-corrections.md` stay on that synthesis page.

## Build

The site has no package dependencies. Node.js is enough.

```bash
node scripts/build.js
```

The compiler reads an explicit allowlist of research markdown files and writes a static site to `_site/`:

- 38 source pages
- 18 entity pages
- 15 concept pages
- the syntheses `site-corrections.md` and `topic-shelves.md`
- the research brief, wiki index, and wiki log
- four topic shelves, each with three books ranked good / better / best
- a Strategy and power books shelf

`_site/.nojekyll` is written so GitHub Pages serves the files as built. Asset paths are relative (`./assets/...`). Navigation uses hash routes (`#/library`, `#/shelves`, `#/concepts/anchoring-1974`) so the library works under `https://acolyer13.github.io/power-dynamics/`.

Open `_site/index.html` through a local static server if the browser blocks `fetch` from a `file://` URL:

```bash
python3 -m http.server --directory _site 4173
```

Then visit `http://127.0.0.1:4173/`.

## GitHub Pages

`.github/workflows/pages.yml` builds on pushes to `main`, on pull requests, and on manual dispatch. Pull request runs compile and verify `_site/index.html` and `_site/.nojekyll`. Configure, upload, and deploy steps run only when the event is not a pull request.

## Research rules

Evidence status, wiki ownership, and the blocked autoresearch gate are documented in `research/AGENTS.md`. The brief in `research/research-brief.md` states the questions. The wiki answers them from opened texts.
