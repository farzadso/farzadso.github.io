import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { rehypePostImages } from './src/lib/rehype-post-images.ts';

export default defineConfig({
  site: 'https://farzadso.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'vesper', wrap: true },
    rehypePlugins: [rehypePostImages],
  },
});
