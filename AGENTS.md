# AGENTS.md — Guide for AI Assistants

Scope and conventions for working on this repository. Any AI assistant or
contributor must follow these rules to keep the project consistent.

## Project scope

Personal, non-commercial, fully static portfolio for Edige Ilesbek
(KBTU, Information Systems, 3rd year). No backend, no database, no server-side
code, no package installation required at runtime. Everything runs from static
files so it can be dropped into InfinityFree `htdocs/`.

## Hard rules

- **Privacy first.** Never invent or add: fake projects, grades, phone numbers,
  home addresses, social media links, or any personal data beyond what is already
  on the page. The two interactive projects and the site itself are the only
  portfolio items.
- **No backend.** Do not introduce server code, APIs, databases or tracking.
  Persistence is `localStorage` only (language, theme, football matches).
- **No frameworks, no build step.** Plain HTML5, CSS3 and vanilla ES5-compatible
  JavaScript (classic scripts, no modules, no JSX, no bundler).
- Contact form is preview-only: it must never send data anywhere.

## Coding conventions

- `index.html` — single page, semantic landmarks (`header`, `nav`, `main`,
  `section`, `footer`), one `<dialog>` per interactive project.
- `css/style.css` — mobile-first; design tokens as custom properties in
  `:root` and `[data-theme="dark"]`; 8px spacing scale; no CSS frameworks.
- `js/i18n.js` — all user-visible strings for every language live here as
  flat `key: value` dictionaries. Content never lives in markup or JS logic.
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
- [ ] Footer contains the Privacy Statement; page contains no fabricated data.
