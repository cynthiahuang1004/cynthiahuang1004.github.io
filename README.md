# I-Hsuan (Cynthia) Huang — Personal Website

Static site (plain HTML/CSS/JS, no build step). Everything in this folder is public once deployed.

```
index.html               all page content
assets/css/style.css     styles (light + dark theme tokens at the top)
assets/js/main.js        nav, theme toggle, project filter, modal
assets/img/              headshot, figures, video posters
assets/video/            compressed project videos (H.264, web-ready)
assets/docs/             resume PDF served by the "Resume" buttons
```

## Preview locally

```bash
cd website
python -m http.server 8000
# open http://localhost:8000
```

## Deploy to GitHub Pages (user site)

1. On GitHub, create a **public** repo named exactly `cynthiahuang1004.github.io`.
2. From this `website/` folder:

```bash
git init
git add .
git commit -m "Initial personal website"
git branch -M main
git remote add origin https://github.com/cynthiahuang1004/cynthiahuang1004.github.io.git
git push -u origin main
```

3. Repo → Settings → Pages → Source: *Deploy from a branch*, Branch: `main` / `(root)`.
4. The site goes live at **https://cynthiahuang1004.github.io** within a minute or two.

## Common edits

- **Update resume:** replace `assets/docs/I-Hsuan_Huang_Resume.pdf` (keep the filename).
- **Add a project:** copy one `<article class="row">` block under Projects in `index.html`.
  Use `<div class="media">` with a `<video>` (muted loop, plays when on screen) or
  `<div class="media contain">` with an `<img>` for figures and diagrams.
- **Paper accepted:** change the `venue` line under Research (e.g. *ICRA 2027*).
- **Colors / fonts:** tokens at the top of `assets/css/style.css`.
- **Short looping clips:** ~10 s, no audio, 480–640 px wide, H.264, `-movflags +faststart`.
