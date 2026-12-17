# khashif.me — Academic Profile & Research Portfolio

Personal academic website for **Khashif Sarfraz** built with [Astro](https://astro.build/) and deployed to GitHub Pages at **`https://khashif.me`**.

---

## Local Development

```bash
npm install
npm run dev      # Start local dev server at http://localhost:4321
npm run build    # Build static site into ./dist
npm run preview  # Preview the production build locally
```

---

## Day-1 Checklist (Optional Upgrades)

The site works out of the box with zero broken links. Whenever you are ready to add personal assets or extra academic links:

1. **Add Your Portrait Photo**
   - Drop your portrait image into `public/images/profile.jpg` (also supports `.jpeg`, `.png`, or `.webp`).
   - Recommended size: `600×750` (4:5 portrait) or `600×600` square, under 300 KB.
   - Until added, the homepage renders a clean `KS` editorial monogram frame.

2. **Add Your Downloadable CV PDF**
   - Drop your PDF into `public/cv/Khashif-Sarfraz-CV.pdf`.
   - Once present and rebuilt, the CV button automatically becomes a direct PDF download link. Until then, it provides a clean print-to-PDF action on `/cv`.

3. **Enable Additional Academic Profiles & Direct LinkedIn Post URLs**
   - Open `src/data/profile.ts` and fill in `github`, `orcid`, `googleScholar`, `ssrnAuthor`, or `x` inside `links`. Any non-empty URL appears automatically in the site footer and Projects page.
   - In `externalWriting` inside `src/data/profile.ts`, you can replace the LinkedIn activity URLs with direct permalinks to your YSALI article and SBP Open Banking post.

---

## Adding Content

- **Working Papers:** Add or edit Markdown files in `src/content/research/`. Each paper supports `order`, `title`, `year`, `status`, `sample`, `framework`, `methods`, `doi`, `ssrnUrl`, `thesisNote`, `abstract`, and `bibtex`.
- **Writing & Notes:** Add new `.md` files in `src/content/writing/` with `title`, `date`, `summary`, `tags`, and `readingTime`. They appear automatically at `/writing/<filename>`.

---

## Deploying to GitHub Pages (`khashif.me`)

This repository includes `.github/workflows/deploy.yml` and `public/CNAME` (`khashif.me`).

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial khashif.me academic site"
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

2. **Enable GitHub Pages via GitHub Actions**
   - In your GitHub repository: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
   - The workflow builds and deploys automatically on every push to `main`.

3. **Configure DNS for `khashif.me`**
   At your domain registrar, configure DNS records for the apex domain (`khashif.me`) and `www`:

   | Type  | Host / Name | Value |
   | ----- | ----------- | ----- |
   | A     | `@`         | `185.199.108.153` |
   | A     | `@`         | `185.199.109.153` |
   | A     | `@`         | `185.199.110.153` |
   | A     | `@`         | `185.199.111.153` |
   | CNAME | `www`       | `<your-username>.github.io` |

4. **Set Custom Domain & Enforce HTTPS**
   - In **Settings → Pages → Custom domain**, enter `khashif.me` and save.
   - Once DNS propagates and TLS certificate provisioning completes, check **Enforce HTTPS**.
