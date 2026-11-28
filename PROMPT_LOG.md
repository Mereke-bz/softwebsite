# PROMPT_LOG — AI workflow and agentic review

**Tools and models (Task #07):**

| Role | Tool | Model |
| --- | --- | --- |
| Planning, design, implementation, testing | Claude app (agentic workspace with shell, browser automation and documents) | Claude Opus 5.5 (`claude-opus-5-5`) |
| Independent code reviewer | a separate sub-agent started from the same session; it had not seen the code being written | Claude Opus 5.5 |
| Measurements | Playwright + Google Chrome (headless), Lighthouse 12 | — |

**Context engineering.** Every prompt gave the assistant the slide text, the previous documents (T1 → T2 → T3), the hosting limits (InfinityFree, no Node.js) and the repository map, not a vague one-line request. From Task #04 on, `AGENTS.md` is the single source of scope, commands, conventions and acceptance criteria.

The complete prompts and responses are exported from the chat into `03_AI_Evidence.pdf`. This file records what each exchange produced and what the author changed.

---

## 1. AI exchanges

| # | Phase | Prompt (summary; exact text in 03_AI_Evidence.pdf) | Output | Author's evaluation |
| --- | --- | --- | --- | --- |
| 1 | Planning | Slides "Assignment details" and "Project brief" + draft T1 (audience, scope, 10 FR, 7 NFR) | Requirements check | AI found 6 conflicts between the draft and the slides: English-only v1.0, wrong hosting, missing school/subjects/plans, PDF CV vs. "no documents", form without a backend, incomplete privacy NFR. All fixed in T1. |
| 2 | Planning | Task #02 slides + clarifications (InfinityFree, static, no auth) | Software Design Specification (structure, traceability, plan), T2 content | Accepted. Language code corrected: `kk` is Kazakh, `kz` is the country. |
| 3 | Design | Task #03: sitemap, wireframes, Mermaid UML, decisions | `docs/T3_Software_Design.md` | Accepted. The request asked for "CDN Tailwind/Lucide + Google Fonts"; AI proposed build-time assets instead (decision D4: privacy NFR-4, speed NFR-6). Author agreed. |
| 4 | Implementation | Task #04 initial prompt (verbatim below) + Task #05 + Design reference | v0.1: `AGENTS.md`, `README.md`, all of `htdocs/` | First usable output (see §2). Content without facts left as `TODO(author)` instead of invented. |
| 5 | Implementation / i18n | Task #05: UTF-8, Kazakh glyphs, 100% translations, key check | `kk.js`, `ru.js`, `scripts/check-i18n.mjs`, Fontsource cyrillic-ext subsets | Accepted. Kazakh and Russian texts to be proofread by the author (NFR-8). |
| 6 | Testing / debugging | Task #06: ≥ 12 tests across 8 categories | `docs/T6_Testing_and_QA.md`; Playwright run; Lighthouse | Bugs the AI found and fixed in its own output: (a) Tailwind v4 build error `Cannot apply unknown utility class btn` → component classes rewritten; (b) Lucide has no `github` icon → removed from the sprite; (c) full-page screenshots looked empty → cause: reveal animation, verified with reduced motion. |
| 7 | Review | Task #07: independent review against requirements, security, accessibility, maintainability | 13 findings (§3) | Each important finding re-checked in the browser before acceptance. |
| 8 | Refactoring | Apply accepted findings | Fixes R1–R12 (§3) | Re-run: smoke test, `check:i18n`, Lighthouse. One fix (R5) failed the re-check at first and was reworked. |
| 9 | Implementation (content) | Author's real data (specialty, subjects, school, ARYSTAN ONLINE 2.0, stack, achievements, contacts) + profile photo + request for a `setup_project.py` installer | v0.2: `data.js` filled in three languages, Hero photo with "MB" fallback, Telegram link, `setup_project.py` | AI kept facts exactly as given: AIESEC worded as "reached the interview stage" (not "selected"); no stack invented for ARYSTAN ONLINE 2.0; photo resized and EXIF removed; specialty changed everywhere from "Software Engineering" to "Computer Engineering & Software". |

### Exact initial prompt for the implementation (Task #04)

> Переходим к **Task #04 | Vibe-coded implementation**. Все требования из Task #01, Task #02 и архитектура из Task #03 зафиксированы.
>
> Перед генерацией основного кода сайта и в процессе разработки строго соблюдай правила Task #04:
>
> 1. **Файлы документации для репозитория (создай их первыми):**
>    - **`AGENTS.md`** (инструкция для ИИ-ассистента в репозитории): опиши границы проекта (Scope & Exclusions), стек (HTML5 + Tailwind CSS + Vanilla JS для статического хостинга InfinityFree), конвенции кода (семантический HTML5, WCAG AA контраст, обязательный `i18n` для `EN/RU/KZ`, XSS-санитизация, запрет на фейковые данные и секреты), структуру файлов и критерии приёмки (Acceptance Criteria по `FR-1..FR-11` и `NFR-1..NFR-7`).
>    - **`README.md`**: описание проекта, обзор архитектуры, инструкция по локальному запуску и деплою на InfinityFree, а также ссылки на документацию (`T1`, `T2`, `T3`, `AGENTS.md`, `PROMPT_LOG.md`).
>    - **`PROMPT_LOG.md`**: заготовка журнала промптов, куда я вставлю свой точный начальный промпт и зафиксирую первый рабочий релиз (v0.1).
>
> 2. **Генерация первой рабочей версии (First Usable Output):**
>    - Напиши чистый, семантический HTML5 (`index.html`), конфигурацию/стили Tailwind CSS и модульный Vanilla JS (`js/app.js`, `js/i18n.js`, `js/data.js`).
>    - Вынеси весь контент (переводы `EN / RU / KZ`, список проектов, навыки, таймлайн с КБТУ и школой, вопросы мини-квиза по математике/информатике) в отдельные JS-модули, чтобы контент был отделён от HTML-разметки.
>    - **Никаких заглушек (`Lorem ipsum`), фейковых отзывов или выдуманного опыта** — используй только реальные данные из моего профиля (студент 3-го курса КБТУ по Software Engineering, преподаватель математики и информатики по подготовке к ЕНТ, ментор студентов).
>    - Убедись, что в коде нет неиспользуемых функций, лишних библиотек или захардкоженных секретов.
>
> 3. **План коммитов для GitHub:**
>    - В конце ответа предложи список из 5–6 осмысленных Git-коммитов (…), чтобы я мог пошагово залить проект в репозиторий.

---

## 2. First usable output — v0.1

- **Date:** 28.11.2026
- **Commit:** `<paste the hash of the commit "feat(ui): …" after pushing>`
- **What works:** EN/RU/KZ switching with `html[lang]`, light/dark theme, desktop and mobile navigation, Hero, About, Teaching with the 3-question UNT quiz, Skills filter, timeline, contact form validation, credits and 404 pages, HTTPS/CSP `.htaccess`.
- **Measured locally:** 0 console errors, 0 failed requests, no horizontal scroll at 360/768/1280/1440 px; Lighthouse Desktop 100/100 (performance/accessibility), Mobile 99/100, FCP 1.6 s on the simulated slow-4G profile.
- **Known gaps (by design, not invented):** contacts, Web3Forms key, projects, school, subjects, dates and achievements are `TODO(author)` in `htdocs/js/data.js`; the page hides them. `npm run check:content` lists 13 items.

---

## 2a. Release v0.2 — real content

- **Date:** 28.11.2026 · **Commit:** `<paste hash of "feat(content): …">`
- **Changes:** author's data in `htdocs/js/data.js` (EN/RU/KZ), profile photo `htdocs/assets/profile.jpg` (600×800, no EXIF) with initials fallback, Projects section visible (ARYSTAN ONLINE 2.0), Telegram link.
- **Measured locally:** 0 console errors, no horizontal scroll at 360–1440 px; Lighthouse Desktop 100/100/100/100; Mobile 98/100/100/100, FCP 1.6 s, LCP 2.3 s, 264 KiB (`docs/evidence/lighthouse-*-v0.2.json`).
- **Still open:** Web3Forms access key (`npm run check:content`); optional dates in the timeline.

---

## 3. Agentic review (Task #07)

**Prompt to the reviewer (summary):** "You are a senior front-end reviewer. Read AGENTS.md, T1, T2, T3, then every file in `htdocs/`, `src/`, `scripts/`. Review against requirements, security, accessibility and maintainability. Also suggest improvements beyond the scope, but label whether they fit the constraints. For each finding give the area, severity, file:line evidence, a concrete fix, and how you verified it. Do not modify files."

**How the author verified:** every high or medium finding was reproduced in Chrome with Playwright before the fix and re-checked after it (`document.activeElement`, `aria-live` content, computed colours, Lighthouse audits).

### 3.1 Summary

| Decision | Count | Findings |
| --- | --- | --- |
| Accepted | 11 | R1, R2, R3, R4, R5, R6, R7, R8, R9, R10, R12 |
| Corrected (adapted before applying) | 2 | R13a, R11 |
| Rejected | 2 | R13b, R13d |
| Deferred | 1 | R13e |

### 3.2 Accepted suggestions

| ID | Area | Finding (reviewer's evidence) | Author's verification | Fix |
| --- | --- | --- | --- | --- |
| R1 | Accessibility · FR-5, FR-3 | `render.js`: each filter click rebuilt all chips, so the focused button disappeared | Before: Enter on "Languages" → `document.activeElement` = `BODY`. After: focus stays on "Languages", `aria-pressed=true` | `renderFilters()` creates chips once (`data-value`) and then only updates text and `aria-pressed` |
| R2 | Accessibility · FR-6 | `quiz.js`: the final score was written to `<legend>`, not the `aria-live` region; `aria-labelledby` on a plain `div` | Before: live region `''` at the result step. After: `'Correct answers: 2 of 3.'`; `#quiz` is a `SECTION` | Result rendered into `#quiz-feedback`; `div#quiz` → `section` |
| R3 | Accessibility · WCAG 2.5.3 | Language buttons show "KZ" but are named "Kazakh" → voice users cannot say "click KZ". Lighthouse also flagged the logo link ("mereke.b" named "Home") | Lighthouse `label-content-name-mismatch` failed, then passed after the fix | `lang.*` labels → "KZ — Kazakh" / "KZ — казахский" / "KZ — қазақ тілі"; logo `aria-label` removed, so its name is its visible text |
| R4 | Accessibility · WCAG 1.4.11 | Form field border `#e7e2d6` on `#faf8f3` = 1.22:1 (needs 3:1) | Recomputed contrast | New token `--field`: `#857f73` (3.75:1 light), `#617080` (3.65:1 dark) |
| R5 | Requirements · FR-1 | Clicking a drawer link left focus on `BODY`; T3 promised scroll lock and backdrop close that do not exist; T3 said "< 768 px", code uses 1024 | First fix still gave `BODY`: the browser's own fragment jump resets focus. Second fix verified: focus = `contact-title`, hash `#contact`, heading 71 px from top (under the 64 px header) | Handler prevents the default jump, scrolls with `scrollIntoView` (instant for reduced motion) and focuses the section heading; T3 corrected (1024 px, no scroll lock) |
| R6 | NFR-8 · licences | OFL licences were copied to the repo root only, but fonts are redistributed from `htdocs/fonts`; `credits.html` showed bare licence names | `GET /licenses/Inter-OFL-1.1.txt` → 200; 4 licence links on `credits.html` | `build-assets.mjs` also copies licences to `htdocs/licenses/`; licence names link to the texts |
| R7 | Maintainability | `new URL(...).pathname` breaks in folders with spaces or Cyrillic names and on Windows | Ran the scripts from `/tmp/dir with space` | `fileURLToPath()` / `pathToFileURL()` in all three scripts |
| R8 | Requirements · T3 D3 | On a send error the form did not offer the work email as T3 promised | Code reading | `contact.writeDirectly` + `mailto:` link built with `el()` when the email is set |
| R9 | Maintainability · dead code | Unused: key `quiz.legend`, icon `check`, exports `validate` and `renderAll` | `grep` over `htdocs/` | Removed or un-exported; `check-i18n.mjs` now also fails on **unused** keys |
| R10 | i18n | Theme button `aria-label` hard-coded in English; the "Sending…" label reverted if the language changed during sending | Code reading | `data-i18n-attr` added; `sending` flag re-applied on `langchange` |
| R12 | FR-2 print CV | GitHub/LinkedIn links were hidden in print; dark theme printed dark cards | Print media emulation: links `display:flex` after the fix | `no-print` removed from profile links; `@media print` resets colour tokens to black on white |

### 3.3 Corrected suggestions

| ID | Reviewer suggested | Why it could not be applied as is | What was done instead |
| --- | --- | --- | --- |
| R13a | Add `?v=<version>` to `styles.css` / `app.js` URLs so a redeploy does not mix old and new files | There is no bundler. Static imports inside ES modules (`import … from './i18n.js'`) cannot carry a version without rewriting every file on each release, which goes against D1/D4 (no bundler, InfinityFree upload = copy a folder) | `.htaccess`: CSS and JS get `Cache-Control: no-cache`, so the browser revalidates with ETag after each deploy; fonts and icons keep long caching |
| R11 | Add HSTS (`Strict-Transport-Security`) | InfinityFree SSL is issued manually and can lapse; HSTS before working HTTPS would lock visitors out of the site | `upgrade-insecure-requests` added to the CSP now; the HSTS line is in `.htaccess` but commented out, with instructions to enable it after TC-15 passes |

### 3.4 Rejected suggestions

| ID | Reviewer suggested | Reason for rejection | Evidence |
| --- | --- | --- | --- |
| R13b | `<link rel="modulepreload">` for `i18n.js`, `data.js` and the three locale files, to flatten the module waterfall (NFR-6) | Measured, and it made NFR-6 **worse**: on the slow-4G mobile profile the preloads compete with the CSS and fonts needed for the first paint | Lighthouse Mobile: before 99 / FCP 1.6 s → with preload 95 / FCP 2.2 s → reverted, 99 / FCP 1.6 s (`docs/evidence/lighthouse-mobile-*.json`) |
| R13d | `hreflang` alternates, separate URLs per language and a sitemap so RU/KK pages get indexed | Out of scope: T3 decision D2 chose one page with client-side dictionaries and accepted "search engines see the English version" as a trade-off; separate language URLs mean three copies of the page or server-side rendering, which T1 excludes (static single page, no server code) | `docs/T3_Software_Design.md` §6 D2 (cons); `docs/T1_Requirements.md` Exclusions and Constraints |

The reviewer also listed "a runtime library such as DOMPurify, a framework or analytics" as something **not** to do; this matches `AGENTS.md` (no runtime libraries, no trackers) and needed no action.

### 3.5 Deferred

| ID | Suggestion | Plan |
| --- | --- | --- |
| R13e | Node unit tests for `validate()` and the quiz answers | v1.1: `node --test` with no extra packages. Covered for now by TC-08, TC-09 and TC-11 in T6 |

---

## 4. Proofreading log (Task #05)

| Dictionary | Proofread by | Date | Changes |
| --- | --- | --- | --- |
| `kk.js` + Kazakh texts in `data.js` | *author* | | |
| `ru.js` + Russian texts in `data.js` | *author* | | |
| `en.js` + English texts in `data.js` | *author* | | |
