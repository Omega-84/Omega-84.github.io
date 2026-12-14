# Dark Luxury Portfolio Rebuild — Design

**Date:** 2026-12-13  
**Status:** Implementing (owner opted to review in browser)  
**Approach:** C — full UI rebuild (Dark Luxury), same Jekyll content spine  
**Deploy:** Local only until explicit push approval

---

## Intent

Rebuild the portfolio’s visual and interaction language as **Dark Luxury**: warm near-black, one electric amber accent, type-led hierarchy, sparse borders, premium SaaS/AI-tool signal. Goal unchanged: convert HR/HM views into outreach for DE / AI Eng / DS / BI / Analytics Eng.

Content (`_data/`, resume, certs, projects, role lens, mailto, resume PDF) stays the source of truth. The **chrome** changes.

## Why C (not A/B)

A/B restyle the parchment system. C replaces it with a product-grade dark shell so the site feels like a funded tool, not a paper CV — matching the Dark Luxury reference ([skillsui.app/skills/dark-luxury](https://skillsui.app/skills/dark-luxury)).

## Visual system

### Color (one accent)

| Token | Value | Use |
|-------|--------|-----|
| `--bg` | `#0C0B0A` | Page (warm near-black, not `#000`) |
| `--bg-elevated` | `#141210` | Subtle bands |
| `--surface` | `#1A1816` | Cards / panels |
| `--surface-2` | `#221F1C` | Nested / hover |
| `--line` | `#2E2A26` | Rare separators |
| `--text` | `#F2EDE4` | Headlines |
| `--muted` | `#A39E94` | Body |
| `--dim` | `#7A756C` | Labels |
| `--accent` | `#D4A03C` | **Only** primary CTA, active lens, 1–2 key figures, focus ring |
| `--accent-soft` | `rgba(212,160,60,0.14)` | Soft highlight wash |

No second brand color (no forest green). Links use muted → accent on hover.

### Typography

- **Display:** Syne (600/700) — confident, modern luxury sans  
- **Body / UI:** DM Sans (400/500/600)  
- Large hero name; tight tracking on labels; body never pure white

### Depth & motion

- Surfaces: solid fills only (no dual-tone card gradients)  
- Primary CTA: thin accent border + soft outer glow (Dark Luxury signature)  
- Cards: 1px `--line` or hairline; hover lift 1–2px  
- Section enter: existing fade/slide; respect `prefers-reduced-motion`  
- Kill parchment grain / foxing overlays

### Theme

- **Dark Luxury only** — remove light parchment theme and sun/moon toggle  
- Boot script always sets `data-theme="dark"` (or drop `data-theme` and use `:root` only)

## Layout / UI rebuild (chrome)

Keep section order: Hero → Experience → Role lens → Projects → Skills → Certs → Education → Contact.

| Area | Rebuild |
|------|---------|
| **Nav** | Minimal sticky bar: wordmark · section links · Resume · Email (accent CTA). No theme toggle. |
| **Hero** | Full-bleed dark stage: photo in restrained frame (desaturated slightly); eyebrow in accent mono/smallcaps; name large; tagline muted; availability as quiet meta row; **Email** (glow CTA) + **Resume** (ghost); LinkedIn/GitHub as text links. Figure strip: 6 solid metric tiles; accent only on `3.5+` and `5×` (or `$11M` — pick credentials). |
| **Experience** | Timeline as elevated panels; brass→accent left rule; denser type; tokens as quiet chips |
| **Role lens** | Pill row; active = accent fill/border; inactive ghost |
| **Flagships** | Media + body split panels; media sits on `--surface-2` (no sepia parchment filter); links accent on hover |
| **Skills / Certs / Edu** | Same data, quieter cards, less border chrome |
| **Contact** | Accent primary mailto; copy-email secondary |

## Content / behavior (unchanged)

- Role lens `?role=` + dim non-matching projects/skills/certs (not timeline)  
- Cert verified links; `/assets/resume.pdf`; `mailto:varunnayyar2084@gmail.com`  
- Crypto video + poster; Supply Chain live demo  
- Analytics IDs / tracking hooks as today

## Non-goals

- React/Next rewrite; custom domain; blog; CMS  
- Pipeline-nav demo (already reverted)  
- Live SQUEKY demo link  
- `git push` until owner says so  
- Reintroducing parchment light mode

## Anti-goals

- Accent on everything (kills luxury)  
- Pure `#000` + neon cyan/purple  
- Card wash gradients  
- Busy glow / particle / canvas chrome

## Success

- First viewport reads “premium dark product,” not template CV  
- Recruiter still gets YoE / metrics / Email / Resume in ~20s  
- Accent appears ≤ ~5 places above the fold  
- Mobile: nav hamburger, readable figures 2-col, no overflow

## Implementation sketch (after approval)

1. Spec approved → short plan  
2. Replace fonts + tokens + global ground in `_sass/main.scss`  
3. Restyle components (nav → contact) to Dark Luxury patterns  
4. Remove theme toggle from navbar + simplify boot script  
5. Soften photo/project image treatment for dark grounds  
6. Local verify (`yarn dev`); no push

---

**Approve this design?** Reply `approved` (or note edits: e.g. keep light toggle, accent on `$11M` instead of certs).
