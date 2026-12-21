// Ink dialogue trees inside articles. A fenced block marked ```ink holds one Ink story
// (https://www.inklestudios.com/ink/). At build time it is compiled with inkjs: errors show on
// the page, and the compiled story is embedded so the page can play it (choices as buttons).
// Lines written "NAME: text" show the speaker, linked to their article when one matches.
// The same source is published at /ink/<slug>.ink for Unreal (Inkpot imports .ink files).
import { Compiler, CompilerOptions } from 'inkjs/full';
import { visit } from 'unist-util-visit';
import { buildIndex, resolve } from './wiki.mjs';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const jsonTag = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

export const INK_BLOCK_RE = /```ink\n([\s\S]*?)```/g;
export const inkBlocks = (body) => [...String(body || '').matchAll(INK_BLOCK_RE)].map((m) => m[1]);

export function compileInk(src) {
  const errors = [];
  let json = null;
  try {
    const story = new Compiler(src, new CompilerOptions(null, [], false, (msg, type) => errors.push({ type: type === 2 ? 'error' : type === 1 ? 'warning' : 'note', msg }))).Compile();
    if (story) json = story.ToJson();
  } catch (e) {
    if (!errors.length) errors.push({ type: 'error', msg: e.message });
  }
  return { json, errors };
}

// Speaker names used as "NAME:" at the start of a line (after choice or gather marks).
export function inkSpeakers(src) {
  const out = new Set();
  for (const m of String(src).matchAll(/^[\s*+\-]*(?:\[[^\]]*\]\s*)?([A-Z][A-Za-z .'’-]{0,30}?)(?:\s*\([^)]*\))?:\s/gm)) out.add(m[1].trim());
  return [...out];
}

export function remarkInk() {
  return (tree, file) => {
    let index = null; let n = 0;
    const path = file?.path || file?.history?.[0] || '';
    const slug = /\/articles\//.test(path) ? path.split('/').pop().replace(/\.md$/, '') : '';
    visit(tree, 'code', (node, i, parent) => {
      if (node.lang !== 'ink' || !parent) return;
      index ||= buildIndex(); n++;
      const { json, errors } = compileInk(node.value);
      const who = Object.fromEntries(inkSpeakers(node.value).map((s) => [s, resolve(index, s)]).filter(([, v]) => v));
      const errs = errors.filter((e) => e.type !== 'note');
      const html = `<div class="inkbox" data-n="${n}">
<div class="ink-head"><span class="ink-label">Dialogue tree</span>${slug ? `<a class="ink-maplink" href="/dialogue/${slug}/">Branch map, flags and editor</a>` : ''}<button type="button" class="ink-restart">Restart</button><button type="button" class="ink-showsrc">Show the Ink</button></div>
${errs.length ? `<div class="ink-err"><b>${errs.some((e) => e.type === 'error') ? 'This Ink has errors, so it can\'t play yet' : 'Ink warnings'}:</b><ul>${errs.map((e) => `<li>${esc(e.msg)}</li>`).join('')}</ul></div>` : ''}
<div class="ink-out"></div><div class="ink-choices"></div><div class="ink-vars dim small"></div>
<pre class="ink-src"${errs.some((e) => e.type === 'error') ? '' : ' hidden'}>${esc(node.value)}</pre>
${json ? `<script type="application/json" class="ink-json">${json.replace(/</g, '\\u003c')}</script>` : ''}<script type="application/json" class="ink-who">${jsonTag(who)}</script>
</div>`;
      parent.children.splice(i, 1, { type: 'html', value: html });
    });
  };
}
