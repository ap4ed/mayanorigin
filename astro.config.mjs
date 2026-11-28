import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import mdx from '@astrojs/mdx';
import { products } from './src/data/products.ts';

const SITE = 'https://mayanorigin.com';

// Server-rendered dynamic routes are not discovered by @astrojs/sitemap,
// so product and brand pages are listed here explicitly.
const brandSlugs = ['mayan-origin', 'cafe-welchez', 'cafe-maya', 'sigua-coffee', 'mythoz-cafe'];
const customPages = [
  ...products.map((p) => `${SITE}/shop/${p.slug}/`),
  ...brandSlugs.map((b) => `${SITE}/shop/brand/${b}/`),
];

// Transactional pages that should never appear in search results.
const excluded = ['/cart/', '/order-confirmed/'];

export default defineConfig({
  site: SITE,
  output: 'server',
  adapter: vercel(),
  integrations: [
    sitemap({
      customPages,
      filter: (page) => !excluded.some((path) => page.endsWith(path)),
    }),
    mdx(),
  ],
  trailingSlash: 'always',
});
