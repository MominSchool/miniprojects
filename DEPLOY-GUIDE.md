# Deploy Guide — JS Mini Projects (GitHub Pages only)

Pure vanilla JS (7 projects, no build step). This guide covers deploying to
**GitHub Pages** — the free static host GitHub provides — using **GitHub Actions**
(the recommended, automatic method) or the **branch** method.

---

## What's in the box
```
JS-Mini-Projects/
├── .github/workflows/deploy-pages.yml   ← NEW: auto-deploys to GitHub Pages
├── index.html                           ← landing page linking all 7 projects
├── readme.md
├── DEPLOY-GUIDE.md                      ← this file
├── 01-counter/ … 07-quiz-app/
└── 06-weather-app/
    └── config.js                        ← placeholder for your OpenWeatherMap key
```
No `package.json`, no bundler, no framework. Each subfolder is a self-contained app.

---

## Option 1 — GitHub Actions (recommended, automatic)

1. **Create an empty repo** on GitHub named e.g. `JS-Mini-Projects`
   (do NOT add a README/.gitignore when creating — keep it empty).
2. **Push this folder**:
   ```bash
   cd JS-Mini-Projects
   git init
   git add .
   git commit -m "Initial commit: JS Mini Projects"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/JS-Mini-Projects.git
   git push -u origin main
   ```
3. **Enable Pages**:
   GitHub → **Settings → Pages → Build and deployment → Source: "GitHub Actions"**.
4. **Wait ~1–2 min.** GitHub Actions runs automatically on the push and publishes to:
   `https://YOUR_USERNAME.github.io/JS-Mini-Projects/`

   You can watch progress under the repo's **Actions** tab.

Every future `git push` to `main` re-deploys automatically.

---

## Option 2 — Deploy from a branch (no Actions)

1. Push the folder to GitHub (same commands as step 2 above).
2. GitHub → **Settings → Pages → Source: "Deploy from a branch"**
   → Branch: `main` → Folder: `/ (root)` → Save.
3. Live at `https://YOUR_USERNAME.github.io/JS-Mini-Projects/`

---

## Weather App key (only project 06 needs this)

1. Get a free key at https://openweathermap.org/api (takes ~10 min to activate).
2. Open `06-weather-app/config.js` and replace `your_api_key_here`, then
   `git commit -am "add weather key" && git push`.
3. The **Quiz App (07) needs no key** — it uses the free Open Trivia DB.

> 🔒 `config.js` now ships as a placeholder (no secret). Never commit a *real*
> key to a public repo. For true secrecy, store the key in a repo
> **Secret** and inject it in the workflow instead of committing it.

---

## Local preview (optional, before you push)

```bash
cd JS-Mini-Projects
python3 -m http.server 8000       # open http://localhost:8000
```

---

## Troubleshooting
| Symptom | Fix |
| --- | --- |
| Weather app shows no data | Add API key to `config.js`; wait for key activation. |
| Actions run but site is 404 | Confirm Settings → Pages source is "GitHub Actions". |
| Project 06 404s on `config.js` | Ensure `06-weather-app/.gitignore` no longer ignores `config.js`. |
| Quiz/app blank over `file://` | Use the localhost server above — `fetch` prefers http. |
