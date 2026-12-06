# AGENTS.md — Guide for AI Assistants

Scope and conventions for working on this repository. Any AI assistant or
contributor must follow these rules to keep the project consistent.

## Project scope

Personal, non-commercial, fully static portfolio for Edige Ilesbek
(KBTU, Information Systems, 3rd year). No backend, no database, no server-side
code, no package manager or build step. The website is served from static files
and deployed to InfinityFree `htdocs/`.

The canonical website repository is
https://github.com/Hard15377/Software_SIS. The two linked mini-project
repositories are:

- Sorting Algorithm Visualizer: https://github.com/Hard15377/kbtu-dsa-visualizer
- Football Match Tracker: https://github.com/Hard15377/football-match-tracker

The live portfolio is https://edigeilesbeksis.infinityfree.me/.

## Hard rules

- **Privacy first.** Never invent or add: fake projects, grades, phone numbers,
  home addresses, social media links, or any personal data beyond what is already
  on the page. The two interactive projects and the site itself are the only
  portfolio items.
- **No backend.** Do not introduce server code, APIs, databases or tracking.
  Persistence is `localStorage` only (language, theme, football matches).
- **No frameworks, no build step.** Plain HTML5, CSS3 and vanilla JavaScript
  loaded as classic scripts (no modules, no JSX, no bundler).
- Contact form is preview-only: it must never send data anywhere.

## Coding conventions

- `index.html` — single page, semantic landmarks (`header`, `nav`, `main`,
  `section`, `footer`), one `<dialog>` per in-page interactive demo. Project
  cards link directly to the corresponding GitHub repositories.
- `css/style.css` — mobile-first; design tokens as custom properties in
  `:root` and `[data-theme="dark"]`; 8px spacing scale; no CSS frameworks.
- `js/i18n.js` — all user-visible strings for Kazakh (`kk`), Russian (`ru`) and
  English (`en`) live here as flat `key: value` dictionaries. Content never
  lives in markup or JS logic.
- `js/app.js`, `js/visualizer.js`, `js/tracker.js` — each is an IIFE exposing at
  most one global (`window.SortingVisualizer`, `window.MatchTracker`).
  `i18n.js` must load before the others.
- Dynamic elements created in JS must be escaped (see `escapeHtml` in
  `tracker.js`) to prevent XSS from stored values.

## i18n rules

- Supported languages: `kk`, `ru`, `en` (default fallback: `en`).
- Mark translatable nodes with `data-i18n="key"`, ARIA labels with
  `data-i18n-aria="key"`, placeholders with `data-i18n-placeholder="key"`.
- Changing language must: update `<html lang>`, `document.title`, all marked
  nodes and all validation messages, without reloading or losing scroll position.
- Files must stay UTF-8; Kazakh-specific characters
  (ә, ғ, қ, ң, ө, ұ, ү, һ, і) must render correctly — never transliterate.
- Any new visible string requires an entry in **all three** language dictionaries.
- Keep translation text and source files in UTF-8; test the language switcher
  with each project link visible and actionable.

## Static deployment

Upload only `index.html`, `favicon.svg`, `css/` and `js/` to InfinityFree's
`htdocs/`, preserving their relative paths. `index.html` must be at the root of
`htdocs/`. The project has no package manifest, bundler output or runtime
dependency; do not add generated or tool-specific artifacts to deployment.

## Acceptance criteria

- [ ] Site loads from plain static hosting with no console errors.
- [ ] Language switcher works in the sticky header on every screen size and
      persists across reloads.
- [ ] Dark/light toggle works and persists; respects OS preference initially.
- [ ] Hamburger menu below 760px; all navigation reachable by keyboard;
      skip-to-content link works.
- [ ] Sorting Visualizer: shuffle, choose Bubble/Selection, speed control,
      running comparison counter, animated canvas.
- [ ] Match Tracker: add (opponent, score 0–99, date, not in the future),
      delete, validation messages in the current language, survives reload
      via localStorage.
- [ ] Contact form: client-side validation in all 3 languages, preview only,
      nothing sent.
- [ ] Each mini-project has a working GitHub link with `target="_blank"` and
      `rel="noopener noreferrer"`; the in-page demo controls still work.
- [ ] Footer contains the Privacy Statement; page contains no fabricated data.
