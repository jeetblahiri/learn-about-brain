# Hosting NeuroCortex × LLM on GitHub Pages

This site is built as a **zero-build, pure static web application** (`index.html`, `styles.css`, `app.js`, `simulators.js`, `data/*.js`, and `.nojekyll`)—meaning it requires no Node/Webpack build step and deploys cleanly to GitHub Pages in under a minute.

## Option A: Host as its own dedicated GitHub Repository (Recommended)

```bash
cd "/Users/jeetblahiri/Documents/neo-PhD/llm cognition/gemini/neuro-atlas-web"
git init
git add .
git commit -m "Initial commit: NeuroCortex x LLM interactive cognitive neuroscience foundation"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/neurocortex-llm.git
git push -u origin main
```

Then in GitHub:
1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Select Branch **`main`** and Folder **`/ (root)`**, then click **Save**.
4. Your site will be live within ~1 minute at `https://<YOUR_USERNAME>.github.io/neurocortex-llm/`.

## Option B: Host from a `/docs` folder in your main `llm-cognition` repository

1. Copy the contents of `gemini/neuro-atlas-web/` into a top-level `docs/` folder (or configure a GitHub Actions Pages workflow targeting `gemini/neuro-atlas-web`).
2. In **Settings → Pages**, select Branch **`main`** and Folder **`/docs`**.

## Preview Locally Anytime

```bash
cd "/Users/jeetblahiri/Documents/neo-PhD/llm cognition/gemini/neuro-atlas-web"
python3 -m http.server 8080
```

Then visit `http://localhost:8080` (or simply double-click `index.html` directly in your browser—everything works offline too!).
