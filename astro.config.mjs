import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://farzadso.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  markdown: {
    shikiConfig: { theme: 'vesper', wrap: true },
  },
});
