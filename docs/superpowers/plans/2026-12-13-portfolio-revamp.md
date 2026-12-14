# Portfolio Revamp Implementation Plan

> **For agentic workers:** Implement task-by-task. Owner approves via local preview (`yarn dev` → http://localhost:4000). **Do not git push.**

**Goal:** Replace the Prezi world UX with a warm editorial vertical portfolio (light default + dark toggle) that converts HR/HM views into outreach.

**Architecture:** Jekyll data-driven sections in a linear `_layouts/default.html` stack; CSS design tokens for light/dark; vanilla JS for theme, `?role=` lens, project filters, copy-email.

**Tech Stack:** Jekyll 4.3, Gulp, SCSS, vanilla JS (drop jQuery dependency if unused)

**Spec:** `docs/superpowers/specs/2026-12-13-portfolio-revamp-design.md`

## Global Constraints

- No push until owner explicitly approves local site
- `mailto:varunnayyar2084@gmail.com` only (no Formspree)
- Resume: `assets/resume.pdf` opens in new tab
- TA dates: Sep 2025 – Dec 2025
- Flagships: Crypto (no live demo), Healthcare Fraud, Supply Chain Optimizer
- Cert Microsoft Learn URLs as in spec

## Tasks

### Task 1: Config + data
- Update `_config.yml` (email, headline, resume path, drop formspree)
- Rewrite `_data/projects.yml`, `timeline.yml` (bullets), `certifications.yml` (urls), `lens.yml`, wire skills YAML

### Task 2: Layout + includes
- Linear `default.html`; new hero, lens, sections; simplify navbar/footer; stop including world/preloader

### Task 3: Styles
- Replace `_sass/main.scss` with token-based warm light + dark theme

### Task 4: JS
- Rewrite `_js/app.js`: theme, role lens, filters, copy email, scroll nav

### Task 5: Verify local
- Ensure gulp rebuilds; open http://localhost:4000; fix obvious breakage
