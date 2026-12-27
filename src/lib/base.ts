/**
 * The site base path, always with a trailing slash.
 *
 * Astro's `import.meta.env.BASE_URL` can omit the trailing slash (e.g. `/hiro7`),
 * so this normalizes it to `/hiro7/` (or `/` when no base is set) before paths
 * are appended to it.
 */
export const BASE: string = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
