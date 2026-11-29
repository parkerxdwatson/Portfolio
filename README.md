# Benjamin Watson | Portfolio

A responsive portfolio showcasing three projects, built with plain HTML and CSS.

**Live site:** https://parkerxdwatson.github.io/Portfolio/
**Repository:** https://github.com/parkerxdwatson/portfolio

## Projects

| Project | Folder | Tech |
|---|---|---|
| Ben's Corner | `projects/bens-corner/` | HTML, CSS Grid, Flexbox |
| Pokémon Finder | `projects/pokedex/` | JavaScript, PokéAPI, localStorage |
| Game Library | `projects/game-library/` | JavaScript, Bootstrap 5, components |

## Run locally

Open `index.html` in a browser. Pokémon Finder and Game Library need an internet connection (API and Bootstrap CDN).

## Deploy with GitHub Pages

1. Create a new public repository named `portfolio` on GitHub.
2. In this folder, run:
   ```
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/parkerxdwatson/portfolio.git
   git push -u origin main
   ```
3. On GitHub, open **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
5. Wait one to two minutes. Your site appears at `https://parkerxdwatson.github.io/Portfolio/`.
6. Replace every `parkerxdwatson` in `index.html` and this README with your GitHub username, then commit and push.

### Alternatives

- **Netlify:** Add new site > Import from Git > pick the repo. Leave the build command empty and set the publish directory to `/`.
- **Vercel:** Add New Project > import the repo. Framework preset: Other. No build step is needed.

## Design notes

- Neutral blue-grey shell so each project card can carry its own accent color (green, orange, purple).
- System font stack with heavy headings for hierarchy; body text capped near 62 characters per line.
- CSS Grid `auto-fit` cards reflow from three columns to one without extra breakpoints.
- Visible focus outlines, a skip link, alt text, and reduced-motion support.
