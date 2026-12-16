import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gabrielricardo1.github.io',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (pagina) => !pagina.includes('/404') })],
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
