# Mereke Bazarbayev — personal website

Trilingual (English / Русский / Қазақша) personal website for **SIS #01** at KBTU.
It connects three lines of work into one short story: **engineering** (Computer Engineering & Software at KBTU, backend in Java/Spring Boot and Python/Django), **teaching** (UNT preparation in mathematics and informatics, own practice tests and notes in LaTeX) and **current work** (ARYSTAN ONLINE 2.0, an educational testing platform, and mentoring junior students at KBTU).

- **Live site:** `https://<STUDENT_ID>.free.nf` — *fill in after deployment*
- **Stack:** HTML5 · Tailwind CSS v4 (built with the CLI) · Vanilla JavaScript (ES modules) · Web3Forms
- **Hosting:** InfinityFree (free subdomain, HTTPS)

## Features

| | Requirement |
| --- | --- |
| EN / RU / KZ switch without reload, saved choice, correct `html[lang]` | FR-11 |
| Hero with two roles, print-ready CV layout | FR-2 |
| About: now, interests, activities, plans | FR-12 |
| UNT mini-quiz: 3 tasks with step-by-step solutions | FR-6 |
| Projects with filter and detail dialog | FR-3, FR-4 |
| Skills with category filter | FR-5 |
| Education and experience timeline | FR-7 |
| Contact form with validation, copy email / Telegram | FR-8, FR-10 |
| Light / dark theme | FR-9 |
| Self-hosted fonts with Kazakh letters (Ә Ғ Қ Ң Ө Ұ Ү Һ І), no third-party trackers | NFR-4, Task #05 |

## Architecture

A static single page. All texts live in JavaScript modules (`htdocs/js/locales/*.js` for the interface, `htdocs/js/data.js` for content), so content is separate from markup. `i18n.js` swaps every `[data-i18n]` text and updates `<html lang>`; `render.js` builds sections from `data.js`. Language and theme are stored in `localStorage`. Fonts, icons and CSS are produced at build time, so the deployed site makes no CDN requests; the only external call is the contact form (Web3Forms).

```
htdocs/   deployed site (index.html, credits.html, 404.html, .htaccess, css/, fonts/, icons/, js/)
src/      Tailwind source (input.css)
scripts/  build and check scripts
docs/     T1 requirements · T2 content & privacy · T3 design & UML · T6 testing
licenses/ third-party licence texts
```

Design and UML diagrams: [`docs/T3_Software_Design.md`](docs/T3_Software_Design.md).

## Run locally

The built files (`htdocs/css`, `htdocs/fonts`, `htdocs/icons`, `htdocs/licenses`) are already included, so to just look at the site you only need Python 3: `python -m http.server 8080 --directory htdocs`. To change styles or run the checks you also need Node.js 18+.

```bash
npm install
npm run build        # fonts, icon sprite, licences, css/styles.css
npm run check:i18n   # all three languages complete
npm run serve        # open http://localhost:8080
```

While editing styles: `npm run watch`.

## Fill in your content

Everything shown on the page is in `htdocs/js/data.js` (text in EN/RU/KZ) and the photo is `htdocs/assets/profile.jpg`; if the photo is missing, the page shows the initials "MB". Optional empty fields (dates, project stack, LinkedIn) are hidden on the site. `npm run check:content` lists what is still required — currently only the Web3Forms key. Only add true information; see `docs/T2_Content_Privacy_Ethics.md` for what must never be published.

The contact form needs a free Web3Forms access key (create it at web3forms.com with your work email). The key is public by design, so it goes into `data.js` → `profile.web3formsKey`.

## Deploy to InfinityFree

1. `npm run build && npm run check` — both checks must pass.
2. In the InfinityFree client area create a hosting account with a free subdomain (your Student ID).
3. **SSL/TLS** → issue the free certificate for the subdomain and wait until it is active (`.htaccess` redirects all traffic to HTTPS).
4. Open the **File Manager** (or an FTP client) and upload the **contents** of `htdocs/` into the account's `htdocs/` folder. Show hidden files so `.htaccess` is uploaded too. Do not upload `node_modules/`, `src/`, `scripts/` or `docs/`.
5. Open `https://<subdomain>/` and run the deployed-site checks (TC-14…TC-16 in `docs/T6_Testing_and_QA.md`); after HTTPS works, enable the HSTS line in `.htaccess`.

Never commit FTP or account passwords. They stay in your password manager.

## Documentation

| File | Content |
| --- | --- |
| [`docs/T1_Requirements.md`](docs/T1_Requirements.md) | Audience, scope, exclusions, FR-1…FR-12, NFR-1…NFR-8, Agile plan |
| [`docs/T2_Content_Privacy_Ethics.md`](docs/T2_Content_Privacy_Ethics.md) | Content inventory, data classification, risk assessment |
| [`docs/T3_Software_Design.md`](docs/T3_Software_Design.md) | Sitemap, wireframes, UML (Mermaid), architecture, decisions, licences |
| [`docs/T6_Testing_and_QA.md`](docs/T6_Testing_and_QA.md) | Traceability matrix and test cases |
| [`AGENTS.md`](AGENTS.md) | Scope, commands, conventions and acceptance criteria for AI assistants |
| [`PROMPT_LOG.md`](PROMPT_LOG.md) | AI exchanges and the agentic review |
| [`04_Demo.txt`](04_Demo.txt) | Submission details |

## Licence

The site's code and texts © 2026 Mereke Bazarbayev, all rights reserved. Third-party components and their licences: `htdocs/credits.html` and `licenses/`.
