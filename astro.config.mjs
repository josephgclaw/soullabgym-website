// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://soullabgym.com',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/stand-strong') && !page.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
