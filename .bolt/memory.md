# Project memory

## Product intent & audience

- Personal portfolio site for Edige Ilesbek (KBTU, 3rd-year Information Systems student; previously Jenis School, Jetisay, Kazakhstan) — a truthful, no-fabrication resume site.
- Target audience: recruiters, peers, and university contacts; contact path is edige.15377@gmail.com (mailto + client-side preview-only form, no backend).
- Deployed as pure static files (HTML/CSS/vanilla JS, no build step) to InfinityFree inside `htdocs/`. Files: `index.html`, `css/style.css`, `js/i18n.js`, `js/app.js`, `README.md`, `AGENTS.md`, favicon.
- Strict privacy rule: no fake projects, grades, phone numbers, addresses, or social links; footer includes a Privacy Statement (site collects nothing).

## Brand personality & voice

- Clean, honest, minimalist — inspired by karpathy.ai and mihaileric.com; senior-engineer tone, understated.
- Trilingual content must stay equally polished in Kazakh, Russian, English; truthful one-sentence descriptions per subject.

## Visual design & UX direction

- Minimalist layout, subtle CSS animations, dark/light theme toggle, high contrast, UTF-8 (Kazakh glyphs: ә ғ қ ң ө ұ ү һ і).
- Mobile-first; sticky header with persistent ҚАЗ | РУС | ENG switcher; hamburger menu on mobile.
- Semantic HTML5 (header/nav/main/section/footer), skip-to-content link, keyboard-accessible dialogs (mini-projects open in pop-up modals).
- Features: scroll-in reveal animations (respecting `prefers-reduced-motion`), i18n swaps `<html lang>`, title, aria-labels, and form messages without reload or scroll loss.
- Interactive demos embedded in page: Sorting Algorithm Visualizer (Bubble/Selection, shuffle, speed control, comparison counter) and Football Match Tracker (localStorage CRUD, validation, win/loss/draw).

## Decisions, constraints & rationale

- No frameworks/no build step: requirement for static hosting on InfinityFree; pure HTML5/CSS3/modular vanilla JS.
- Translations isolated in `js/i18n.js` (content/presentation separation); app logic in `js/app.js`; ~100 translation keys verified across all 3 languages.
- Contact form is preview-only (validates client-side in current language, sends nothing) — email link is the real channel; avoids backend requirement.
- Match tracker persists to localStorage rather than any server.
- Old Vite scaffold files removed; package file trimmed to match no-build intent; MIT license noted in README.
- README.md and AGENTS.md generated: deployment steps, coding conventions, i18n rules, acceptance checklist.

## Open questions & assumptions

- Behavior verified via automated checks only; manual browser QA still pending (especially modals and language switcher).
- localStorage persistence assumed acceptable for the match tracker; no cross-device sync.
- Goal after graduation is software engineering; roadmap content limited to truthful stated plans.