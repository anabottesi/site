// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';


const site = process.env.SITE_URL || 'https://anabottesi.com.br';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  vite: {

    plugins: [tailwindcss()]
  },

  integrations: [mdx(), sitemap()],
});