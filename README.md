# Hiro7

A personal website built with [Astro](https://astro.build), generated from a
Ghost export. Content lives as plain Markdown files in `src/content/`.

## Structure

```
src/
├── content/
│   ├── posts/          # blog posts (Markdown + inline images)
│   └── pages/          # About, Publications, Talks, Press, Resume
├── layouts/            # BaseLayout.astro
├── pages/              # index.astro, [slug].astro, 404.astro
├── lib/                # date formatting, reading time, base path
└── styles/global.css   # stylesheet
public/                 # favicon.svg
```

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs static site to dist/
npm run preview    # preview the production build
```

## Deploy to GitHub Pages

The `.github/workflows/deploy.yml` workflow builds and deploys automatically on
every push to `main` (uses the official `withastro/action`).

1. In `astro.config.mjs`, set `site` and `base` for your URL:

   - **Project site** (`https://hiromipaw.github.io/hiro7/`):
     ```js
     site: 'https://hiromipaw.github.io',
     base: '/hiro7',
     ```
   - **Custom domain** (e.g. `https://hiro7.eu`): add a `public/CNAME` file with
     the domain, set `site: 'https://hiro7.eu'`, and remove the `base` line.

2. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.

3. Push to `main`. The site will be published to your GitHub Pages URL.

> Internal links in the templates use `import.meta.env.BASE_URL`, and content
> images are referenced relatively, so they all adapt automatically once `base`
> is set correctly.

## Notes on the content conversion

- Ghost's `__GHOST_URL__` image paths were rewritten to local files.
- Old `0xacab.org` git links (exported as `__GHOST_URL__/hiro/personal/...`)
  were restored to `https://0xacab.org/hiro/personal/-/blob/master/...`.
- Talk embeds (e.g. media.ccc.de) are kept as responsive `<iframe>` blocks.
- The post "feature image" was dropped for a more minimal layout; the inline
  photos remain in the posts themselves.
