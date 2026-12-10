import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/config/content.ts';

// https://astro.build/config
export default defineConfig({
  // La URL del sitio se define en src/config/content.ts.
  site: siteConfig.url,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  server: {
    port: 4321,
    host: true,
  },
  devToolbar: {
    enabled: false,
  },
  vite: {
    server: {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    },
  },
});
