# Guirioso website

Static site for Guirioso, built with [Astro](https://astro.build). Plain CSS with custom properties, self-hosted fonts, no trackers, and almost no client JavaScript (only the theme toggle and the easter-egg terminal).

## Run it

Requires Node 22 or newer.

```bash
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
```

## Before going live

Search the project for `[` to find every placeholder. The ones that matter:

| What | Where |
|---|---|
| Name, NIE, address, email, LinkedIn, GitHub, reply time, Spanish level, hosting provider | `src/config.ts` |
| Production URL (canonical links, sitemap, `robots.txt`) | `site` in `astro.config.mjs` |
| Experience entries on the about page | `about.experience.placeholder` in `src/i18n/en.ts` |
| The three demo projects | `src/content/projects/placeholder-*.md` |
| Legal text | `src/i18n/en.ts` (`legal.*`). It is a template: have it reviewed before publishing. |

A contact value still wrapped in `[BRACKETS]` is shown as plain text, not as a link, so nothing points at a broken address in the meantime.

## Add a project

Create one Markdown file in `src/content/projects/`. The file name becomes the URL (`my-project.md` is served at `/projects/my-project/`).

```markdown
---
title: my-project
date: 2026-11-01
summary: One or two sentences on the problem and the outcome.
tags: [ai, automation]
stack: [Python, AWS]
cover: /images/my-project.png        # optional, file lives in public/
links:                                # optional
  - label: Source
    url: https://github.com/you/my-project
featured: true                        # optional, lists it ahead of newer projects
---

Write the project description here in Markdown.
```

The home page shows three projects: featured ones first, then the newest. `/projects/` lists all of them. Set `placeholder: true` to show a `{ placeholder }` tag on an entry.

## Change colors, type or spacing

All design tokens live in `src/styles/tokens.css`. The light theme values appear twice in that file (once for the system preference, once for the manual toggle), so change both blocks together.

If you change the colors, also update the two values the generated images use:

- `BG` in `scripts/generate-assets.mjs`
- `theme-color` in `src/layouts/Base.astro`

## Change the logo

Replace the SVG files in `public/brand/`, then regenerate the Open Graph image and the favicons and commit the result:

```bash
npm run assets
```

The mark shown in the header, hero and footer is drawn by `src/components/BearMark.astro`. Its paths were copied from `guirioso-mark-light.svg`, so update that component too if the mark's shape changes.

## Add a language

1. Copy `src/i18n/en.ts` to, for example, `src/i18n/es.ts` and translate the values.
2. Register it in `src/i18n/index.ts` (`languages` and `ui`).
3. Add the locale to `i18n.locales` in `astro.config.mjs`.
4. Add thin page wrappers under `src/pages/es/` that pass `lang="es"` to the same components the English pages use.

Missing strings fall back to English. Project files are not split by language yet.

## Easter egg

Press `?`, or use the `[ ? ]` button in the footer, to open a small terminal. Type `help` for its commands.

## Deploy

`npm run build` writes a fully static site to `dist/`. Upload that folder to any static host.

- **Cloudflare Pages / Netlify:** build command `npm run build`, output directory `dist`.
- **Nginx:** copy `dist/` to the web root and serve it with `try_files $uri $uri/ =404;` and `error_page 404 /404.html;`.
