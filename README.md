# Sorry page — complete, free-to-host project

This project is a fresh, original implementation inspired by “sorry-my-girl”. It’s self‑contained (no external fonts, images, or frameworks) and ready to deploy for free.

## Quick start (local)

```sh
# no build step needed — it’s a static site
# on macOS/Linux:
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publish for free

### Option A — GitHub Pages
1. Create a new repository on GitHub (public is fine).
2. Upload all files from this folder (or push via git).
3. In **Settings → Pages**, under “Build and deployment”, choose **Deploy from a branch**.
4. Set **Branch** to `main` and **/ (root)**.
5. Save. Your site will appear at `https://<you>.github.io/<repo>/`.

### Option B — Vercel
1. Go to https://vercel.com → **New Project**.
2. Import your GitHub repository (or drag‑drop this folder).
3. Framework preset: **Other** (it’s static). Output dir: `/`.
4. Deploy. You’ll get `https://<project>.vercel.app`.

### Option C — Netlify
1. Drag‑drop this folder at https://app.netlify.com/drop
2. That’s it — you’ll get a free URL.

## Customize
- Edit text: `index.html` (the lines inside `data-lines`).
- Colors/themes: `styles.css` (see `:root` variables).
- Animation: `script.js` (typewriter delay & confetti count).
- Social card image: `og-image.png` (replace with your own).

## License
MIT — do anything, credit appreciated.
