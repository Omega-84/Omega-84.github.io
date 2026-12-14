# Portfolio Revamp Design — Warm Editorial + Dark Toggle

**Date:** 2026-12-13  
**Status:** Draft — awaiting approval  
**Goal:** Convert HR/HM portfolio views into outreach and land a job across DE / AI Eng / DS / BI / Analytics Eng roles (any company/industry).

---

## Intent

Replace the Prezi-style zoomable circle canvas with a highly simple, warm, professional vertical portfolio that a recruiter can scan in ~20 seconds and a hiring manager can dig into for proof. Preserve aesthetic character (warm paper + forest/brass accents) with an optional dark mode. Do **not** push to GitHub Pages until the owner explicitly approves local changes.

## Why this is failing today (diagnosis)

- Circle/zoom UX adds friction; recruiters bounce before seeing proof.
- Experience has titles/tags only — impact lives only on the resume.
- Crypto Market Analytics Platform (strongest multi-role proof) is under-featured and unlinked.
- Contact form is a placeholder; Drive resume link adds friction; identity splits across titles/emails.

## Goals

- One scannable vertical page: hero → role lens → flagships → experience → skills/certs → education → contact.
- Role lens (`All` / DE / AI / DS / BI) that highlights matching projects, skills, and a short headline angle; shareable via `?role=`.
- Verified Microsoft cert links; static resume PDF opens in a new tab; `mailto:varunnayyar2084@gmail.com` only (no Formspree).
- Content and dates aligned with `master_resume.txt` (TA = Sep 2025–Dec 2025).
- Warm-on-the-eyes light default + dark mode toggle (preference persisted).

## Non-goals

- Custom domain, blog, CMS, React/Next rewrite.
- Live SQUEKY/Crypto Streamlit demo link (not ready yet — leave slot for later).
- Pushing to remote / deploying until explicit owner approval.
- Keeping the world/zoom canvas, particles, AOS, typed carousel, or deck UI.

## Anti-goals

- Looking “busy/creative” at the cost of scanability.
- Inflating project count with equal-weight rows (reads junior).
- Broken CTAs (form, Drive gate, unverified certs).

## Constraints

- Stay on **Jekyll 4.3 + Gulp + GitHub Pages** (user site `Omega-84.github.io`).
- Local verify with `yarn dev`; **no `git push`** until owner says so.
- Prefer data-driven content in `_data/` (no orphaned YAML).
- Mobile-first readable; sticky nav must not obscure content.

---

## Approaches considered

| | A Warm Editorial Paper | B Warm Forest Dark only | C = A + dark toggle *(chosen)* |
|--|--|--|--|
| Recruiter default | Best (bright office screens) | Weaker for non-tech HR | Best |
| Brand continuity | New light skin | Keeps current palette | Both |
| Scope | Medium | Medium | Medium + small CSS vars |

**Chosen: C** — light warm editorial default, dark mode toggle using CSS custom properties.

---

## Visual system

### Light (default)

- Page: `#FAF8F4` (alabaster)
- Surface/cards: `#F2EDE4` (linen) with 1px `#E5DFD3` border
- Text: `#1F2421` / muted `#5C635E`
- Accent: forest `#1B4332`, brass `#B07D3B`
- Fonts: Instrument Serif (display) + DM Sans (UI/body) — already used

### Dark

- Page: `#10201C`, surface `#183029`, text `#EFE8D8`, muted `#9BC4B0`
- Accent: brass `#D9A441` / soft `#E8BD6A`, forest borders `#2C4A41`

### Motion (subtle, 2–3 intentional)

1. Soft fade/slide-up on section enter (IntersectionObserver, reduced-motion respected).
2. Role lens: active pill + ~150ms highlight transition on matching cards.
3. Theme toggle icon crossfade.

No parallax, no canvas zoom, no particle fields.

### Layout sketch (desktop ~960–1040px content width)

```
[ sticky nav: VN | Experience | Projects | Skills | Certs | Resume | Email | ☾ ]
────────────────────────────────────────────────────────────────────────────
[ photo ]  Varun Nayyar
           Data & AI Engineer · pipelines, models, and BI that move revenue
           Boston, MA · Open to relocate · Available immediately
           [ Email me ] [ Resume ] [ LinkedIn ] [ GitHub ]
           $11M ARR · +28% acquisition · −32% defaults · 95.5% ROC-AUC
────────────────────────────────────────────────────────────────────────────
Role focus: ( All ) ( Data Eng ) ( AI Eng ) ( Data Science ) ( BI / Analytics )
────────────────────────────────────────────────────────────────────────────
Flagship projects (3 cards, lens-aware) …
More projects (compact rows + filters) …
Experience (bullets) …
Skills · Certifications (verified) · Education …
Contact band: mailto + copy + LinkedIn + GitHub
```

Mobile: single column; nav collapses to a simple hamburger or horizontal scroll links; photo smaller above name.

---

## Information architecture

### 1. Hero

- Photo: `assets/img/profile-800.jpg`
- **Unified headline:** `Data & AI Engineer`
- **Subline:** `I build production pipelines, ML models, and BI systems that move business numbers.`
- Availability pill: `Boston, MA · Open to relocate · Available immediately`
- CTAs: `mailto:varunnayyar2084@gmail.com`, Resume PDF (new tab), LinkedIn, GitHub
- Metrics (from `_data/figures.yml`, keep unless builder finds better set): `$11M ARR`, `+28% acquisition`, `−32% defaults`, `95.5% ROC-AUC`

### 2. Role lens switcher

Pills: `All` | `Data Eng` | `AI Eng` | `Data Science` | `BI / Analytics`  
URL: `?role=all|de|ai|ds|bi` (default `all`; sync on load and on click; `history.replaceState`).

Behavior:

- Updates a one-line **lens blurb** under the pills (see copy table).
- Adds `is-emphasized` / `is-dimmed` classes on flagship + more-projects + skill groups.
- Does **not** hide content entirely (dim/reorder emphasis only) so Cmd+F and print still work.

| Lens | Blurb |
|------|--------|
| All | End-to-end data & AI: pipelines, models, agents, and self-service analytics. |
| DE | Idempotent ELT, medallion warehouses, orchestration, and cloud infra. |
| AI | LLM apps, RAG/guardrails, agents, and evaluation for production use. |
| DS | Classification/propensity models, feature work, and business lift. |
| BI | Semantic models, Power BI/Tableau, and decision-ready reporting. |

### 3. Projects (content decision)

**Flagships (always visible as large cards; emphasis shifts by lens):**

| # | Project | Primary lenses | Links |
|---|---------|----------------|-------|
| 1 | **Crypto Market Analytics Platform** | DE, BI, AI (NL-to-SQL agent) | GitHub `Omega-84/crypto-analysis` only; **no live demo yet** (placeholder omitted until ready) |
| 2 | **Healthcare Fraud Detection Engine** | DS, AI (MLOps) | GitHub `Omega-84/Healthcare_Provider_Fraud` |
| 3 | **Lens-aware third** (see below) | rotates emphasis | |

**Third flagship by active lens** (same three cards always in DOM; which one is “#3 featured slot” vs in “More” can stay fixed as three cards — Crypto + Healthcare + OtakuLens OR Supply Chain — with dimming):

Fixed three cards for simplicity (builder call unless owner objects):

1. Crypto Market Analytics Platform  
2. Healthcare Fraud Detection Engine  
3. **OtakuLens** (live demo + code) — strong DE + light AI (embeddings); for BI lens, emphasize **Supply Chain Optimizer** *within More* and dim OtakuLens slightly, OR swap card 3 to Supply Chain when `role=bi`.

**Builder call (preferred):** Keep **Crypto, Healthcare, Supply Chain Optimizer** as the three flagships — covers DE/AI/DS/BI with one live demo (Supply Chain). Move OtakuLens, NYC Taxi, Insurance Cross-Sell, ETL Orchestration, Movie Recs, Resume Tailoring, Inventory Forecasting, Snowflake dbt Airbnb into **More projects**.

Rationale: Crypto = production Fabric/dbt/Power BI/agent; Healthcare = ML + deploy; Supply Chain = interactive BI/analytics demo for non-ML HMs.

Each flagship card structure:

- Title + lens tags  
- 1-line problem  
- 2–3 impact bullets (from `master_resume.txt`)  
- Tech chips  
- Links: View code / Live demo (if any) / “Demo coming soon” omitted (no dead badges)

**More projects:** compact rows with filters (All / ML / Data eng / Analytics / Live demos), thumbnails optional if already in `assets/img/projects/` without layout clutter.

### 4. Experience (content decision)

Source of truth: `master_resume.txt`. Each role shows **title @ company**, dates, location if useful, **2–3 strongest impact bullets**, tech tags.

| Role | Dates | Bullets (pick top 2–3) |
|------|-------|-------------------------|
| AI Engineer @ Humanitarians AI | Feb 2026 – Present | +40% ingestion throughput; −60% hallucinations via 5 guardrails; CrewAI research workflow −80% dataset research time |
| Graduate TA @ Northeastern | **Sep 2025 – Dec 2025** | 90+ students R/LLM; Advanced SQL curriculum; −60% grading turnaround via Python automation |
| Analytics Consultant Intern @ Board Americas | Jun 2025 – Aug 2025 | FP&A + HR planning apps; −35% client planning timelines; 3+ data models / 10+ ETL pipelines |
| Data Engineer @ Varahe Analytics | Mar 2024 – Jun 2024 | −35% ETL time / −80% errors; −70% manual entry via AWS attendance system; Tableau on 19K+ stations |
| Data Scientist @ Paisabazaar | Feb 2022 – Mar 2024 | $1.2M→$11M ARR; +28% acquisition / −32% defaults; 30M+ daily bureau records / PySpark mart |

No “see CV for full history” as the only content — resume is a supplement, not the proof.

### 5. Skills

Grouped chips (Languages, ML & AI, Cloud & Infra, Data Engineering, MLOps, Analytics & BI). Lens emphasizes matching groups.

### 6. Certifications

All five with `url` to Microsoft Learn share links:

| Code | URL |
|------|-----|
| DP-700 | https://learn.microsoft.com/api/credentials/share/en-us/VarunNayyar-9665/FDE02AD9C3234B1C?sharingId=1FC62F7083E7CBF6 |
| AI-103 | https://learn.microsoft.com/api/credentials/share/en-us/VarunNayyar-9665/CED6E86BC98005E5?sharingId=1FC62F7083E7CBF6 |
| DP-800 | https://learn.microsoft.com/api/credentials/share/en-us/VarunNayyar-9665/F8320DD93E8A808A?sharingId=1FC62F7083E7CBF6 |
| PL-300 | https://learn.microsoft.com/api/credentials/share/en-us/VarunNayyar-9665/2A190B7ED0CAE225?sharingId=1FC62F7083E7CBF6 |
| DP-600 | https://learn.microsoft.com/api/credentials/share/en-us/VarunNayyar-9665/4DFCCB9550752F?sharingId=1FC62F7083E7CBF6 |

Open in new tab; show code + short name + “Verified” affordance.

### 7. Education

MS Business Analytics, Northeastern (GPA 3.8) · PG Diploma CS, IGNOU · B.Sc. Physics, Delhi — compact list.

### 8. Contact

- Primary: `mailto:varunnayyar2084@gmail.com`  
- Copy-email button  
- LinkedIn + GitHub  
- **No** Formspree / contact form fields  
- Site email in `_config.yml` updated to `varunnayyar2084@gmail.com` for consistency (remove NEU email from public site unless owner prefers both — **decision: gmail only on site**).

### 9. Resume

- Serve static file from the site, e.g. `assets/resume/Varun_Nayyar_Resume.pdf` (copy/sync from repo root `Varun_Nayyar_Resume.pdf`; retire Drive `cv_download_link` for primary CTA).  
- Link: `target="_blank" rel="noopener noreferrer"` so it opens in-browser in a new tab.  
- Keep Drive link out of nav/hero.

---

## Technical plan (high level — detail in writing-plans after approval)

1. **Rip out world UX:** Remove/stop including `world.html` canvas, HUD, world camera JS; delete or archive unused `deck.html` path; drop orphan particles/AOS references from docs later.
2. **New includes:** `hero.html`, `role-lens.html`, `section-projects.html` (rewritten), `section-experience.html` (bullets), `section-skills.html`, `section-certifications.html`, `section-education.html`, `section-contact.html`, simplified `navbar.html` + `footer.html`.
3. **`_layouts/default.html`:** Linear section stack + theme bootstrap script (apply `data-theme` before paint to avoid flash).
4. **Data:** Extend `_data/projects.yml`, `timeline.yml` (bullets + TA dates), `certifications.yml` (`url`), `skills-*.yml` wired again, `figures.yml`, new `_data/lens.yml` for blurbs/emphasis maps; update `_config.yml` (email, headline, resume path, remove Formspree).
5. **CSS:** Rewrite `_sass/main.scss` around design tokens + light/dark; keep gulp pipeline.
6. **JS:** Vanilla `app.js` — theme toggle + `localStorage`, role lens + `?role=`, project filters, copy email, light scroll-spy; remove jQuery if only used for ready (builder preference: vanilla).
7. **Docs:** Update `CLAUDE.md` edit map to match reality (post-build or as final task).
8. **Verify locally** with `yarn dev`; owner reviews; **push only on explicit approval**.

## What’s left to the builder

- Exact SCSS structure / breakpoint tokens within the palette above.  
- Whether third flagship is Supply Chain (preferred) vs OtakuLens — **default Supply Chain** unless local review prefers OtakuLens.  
- Thumbnail usage in “More projects” if it hurts density.  
- Hamburger vs scrollable mobile nav.  
- Whether to keep `assets/resume.pdf` as a duplicate of `Varun_Nayyar_Resume.pdf` or replace in place.

## Deployment / git policy

- Develop and verify only on local (`yarn dev`).  
- Commit only if/when owner asks.  
- **Do not `git push` until owner explicitly approves the local result.**

---

## Approval

Owner approval of this design unlocks `writing-plans` and implementation. Corrections welcome on: flagship trio, headline wording, gmail-only public email, and dark-toggle default (light).
