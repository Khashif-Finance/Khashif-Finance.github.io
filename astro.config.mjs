import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://khashif.me',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
