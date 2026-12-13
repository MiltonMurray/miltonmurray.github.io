import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://miltonmurray.dev',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
