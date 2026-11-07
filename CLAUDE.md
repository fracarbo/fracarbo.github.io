# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site (Francesco Carbonetto), built with **Astro** and deployed to GitHub Pages. Page copy is in Italian. The page is a **software** page built with the `design-taste-frontend` skill (dealt hero `centred`, Host Grotesk + JetBrains Mono, the client's own lime-on-near-black palette). The skill's own CSS/JS drives the look; there is no Tailwind.

## Commands

- `npm run dev` — dev server
- `npm run build` — static build into `dist/`
- `npm run preview` — serve the build

Deploy: pushing to `master` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml) (build + GitHub Pages). The repo's Pages source must be set to **GitHub Actions** (Settings → Pages).

## Architecture

- [src/pages/index.astro](src/pages/index.astro) is the whole page: one document in the skill's structure (`header.nav`, `main > section.section` with `.wrap`, `footer.closing`). Its `<style>`/`<script>` tags are `is:inline` so Astro leaves them alone. Section ids: `#lavori` (app-frame), `#servizi` (2x2 cards), `#stack` (hub diagram), `#percorso`, `#contatti` (footer).
- Copy that repeats lives in [src/data/site.ts](src/data/site.ts): name, brand, email, main action label, links, nav, experience. The UI mocks (windows, notifications, diagrams) are written inline in `index.astro`.
- [public/assets/](public/assets/) is a trimmed copy of the skill's `assets/` (system.css/js, ui, motion, backgrounds, effects, diagrams, components, layout css/js) plus the icon files in `public/assets/icons/` fetched by `icons.mjs`. Do not hand-edit these; refresh them from `.agents/skills/design-taste-frontend/assets`.
- Theme tokens are the `:root` palette/type block in the `<head>` of `index.astro` (printed by `start.mjs brand`).
- Static assets go in `public/` (e.g. `public/img/fra_carbo_.png`, the portrait in `#percorso`).
- `.agents/skills/` and `skills-lock.json` hold the installed design skill; `.claude/skills/design-taste-frontend` links to it. `.taste-skill/` holds the skill's deal history. Not part of the site.

## Checking the page

Run the skill's checkers on the build, one at a time, from the repo root (`S=.agents/skills/design-taste-frontend`, any empty dir as `--profile`):

```
npm run build
node $S/assets/layout/check.mjs --url dist/index.html --root dist --profile <dir> --sizes 1440x900,1024x768,820x1180,768x1024,390x844
node $S/scripts/consistency.mjs dist/index.html --root dist --profile <dir> --page software --category "web app su misura" --primary "Scrivimi un’email"
```

After editing the page, run `node $S/scripts/icons.mjs scan src/pages/index.astro --out public/assets/icons --colour` so every named tool has a local icon. The checkers' copy rules are English word lists, so some copy findings on Italian text are expected false positives.
