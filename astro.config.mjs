// @ts-check
import { defineConfig } from 'astro/config';

// Deploy recipe: https://docs.astro.build/en/guides/deploy/github/
//
// Adjust `site` and `base` for your GitHub Pages URL:
//
//   1. Project site  -> https://<YOUR-USERNAME>.github.io/<REPO>/
//        site: 'https://<YOUR-USERNAME>.github.io'
//        base: '/<REPO>'
//
//   2. Custom domain -> https://hiro7.eu  (add a `public/CNAME` file containing
//        the domain, then remove `base` entirely)
//
// Internal links in the templates use `import.meta.env.BASE_URL`, so they adapt
// automatically once `base` is set correctly.
export default defineConfig({
  site: 'https://hiromipaw.github.io',

  // Repository name with a leading slash (required for a project site).
  // Remove this line if you deploy to a custom domain.
  base: '/hiro7',
});
