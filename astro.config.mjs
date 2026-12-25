import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gabrielricardo1.github.io',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (pagina) => !pagina.includes('/404'),
      // sites dos projetos, publicados pelos próprios repositórios no mesmo domínio
      customPages: [
        'https://gabrielricardo1.github.io/lastro/',
        'https://gabrielricardo1.github.io/trava/',
        'https://gabrielricardo1.github.io/olist-storytelling/',
        'https://gabrielricardo1.github.io/business-analytics-ml/projects/01-rfm-segmentation/dashboard/',
        'https://gabrielricardo1.github.io/cloud-sagemaker-fabric/projects/01-architecture-budget/calculator/',
        'https://gabrielricardo1.github.io/cloud-sagemaker-fabric/projects/09-dataflow-powerbi/dashboard/',
      ],
    }),
  ],
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
