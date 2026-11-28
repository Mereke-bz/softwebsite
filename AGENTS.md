# AGENTS.md — instructions for AI coding assistants

You are working on the personal website of **Mereke Bazarbayev** (3rd-year Computer Engineering & Software student at KBTU, UNT tutor in mathematics and informatics, student mentor at KBTU, backend & full-stack developer of the ARYSTAN ONLINE 2.0 educational testing platform). It is a university assignment (SIS #01): every requirement, design choice, claim and line of code must be traceable and defensible by the author.

Read before changing anything: `docs/T1_Requirements.md` (FR/NFR), `docs/T2_Content_Privacy_Ethics.md` (what may be published), `docs/T3_Software_Design.md` (architecture and decisions D1–D4).

## Scope

**In scope (v1.0):** one static page `htdocs/index.html` with Hero, About, Teaching + UNT mini-quiz, Projects (filter + dialog), Skills, Education/Experience timeline, Contact (form + copy buttons); `credits.html`; `404.html`; EN / RU / KZ; light/dark theme.

**Out of scope — do not add, even if it seems helpful:**
- authentication, accounts, admin panels, server-side code, databases, PHP;
- analytics, trackers, cookie banners, third-party scripts or iframes;
- CDN links (Tailwind Play CDN, unpkg, Google Fonts API) — all assets are built locally;
- runtime machine translation APIs;
- JavaScript frameworks or runtime libraries (React, Alpine, jQuery, DOMPurify, animation libraries).

If a task seems to need one of these, stop and ask the author.

## Stack and constraints

- Hosting: **InfinityFree** (Apache, static files + PHP, **no Node.js**). Only the `htdocs/` folder is uploaded.
- HTML5 + **Tailwind CSS v4** compiled by `@tailwindcss/cli` + **Vanilla JS ES modules**, no bundler.
- Fonts (Inter, JetBrains Mono — latin, cyrillic, cyrillic-ext) and Lucide icons are copied from npm by `scripts/build-assets.mjs`.
- Contact form posts to **Web3Forms** (`https://api.web3forms.com/submit`) — the only runtime third-party request.

## Commands

```bash
npm install            # dev tools only (Tailwind CLI, Fontsource, lucide-static)
npm run build          # copy fonts + icon sprite + licences, compile htdocs/css/styles.css
npm run watch          # rebuild CSS while editing
npm run check:i18n     # en/ru/kk dictionaries and data.js translations are complete
npm run check:content  # lists TODO(author) fields still empty in data.js (release gate)
npm run check          # both checks
npm run serve          # http://localhost:8080 (python3 static server)
```

Run `npm run build && npm run check:i18n` after every change. Never commit with a failing i18n check.

## Repository map

```
htdocs/                 ← deployed to InfinityFree
  index.html            page skeleton; every text has data-i18n / data-i18n-attr
  credits.html, 404.html
  .htaccess             HTTPS redirect, CSP, headers, caching
  css/styles.css        BUILD OUTPUT — do not edit, edit src/input.css
  fonts/, icons/, licenses/   BUILD OUTPUT
  js/app.js             entry: theme, mobile menu, scroll spy, reveal, init
  js/i18n.js            t(), pick(), setLanguage(), language detection
  js/locales/{en,ru,kk}.js   UI strings (same keys in all three)
  js/data.js            ALL content, each text as { en, ru, kk }
  js/render.js          builds sections from data.js
  js/quiz.js            FR-6
  js/contact.js         FR-8 validation + Web3Forms
  js/utils.js           el(), icon(), storage, toast(), format()
  js/theme-init.js      runs before paint (classic script, CSP-safe)
  js/page.js            entry for credits.html / 404.html
src/input.css           Tailwind source + design tokens
scripts/                build-assets, check-i18n, check-content
docs/                   T1, T2, T3, T6 documents
```

## Conventions

- **Semantic HTML5**: `header`, `nav`, `main`, `section[aria-labelledby]`, `footer`, `dialog`, real `button`s and `label`s. One `h1`.
- **i18n is mandatory**: no visible string, `aria-label`, placeholder or `alt` may be hard-coded in JS or HTML without a key. New UI string → add the key to **all three** `locales/*.js`. New content → `{ en, ru, kk }` in `data.js`. Kazakh language code is `kk` (not `kz`). Write natural Kazakh and Russian, not word-for-word translations, and flag new strings for the author's review.
- **XSS**: build DOM with `el()` / `textContent`. `innerHTML`, `insertAdjacentHTML`, `document.write` and inline event handlers are forbidden. User input is never rendered back into the page.
- **External links**: `target="_blank" rel="noopener noreferrer"`.
- **CSP**: no inline `<script>` or `style=""`; new third-party origins require an update to `.htaccess` and a justification in `docs/T3_Software_Design.md`.
- **Accessibility (WCAG 2.1 AA)**: contrast ≥ 4.5:1 (use the tokens in `src/input.css`), visible focus, touch targets ≥ 44×44 px (`min-h-11`), `aria-live` for dynamic messages, respect `prefers-reduced-motion`.
- **Content truth**: never invent achievements, numbers, project names, dates, employers or school names. Missing facts stay `null`/empty with `// TODO(author)`; renderers hide empty data.
- **Privacy**: never add phone numbers, home address, IIN, grades/GPA, documents or personal photos of other people (see T2).
- **Secrets**: none in the repo. The Web3Forms access key is public by design and is the only key allowed.
- **Traceability**: reference requirement IDs in comments (`// FR-6`), commit messages and `PROMPT_LOG.md`.
- **No dead code**: remove unused functions, exports, classes and packages.

## Acceptance criteria (Definition of Done)

| ID | Done when |
| --- | --- |
| FR-1 | Every nav link scrolls to its section; on < 1024 px the menu button opens a drawer (`aria-expanded`); Esc closes it and returns focus to the button; a link click closes it, scrolls to the section and focuses its heading. |
| FR-2 | Name, both roles and the identity paragraph are visible above the fold at 360 px; "Print CV" opens a print layout without header, form or quiz. |
| FR-3 | Filter chips show only matching projects and set `aria-pressed`. Section and nav item are hidden while there are no projects. |
| FR-4 | Project dialog opens from "Details", traps focus (native `<dialog>`), closes on Esc / × / backdrop and returns focus. |
| FR-5 | Skill chips highlight the chosen category; works by keyboard. |
| FR-6 | 3 questions; "Check" without a choice shows a prompt; right/wrong feedback + steps in the current language; result 0–3/3; restart. Feedback is in an `aria-live` region. |
| FR-7 | Timeline shows KBTU, school, teaching, mentoring, current work; no grades anywhere. |
| FR-8 | Empty submit → four inline errors, focus on first invalid field; `<`/`>` in name rejected; invalid email rejected; valid submit → Web3Forms → success message; network error → error message, input kept. |
| FR-9 | Theme toggle switches and persists across reloads; no flash of the wrong theme. |
| FR-10 | Copy buttons put the exact value in the clipboard and show a translated toast. |
| FR-11 | EN/RU/KZ switch all texts without reload, set `html[lang]` to `en`/`ru`/`kk`, update `<title>`, persist; `npm run check:i18n` passes. |
| FR-12 | About shows Now, interests, activities, plans (achievements once provided). |
| NFR-1 | No horizontal scroll at 360, 768, 1280, 1440 px in all three languages. |
| NFR-2 | Projects, quiz, CV and contacts reachable in ≤ 2 clicks from the top. |
| NFR-3 | Full keyboard path (skip link → nav → content); Lighthouse Accessibility ≥ 95; contrast ≥ 4.5:1; reduced motion disables animations. |
| NFR-4 | DevTools Network shows only own origin (+ `api.web3forms.com` on submit); no omitted data present (T2 §2). |
| NFR-5 | `http://` redirects to `https://`; CSP header present; no `innerHTML` with data; all `_blank` links have `noopener noreferrer`; no secrets. |
| NFR-6 | Lighthouse Performance ≥ 90, FCP < 1.2 s, transfer < 1.5 MB on the deployed site. |
| NFR-7 | Adding a project, skill or timeline entry needs only a `data.js` edit. |
| NFR-8 | Every third-party asset is listed in `credits.html` with its licence; `npm run check:content` passes before release. |

Full test cases: `docs/T6_Testing_and_QA.md`.
