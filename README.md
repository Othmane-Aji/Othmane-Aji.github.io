# Portfolio — Othmane Aji (Dossier n° 500)

Static interactive portfolio built with zero-build HTML5, CSS3, and vanilla ES JavaScript (`index.html`, `styles.css`, `i18n.js`, `app.js`). Runs directly on **GitHub Pages** with no build pipeline or secrets.

## Files
- [index.html](index.html) — Semantic 5-act story structure, FR/EN toggle, detective board, and simulation shell.
- [styles.css](styles.css) — Fixed dark night theme, paper dossiers, police-tape yellow, evidence red, responsive rules (375 / 768 / 1440 px), reduced-motion support.
- [i18n.js](i18n.js) — Single source of truth for all French (default) and English copy, strictly sourced from the CV.
- [app.js](app.js) — Skippable < 3s intro, 5-step investigation rail, LogSolveAI interactive architecture diagram, LoRA before/after toggle, draggable/keyboard detective board, and fictional pipeline simulation.

## Privacy & CV download
- `CV_OTHMANE_AJI_AI_DS.pdf` is **excluded via `.gitignore`** because it contains a phone number and photo.
- When you have a **public PDF without phone number or photo**, place it in the root folder (e.g. `CV_Othmane_Aji_public.pdf`) and update `PUBLIC_CV_URL` in [i18n.js](i18n.js):
  ```js
  window.PORTFOLIO_CONFIG = {
    PUBLIC_CV_URL: './CV_Othmane_Aji_public.pdf',
    ...
  };
  ```

## Deployment & updates (GitHub Pages)
1. Push this repository to GitHub (e.g., `main` branch).
2. In GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/root`)**.
3. To update copy, metrics, or translations: edit `i18n.js`, commit, and push. No build step is needed.

## Items to verify manually
- **LogSolveAI data flow**: current diagram uses `Cloud Logging → Pub/Sub → Eventarc → Cloud Run` with branches to `Gitea API`, `Langfuse`, and `BigQuery`. Confirm the exact Cloud Logging sink routing and any additional direction arrows.
- **Specific project links**: only `github.com/Othmane-Aji` and `linkedin.com/in/othmane-aji` are linked (no invented repository URLs).
