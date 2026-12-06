# Edige Ilesbek — Personal Portfolio

A clean, minimalist, fully static personal portfolio for **Edige Ilesbek**,
3rd-year Information Systems student at KBTU (Kazakh-British Technical University).

Built with **pure semantic HTML5, modern CSS3 and modular vanilla JavaScript** —
no frameworks, no build step, no backend. The site runs directly from any static
host (including InfinityFree's `htdocs/`).

## Features

- **Three languages** — Kazakh (kk), Russian (ru) and English (en) with a persistent
  `ҚАЗ | РУС | ENG` switcher in the sticky header. The selected language is stored in
  `localStorage`, updates `<html lang>`, `<title>`, all labels and all validation
  messages without reloading.
- **Dark / light theme** toggle, respecting the OS preference on first visit.
- **Two interactive mini-project demos** built into the page, with links to their
  full GitHub repositories:
  - *Sorting Algorithm Visualizer* — Bubble Sort & Selection Sort with Shuffle and
    Speed controls (canvas-based). The standalone project also includes Insertion
    Sort: [kbtu-dsa-visualizer](https://github.com/Hard15377/kbtu-dsa-visualizer).
  - *Football Match Tracker* — log opponent, score and date; delete entries; all
    records persisted in `localStorage`:
    [football-match-tracker](https://github.com/Hard15377/football-match-tracker).
- **Accessible contact form** — client-side validation in all 3 languages with a
  message *preview only* (no backend, nothing is sent).
- **Accessibility**: skip-to-content link, semantic landmarks, keyboard navigation,
  ARIA labels translated per language, `prefers-reduced-motion` support, high-contrast
  color tokens.
- **Mobile-first responsive layout** with a hamburger menu below 760px.

## Privacy

The site collects and sends nothing. Language, theme and logged football matches are
stored only in the visitor's own browser (`localStorage`). All content is real —
no fabricated projects, grades, phone numbers or social links.

## File structure

```
.
├── index.html          # Single-page semantic markup (all sections + modals)
├── favicon.svg
├── css/
│   └── style.css       # Design tokens, theming, layout, components
├── js/
│   ├── i18n.js         # All translations (kk / ru / en), content layer
│   ├── app.js          # i18n renderer, theme, nav, modals, contact form
│   ├── visualizer.js   # Sorting Algorithm Visualizer
│   └── tracker.js      # Football Match Tracker (localStorage)
├── README.md
└── AGENTS.md
```

The site source is maintained at
[Hard15377/Software_SIS](https://github.com/Hard15377/Software_SIS). It is a
static project: there is no package manager, build process or generated output.
`SUBMISSION_DRAFTS.md`, when present locally, is coursework material and is not
part of the website deployment.

## Run locally

No build step required. Either:

- open `index.html` directly in a browser, or
- serve the folder (recommended, avoids any file:// quirks):

```bash
# any one of these:
python3 -m http.server 8080
npx serve .
```

Then visit `http://localhost:8080`.

## Deploy to InfinityFree

1. Log in to the InfinityFree control panel and open the file manager, or connect
   using FTP.
2. Upload `index.html`, `favicon.svg`, the complete `css/` directory and the
   complete `js/` directory into `htdocs/`, preserving the folder structure.
3. Ensure `index.html` sits directly in `htdocs/`, with `css/style.css` and all
   JavaScript files at their documented relative paths.
4. Visit your domain — the site is live. PHP/MySQL are not used; any files in
   `htdocs/` are served as-is.

Live site: [https://edigeilesbeksis.infinityfree.me/](https://edigeilesbeksis.infinityfree.me/)

## License

Released under the [MIT License](https://opensource.org/licenses/MIT).
You may use, copy and modify this code freely with attribution; the personal
content (education, bio) belongs to Edige Ilesbek.
