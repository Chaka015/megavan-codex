import { defineConfig } from 'astro/config';
import { remarkScript, remarkWiki, remarkAutolink } from './src/lib/wiki.mjs';
import { remarkInk } from './src/lib/ink.mjs';

export default defineConfig({
  site: 'https://megavan-codex.pages.dev',
  trailingSlash: 'always',
  markdown: { remarkPlugins: [remarkInk, remarkScript, remarkWiki, remarkAutolink] },
});
