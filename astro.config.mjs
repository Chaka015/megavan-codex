import { defineConfig } from 'astro/config';
import { remarkWiki, remarkAutolink } from './src/lib/wiki.mjs';

export default defineConfig({
  site: 'https://megavan-codex.pages.dev',
  trailingSlash: 'always',
  markdown: { remarkPlugins: [remarkWiki, remarkAutolink] },
});
