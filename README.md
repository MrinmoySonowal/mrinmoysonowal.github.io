# Mrinmoy Sonowal — Portfolio

A personal portfolio for AI and software engineering work, community involvement and photography. The site is built with HTML, CSS, Vite and GSAP; the contact action opens an email. There is no backend or social-feed integration.

## Local development

Requires Node.js and npm.

```sh
npm ci
npm run dev
```

For a production build and local preview:

```sh
npm run build
npm run preview
```

Vite writes the deployable site to `dist/`. Photos live in `assets/images/`, and files copied unchanged into the build (including the CV, sitemap and social preview) live in `public/`. Animation code is in `src/motion.js`; it respects the visitor's reduced-motion preference.

## Publishing

The source is maintained on `main`. GitHub Pages serves the root of the `gh-pages` branch, so publishing requires placing the contents of `dist/` at that branch's root. Preserve any existing custom-domain `CNAME` when updating that branch. The canonical URL and sitemap currently use `https://mrinmoysonowal.github.io/`.
