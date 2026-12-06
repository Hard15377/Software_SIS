# Edige Ilesbek — Resume & Portfolio

A clean, minimalist, fully static personal resume and portfolio website for
**Edige Ilesbek** — 3rd-year Information Systems student at Kazakh-British
Technical University (KBTU), Almaty.

Built with **pure semantic HTML5, modern CSS3 and Vanilla JavaScript** — no
frameworks, no build step, no backend. Upload the files and it works.

## Features

- **Three full languages**: Kazakh (kk), Russian (ru), English (en).
  Switching updates every visible string, `<html lang>`, `<title>`, form
  labels, validation messages and `aria-label` attributes instantly, without
  reloading or losing scroll position. The choice is saved in `localStorage`.
- **Light / Dark theme** toggle, saved in `localStorage`, respects
  `prefers-color-scheme` by default.
- **Print / Save as PDF** button with dedicated `@media print` styles.
- **Accessible**: skip-to-content link, semantic landmarks, visible
  `:focus-visible` states, mobile hamburger menu, high-contrast palette,
  `prefers-reduced-motion` support.
- **Client-side contact form** that validates inputs in the active language
  and opens a pre-filled `mailto:` draft — no backend, no data leaves the
  browser.
- **Privacy-first**: no phone number, address, grades or ID numbers are
  published; a privacy statement is included in the footer.

## File structure

```
.
├── index.html        # Single-page semantic markup
├── css/
│   └── style.css     # Design tokens, light/dark theme, responsive + print styles
├── js/
│   ├── i18n.js       # ALL text strings (kk / ru / en) attached to window.I18N
│   └── app.js        # Language switching, theme, menu, form, scroll reveal
├── favicon.svg       # "EI" monogram
├── README.md
└── AGENTS.md         # Project scope, conventions, i18n rules, acceptance criteria
```

Scripts are loaded with plain `<script defer>` tags (no ES modules), so the
site works from any static host or even from the local filesystem.

## Deploy to InfinityFree (`htdocs/`)

1. Log in to the InfinityFree client area and open your hosting account.
2. Open the **File Manager** (or connect via FTP with FileZilla).
3. Navigate to the `htdocs/` folder.
4. Upload **the contents of this project** (not the enclosing folder):
   `index.html`, the `css/` folder, the `js/` folder and `favicon.svg`.
   With FTP, drag-and-drop them into `htdocs/`.
5. Make sure the final structure on the server is
   `htdocs/index.html`, `htdocs/css/style.css`, `htdocs/js/i18n.js`,
   `htdocs/js/app.js`, `htdocs/favicon.svg`.
6. Visit your free subdomain (or custom domain). The site should load
   immediately — no PHP, database or additional setup is required.

> Note: InfinityFree may show its own verification page on first visit;
> complete it once and the site will open normally.

## Local preview

Just open `index.html` in a browser, or serve the folder with any static
server. Everything works offline except the Google Fonts request, which
falls back to system fonts gracefully.

## Real links

- GitHub: [github.com/Hard15377](https://github.com/Hard15377)
- Email: [edige.15377@gmail.com](mailto:edige.15377@gmail.com)

## License

Released under the [MIT License](https://opensource.org/licenses/MIT).
