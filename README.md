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

## Site Structure & Customization

- **Profile, Links, Experience & Projects:** Managed from [src/data/profile.ts](src/data/profile.ts) — includes Google Scholar, SSRN Author, GitHub (`Khashif-Finance`), LinkedIn, Green Sialkot (`greensialkot.com`), open-source repositories (`OpenKhazana`, `PSX-Stock-Prices-WordPress-Plugin`), and footer social links.
- **Portrait Photo:** Served from `public/images/profile.webp` and `public/images/profile.jpg` in [Portrait.astro](src/components/Portrait.astro).
- **Downloadable CV PDF:** Served from `public/cv/CV_Khashif_Sarfraz.pdf` via [CvDownloadButton.astro](src/components/CvDownloadButton.astro).
- **Working Papers:** Markdown entries in `src/content/research/` supporting `order`, `title`, `year`, `status`, `sample`, `framework`, `methods`, `topics`, `doi`, `ssrnUrl`, `thesisNote`, `abstract`, and `bibtex`.
- **Writing & Notes:** Markdown essays in `src/content/writing/` published automatically at `/writing/<filename>`.

---

## Deploying to GitHub Pages (`khashif.me`)

This repository includes `.github/workflows/deploy.yml`, `CNAME`, and `public/CNAME` (`khashif.me`).

1. **Enable GitHub Pages via GitHub Actions**
   - In your GitHub repository: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
   - Every push to `main` builds and deploys automatically.

2. **Configure DNS for `khashif.me`**
   At your domain registrar, point the apex domain (`khashif.me`) and `www`:

   | Type  | Host / Name | Value |
   | ----- | ----------- | ----- |
   | A     | `@`         | `185.199.108.153` |
   | A     | `@`         | `185.199.109.153` |
   | A     | `@`         | `185.199.110.153` |
   | A     | `@`         | `185.199.111.153` |
   | CNAME | `www`       | `Khashif-Finance.github.io` |

3. **Custom Domain & HTTPS**
   - In **Settings → Pages → Custom domain**, enter `khashif.me` and save.
   - Once DNS propagates and TLS certificate provisioning completes, enable **Enforce HTTPS**.
