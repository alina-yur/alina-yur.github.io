# alina-yur.github.io

Personal site for Alina Yurenko. One page, built with Astro and Tailwind CSS, fully static.
Almost no JavaScript: just a two-line script that closes the mobile menu after you tap a link.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/ locally
```

Needs Node 20 or newer.

## Publish on GitHub Pages

The site is set up for a **user site**, served at `https://alina-yur.github.io`.

1. On GitHub, create a new **public** repository named exactly `alina-yur.github.io`. Leave it empty (no README, no licence).
2. In this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "First version of the site"
   git remote add origin https://github.com/alina-yur/alina-yur.github.io.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs on every push to `main` (and once a week). After a minute or two the site is live. Progress is under the **Actions** tab.

**Using a different repo name** (e.g. `website`): the site would live at `https://alina-yur.github.io/website/`.
Add `base: '/website'` in `astro.config.mjs` and change `site.url` in `src/data/site.ts`.

**Adding a custom domain later:**
1. Set `site` in `astro.config.mjs`, `url` in `src/data/site.ts` and the sitemap line in `public/robots.txt` to the new domain.
2. Add a file `public/CNAME` containing just the domain, e.g. `alinayurenko.com`.
3. In Settings → Pages, enter the domain, then add the DNS records GitHub shows you. Tick "Enforce HTTPS" once it's available.

## Edit content

Everything on the page comes from four YAML files in `src/content/`. Each starts with a comment listing its fields.

| File | Section | What shows |
|---|---|---|
| `talks.yaml` | Speaking | `featured: true`, sorted by `order`, first 3 |
| `articles.yaml` | Blog Posts | `featured: true`; the one with `lead: true` gets the big slot, the next two go on the right |
| `projects.yaml` | Demos / Projects | `featured: true`, sorted by `order`, first 3 |
| `community.yaml` | Community | all entries, sorted by `order` |
| `gallery.yaml` | Photo band (between Blog Posts and Community) | two rows; each photo has a `row` (1 or 2) and `order` |

To swap in a different blog post, set `featured: true` on it and `featured: false` on the one it replaces.
The schema lives in `src/content.config.ts`, so a typo such as a missing URL or bad date fails the build instead of going live.

**Blog thumbnails:** posts show a text tile (`tile` and `tileLabel`) unless they have an `image`.
To use a real cover, save it in `src/assets/projects/` and add `image: my-cover.jpg` to the post.

Other text (hero copy, the info strip, About) is in `src/pages/index.astro`. Links in the header and footer are in `src/data/site.ts`.

## Photos

- `originals/` holds the photos exactly as supplied. It is git-ignored, so the full-resolution files (and the photographer's metadata in them) stay on your machine and never reach the public repo.
- `npm run photos` regenerates the web versions: the hero in colour and the community photo in black and white (`src/assets/photos/`), plus black-and-white gallery photos (`src/assets/gallery/`).
- **To change gallery photos:** put the original in `originals/`, add a line to the `gallery` list in `scripts/process-photos.mjs`, run `npm run photos`, then point an entry in `src/content/gallery.yaml` at the new file. Rows line up automatically, whatever the mix of landscape and vertical photos.
- Astro creates responsive AVIF/WebP sizes when it builds.

## Design notes

- Colours (`src/styles/global.css`): paper `#F3F3F0`, paper-2 `#EDEEEB`, ink `#212121`, charcoal `#18191B`, muted `#70736F`, lines `#DADBD7`.
- Type: Newsreader for headings, Geist for text, IBM Plex Mono for dates and labels. All self-hosted, so no Google Fonts requests.
- Layout: max width 1344px, 12-column grid, 128–160px between sections.

## SEO and accessibility

Title, description, canonical URL, Open Graph and Twitter card (generated from the hero photo), `Person` structured data, sitemap, robots.txt,
skip link, proper heading order, visible keyboard focus, reduced-motion support, and descriptive alt text on photos.
