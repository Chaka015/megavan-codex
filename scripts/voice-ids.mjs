#!/usr/bin/env node
// Voice IDs from a terminal, for scenes edited in a clone (the site's own editors do this on save).
//   npm run voice              give every spoken line its ID, and put back IDs lost in a rewrite
//   npm run voice -- --check   change nothing; exit 1 if a line has no ID, an ID is used twice, or a code clashes
// Compares with origin/main (or --base <ref>) to know which line had which ID.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { stampVoiceIds, voiceSlots, sceneCode, RETIRED_CODES } from '../src/lib/voice-ids.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url)); const DIR = 'src/content/articles/scenes';
const args = process.argv.slice(2); const check = args.includes('--check');
const base = args.includes('--base') ? args[args.indexOf('--base') + 1] : 'origin/main';
const git = (...a) => { try { return execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return null; } };
if (git('rev-parse', '--verify', `${base}^{commit}`) == null) { console.error(`Can't find ${base}. Run git fetch origin main, or pass --base <ref>.`); process.exit(1); }

const split = (raw) => { const m = raw.match(/^(---\r?\n[\s\S]*?\r?\n---\r?\n?)([\s\S]*)$/); return { head: m[1], body: m[2], data: matter(raw).data }; };
const before = new Map((git('ls-tree', '--name-only', base, `${DIR}/`) || '').split('\n').filter((f) => f.endsWith('.md')).map((f) => [basename(f, '.md'), split(git('show', `${base}:${f}`))]));
const scenes = readdirSync(join(ROOT, DIR)).filter((f) => f.endsWith('.md')).sort().map((f) => ({ slug: basename(f, '.md'), path: join(ROOT, DIR, f), ...split(readFileSync(join(ROOT, DIR, f), 'utf8')) }));
const problems = []; const max = (a = {}, b = {}) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, Math.max(a[k] || 0, b[k] || 0)]));

// Which scene each ID belonged to, so a line copied into another scene doesn't take the ID with it.
const home = new Map(); for (const [slug, s] of before) for (const l of voiceSlots(s.body)) if (l.id) home.set(l.id, slug);
const holders = new Map(); for (const s of scenes) for (const l of voiceSlots(s.body)) if (l.id) holders.set(l.id, [...new Set([...(holders.get(l.id) || []), s.slug])]);

const codes = new Map();
for (const s of scenes) { const c = s.data.voice?.code; if (!c) continue; if (codes.has(c)) problems.push(`${s.slug} and ${codes.get(c)} share the voice code ${c}`); else codes.set(c, s.slug); if (RETIRED_CODES.includes(c)) problems.push(`${s.slug} uses the retired voice code ${c}`); }
for (const [slug, s] of before) { const c = s.data.voice?.code; if (c && !codes.has(c) && !RETIRED_CODES.includes(c)) problems.push(`the voice code ${c} went with ${slug}: add it to RETIRED_CODES in src/lib/voice-ids.mjs`); }

for (const s of scenes) {
  const was = before.get(s.slug); let voice = s.data.voice || null;
  if (voice && was?.data.voice?.code === voice.code) voice = { ...voice, used: max(voice.used, was.data.voice.used) };
  let body = s.body;
  const copied = voiceSlots(body).filter((l) => l.id && holders.get(l.id).length > 1 && (home.get(l.id) || holders.get(l.id)[0]) !== s.slug);
  for (const l of copied.reverse()) body = `${body.slice(0, l.from)}# vo:${body.slice(l.to)}`;
  const slots = voiceSlots(s.body);
  const code = voice?.code || (slots.length ? sceneCode(s.slug, [...codes.keys()]) : '');
  if (!code) continue;
  if (!codes.has(code)) codes.set(code, s.slug);
  const r = stampVoiceIds(body, { voice, old: was ? was.body : null, oldVoice: was?.data.voice || null, code, moved: new Set([...home].filter(([, slug]) => slug !== s.slug).map(([id]) => id)) });
  if (check) {
    const bare = slots.filter((l) => !l.id).length; const ids = slots.map((l) => l.id).filter(Boolean); const twice = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))];
    if (bare) problems.push(`${s.slug}: ${bare} spoken line${bare > 1 ? 's have' : ' has'} no voice ID`);
    if (twice.length || copied.length) problems.push(`${s.slug}: used twice: ${[...new Set([...twice, ...copied.map((l) => l.id)])].join(', ')}`);
    continue;
  }
  const line = `voice: {code: ${r.voice.code}, used: {${Object.entries(r.voice.used).map(([k, v]) => `${k}: ${v}`).join(', ')}}}\n`;
  const head = s.head.replace(/^voice:.*\n(?:[ \t]+.*\n)*/m, '').replace(/^(type:.*\n)/m, `$1${line}`);
  if (head + r.body !== s.head + s.body) { writeFileSync(s.path, head + r.body); console.log(`${s.slug} (${r.voice.code}): ${r.added.length} new${r.restored.length ? `, ${r.restored.length} put back` : ''}${r.replaced.length ? `, replaced ${r.replaced.map((x) => `${x.from || 'copied'} -> ${x.to}`).join(', ')}` : ''}`); }
}
for (const p of problems) console.error(`! ${p}`);
if (problems.length) process.exit(1);
console.log(check ? `All spoken lines in ${scenes.length} scenes have their own voice ID.` : 'Done.');
