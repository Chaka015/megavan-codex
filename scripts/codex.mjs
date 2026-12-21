#!/usr/bin/env node
// Quick lookups in the Codex from a terminal, without building the site or reading every file.
// Made for Claude sessions (and anyone with a clone). Needs `npm ci` once (uses gray-matter).
//
//   node scripts/codex.mjs                     catalog: one line per article (section, type, canon, slug, summary)
//   node scripts/codex.mjs --section production  only one section (world, story, production, studio)
//   node scripts/codex.mjs --type build          only one type
//   node scripts/codex.mjs find <words>          articles whose title, aliases, tags, summary or body match all words
//   node scripts/codex.mjs show <slug>           print one article's file
//   node scripts/codex.mjs decisions [--since 2026-12-01] [--all]   dated decisions, newest first (--all keeps superseded)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';
import matter from 'gray-matter';
import { sectionOf } from '../src/lib/types.mjs';

const ROOT = new URL('../src/content/articles/', import.meta.url).pathname;
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : p.endsWith('.md') ? [p] : []; });
const all = files(ROOT).map((p) => { const raw = readFileSync(p, 'utf8'); const { data, content } = matter(raw); return { slug: basename(p, '.md'), path: p.slice(p.indexOf('src/')), data, content, raw }; })
  .sort((a, b) => String(a.data.title).localeCompare(String(b.data.title)));

const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const cmd = ['find', 'show', 'decisions'].includes(args[0]) ? args[0] : 'list';
const clip = (s, n = 140) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

if (cmd === 'show') {
  const a = all.find((x) => x.slug === args[1]);
  if (!a) { console.error(`No article ${args[1]}`); process.exit(1); }
  console.log(`# ${a.path}\n` + a.raw);
} else if (cmd === 'decisions') {
  const since = opt('--since') || '';
  const rows = all.flatMap((a) => (a.data.decisions || []).map((d) => ({ a, d })))
    .filter(({ d }) => String(d.date || '') >= since && (args.includes('--all') || !d.superseded))
    .sort((x, y) => String(y.d.date || '').localeCompare(String(x.d.date || '')));
  for (const { a, d } of rows) console.log(`${d.date || '?'}  [${a.slug}]${d.superseded ? ' (superseded)' : ''}  ${clip(d.text, 400)}`);
  console.log(`\n${rows.length} decisions`);
} else {
  const words = cmd === 'find' ? args.slice(1).filter((w) => !w.startsWith('--')).map((w) => w.toLowerCase()) : [];
  const sec = opt('--section'), type = opt('--type');
  const hits = all.filter((a) => (!sec || sectionOf(a.data.type) === sec) && (!type || a.data.type === type)
    && words.every((w) => [a.data.title, ...(a.data.aliases || []), ...(a.data.tags || []), a.data.summary, a.content].join(' ').toLowerCase().includes(w)));
  for (const a of hits) console.log(`${sectionOf(a.data.type).padEnd(10)} ${String(a.data.type).padEnd(11)} ${String(a.data.canon || 'Draft').padEnd(8)} ${a.slug.padEnd(38)} ${clip(a.data.summary)}`);
  console.log(`\n${hits.length} of ${all.length} articles. Read one with: node scripts/codex.mjs show <slug>`);
}
