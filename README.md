# Sreekanth KB — iOS Developer Portfolio

A plain HTML/CSS/JS site (no build step, no Hugo needed) — ready to deploy on GitHub Pages in a few minutes.

## Files
- `index.html` — page structure & copy
- `style.css` — design tokens, layout, all styling
- `script.js` — project & skills data that renders the cards. **Edit this file to update your projects.**

## Deploy to GitHub Pages (5 minutes)

1. **Create a new repo** on GitHub, e.g. `sreekanth-kb.github.io` (using your exact GitHub username gives you a root domain instantly) — or any repo name like `portfolio`.

2. **Upload these three files** (`index.html`, `style.css`, `script.js`) to the root of that repo.
   - Easiest way: on the repo page, click **Add file → Upload files**, drag in all three, commit.

3. **Turn on GitHub Pages:**
   - Go to the repo's **Settings → Pages**
   - Under "Build and deployment", set **Source** to `Deploy from a branch`
   - Set **Branch** to `main` / `root`, click **Save**

4. **Wait ~1 minute**, then visit:
   - `https://<your-username>.github.io/` (if repo is named `<username>.github.io`)
   - or `https://<your-username>.github.io/<repo-name>/` (any other repo name)

That's it — no Hugo, no npm, no build step. Every time you edit and push a file, the live site updates automatically in about a minute.

## Updating your projects later

Open `script.js` and edit the `PROJECTS` array at the top — each entry is one App Store card. To add a new app, copy an existing object and change the fields. To reorder cards, reorder the array. Same pattern for the `SKILLS` array below it.

## Using a custom domain (optional)

In repo **Settings → Pages → Custom domain**, add something like `sreekanth.dev`, then add a `CNAME` record at your domain registrar pointing to `<your-username>.github.io`. GitHub will auto-create a `CNAME` file in your repo.
