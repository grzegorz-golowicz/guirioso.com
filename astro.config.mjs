import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config.ts';

export default defineConfig({
  site: 'https://guirioso.com',
  // The legal page is noindex, and hidden projects are not published, so both stay out of the sitemap.
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/legal/') && (site.showProjects || !page.includes('/projects/')),
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
    routing: { prefixDefaultLocale: false },
  },
});
