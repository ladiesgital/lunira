// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Hébergement GitHub Pages : https://ladiesgital.github.io/lunira/
// Avec un nom de domaine personnalisé (ex. lunira.mg), remplace `site` par ce domaine
// et supprime `base`.
export default defineConfig({
  site: 'https://ladiesgital.github.io',
  base: '/lunira',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
