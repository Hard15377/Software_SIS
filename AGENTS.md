# AGENTS.md — Project Scope & Conventions

Static, multilingual personal resume & portfolio for **Edige Ilesbek**
(3rd-year Information Systems student at KBTU). Pure HTML/CSS/JS, no
frameworks, no build step, deployable as-is to InfinityFree `htdocs/`.

## Scope

- Single page (`index.html`) with sections in this exact order:
  1. Hero / Summary (bio, quick links, print/PDF button)
  2. Education (KBTU + Jenis School) & Completed Subjects grid
  3. Projects & Skills (3 real GitHub repos)
  4. Interests & Future Plans
  5. Contact & Privacy Statement
- Files: `index.html`, `css/style.css`, `js/i18n.js`, `js/app.js`,
  `favicon.svg`, `README.md`, `AGENTS.md`. Do not add other boilerplate,
  modals or unused assets.

## Truthful content rule

Only facts supplied by the author. Never invent projects, employers,
grades, phone numbers, addresses, ID numbers or social links. Contact is
`edige.15377@gmail.com` only. All external project links use
`target="_blank" rel="noopener noreferrer"`.

## Conventions

- No ES modules. Scripts load as `<script defer src="js/i18n.js">` then
  `<script defer src="js/app.js">`. All strings live in `js/i18n.js` under
  `window.I18N`.
- Theming via `data-theme` attribute on `<html>` plus CSS custom properties.
  Light/dark choice stored in `localStorage` key `ei-theme`; language in
  `ei-lang`.
- Mobile-first CSS, 8px spacing scale, max 3 font weights, Inter + JetBrains
  Mono (system-font fallback for offline use).
- Colors: neutral base with a green accent (`#0f6b5c` light / `#4cc2ab`
  dark). Never purple/indigo gradients.

## i18n rules

- Languages: `kk` (default fallback), `ru`, `en` — all three are complete
  and must render Kazakh-specific letters (`ә ғ қ ң ө ұ ү һ і`) correctly.
  `<meta charset="UTF-8">` is mandatory.
- Switching language must, without reload or scroll loss: update
  `<html lang>`, `<title>`, nav, headings, education entries, project cards,
  buttons, form labels, placeholders, validation messages, aria-labels and
  dynamically rendered lists (subjects, projects, skills).
- Never hardcode user-visible strings in `js/app.js` or `index.html`
  attributes that already have a `data-i18n` binding.

## Accessibility criteria

- Skip-to-content link, `header/nav/main/section/footer` landmarks.
- Hamburger menu toggles `aria-expanded`; Escape closes it.
- Form errors are linked via `aria-describedby`, use `role="alert"`, and
  move focus to the first invalid field.
- Visible `:focus-visible` outlines; contrast >= 4.5:1 for body text in
  both themes; `prefers-reduced-motion` disables reveal animations.

## Acceptance criteria

- [x] Works when opened directly from the filesystem (no CORS/module errors).
- [x] Language switcher `ҚАЗ | РУС | ENG` visible on desktop and mobile,
      sticky header, persists across reloads.
- [x] Theme toggle persists across reloads; print button produces a clean
      PDF via `@media print` (chrome hidden, black-on-white, no page overflow).
- [x] All three projects link to the real GitHub repositories in a new tab.
- [x] Contact form validates in the active language and either opens a
      prefilled `mailto:` draft or shows a confirmation preview; nothing is
      sent to any server.
- [x] No fabricated data; privacy statement present in the footer.
