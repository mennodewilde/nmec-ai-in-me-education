# AI in Mechanical Engineering Education — NMEC Interactive Position Paper Dashboard

Interactive living synthesis and editorial workspace for the **Netherlands Mechanical Engineering Council (NMEC)** symposium *AI in Mechanical Engineering Education* (18 November 2026, Utrecht), integrating all five Rotating Tables with the **MIT Ad Hoc Committee on AI Use in Teaching, Learning, and Research Training** report (August 2026).

## What Is Included

- `index.html`, `styles.css`, `app.js` — Zero-dependency static web dashboard in the NMEC symposium house style.
- `data/content.js` & `data/content.json` — Fully source-traced synthesis across Rotating Tables 1–5, cross-table tensions, MIT benchmark comparison, and actor-grouped action agenda.
- `sources/` — 17 shareable workshop summaries, briefing slides, flipchart photographs, symposium storyline, CAETS AI4EE report, and MIT Committee report.
- `sources/previews/` — Browser-readable HTML previews of all 5 Word (`.docx`) source documents so reviewers can read them directly online without downloading.
- `.nojekyll` — Ensures GitHub Pages serves all static files directly.

> **Privacy note:** Raw automated Whisper transcripts (`RT3-R1`, `RT3-R2`) and internal preparatory brainstorm minutes containing individual participant lists (`PRE-WO`, `PRE-HBO`) are intentionally excluded from this public repository. They remain tracked in the Source Registry as *Internal NMEC Archive* items.

## Publishing on GitHub Pages

1. Create a new **Public** repository on GitHub (e.g. `nmec-ai-me-education-dashboard`).
2. Upload the **contents** of this folder (`index.html` at the repository root) via **Add file → Upload files**.
3. Go to **Settings → Pages → Build and deployment**, set **Source** to `Deploy from a branch`, select `main` and `/ (root)`, and click **Save**.
4. Your dashboard will be live within 1–2 minutes at `https://<username>.github.io/<repo-name>/`.

## Updating Content After Editorial Review

1. Open the live dashboard and toggle **Edit Mode: ON** to revise texts, status badges, or review notes.
2. Click **Export / Draft Paper → Download `content.js`**.
3. Upload the updated `content.js` into the `data/` folder of this repository and commit changes.
