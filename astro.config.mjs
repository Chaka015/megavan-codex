import { defineConfig } from 'astro/config';
import { remarkWiki } from './src/lib/wiki.mjs';

export default defineConfig({
  site: 'https://megavan-codex.pages.dev',
  trailingSlash: 'always',
  markdown: { remarkPlugins: [remarkWiki] },
});
