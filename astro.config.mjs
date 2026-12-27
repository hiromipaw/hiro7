// @ts-check
import { defineConfig } from 'astro/config';

// Deployed at a custom domain (https://hiro7.eu) via GitHub Pages.
// The domain is set in `public/CNAME`; no `base` is needed because the site
// is served from the root of the domain.
//
// If you later deploy to a *project* site instead
// (https://<username>.github.io/<repo>/), set:
//   site: 'https://<username>.github.io'
//   base: '/<repo>'
export default defineConfig({
  site: 'https://hiro7.eu',
});
