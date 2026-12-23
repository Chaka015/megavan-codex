// Wiki-link handling shared by the Astro config (remark plugin) and pages.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { visit } from 'unist-util-visit';
import { visitParents, SKIP } from 'unist-util-visit-parents';

export const ARTICLES_DIR = path.resolve('src/content/articles');
export const LINK_RE = /\[\[([^\]|#]+)(?:#([^\]|]+))?(?:\|([^\]]+))?\]\]/g;
export const norm = (s) => String(s).trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ');
export const slugOf = (file) => path.basename(file).replace(/\.md$/, '');
export const headingId = (s) => norm(s).replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-');

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : d.name.endsWith('.md') ? [p] : [];
  });
}

// name/alias -> slug, read straight from disk so it works inside remark.
export function buildIndex() {
  const index = new Map();
  for (const file of walk(ARTICLES_DIR)) {
    const { data } = matter(fs.readFileSync(file, 'utf8'));
    const slug = slugOf(file);
    index.set(norm(slug), slug);
    for (const n of [data.title, ...(data.aliases || [])].filter(Boolean)) index.set(norm(n), slug);
  }
  return index;
}

export function resolve(index, name) {
  return index.get(norm(name)) || null;
}

// Editors sometimes escape brackets (\[\[Name\]\]); treat those as plain links.
export const unescapeLinks = (text) => String(text || '').replace(/\\([\[\]|])/g, '$1');
export function linksIn(text) {
  return [...unescapeLinks(text).matchAll(LINK_RE)].map((m) => m[1].trim());
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Plain text with [[links]] -> safe HTML (used for infobox values).
export function linkifyText(index, text) {
  let out = '', last = 0;
  const s = String(text ?? '');
  for (const m of s.matchAll(LINK_RE)) {
    out += esc(s.slice(last, m.index));
    out += anchor(index, m[1], m[2], m[3]);
    last = m.index + m[0].length;
  }
  return out + esc(s.slice(last));
}

function anchor(index, name, section, label) {
  const slug = resolve(index, name);
  const text = esc((label || name).trim());
  if (!slug) return `<a class="wl broken" title="No article yet: ${esc(name.trim())}">${text}</a>`;
  const hash = section ? `#${headingId(section)}` : '';
  return `<a class="wl" href="/wiki/${slug}/${hash}" data-slug="${slug}">${text}</a>`;
}

// Remark plugin: turns [[Name]], [[Name|label]], [[Name#Section]] into links,
// and blockquotes starting with [!secret] into styled secret blocks.
export function remarkWiki() {
  return (tree) => {
    const index = buildIndex();
    visit(tree, 'text', (node, i, parent) => {
      if (!parent || !node.value.includes('[[')) return;
      const parts = [];
      let last = 0;
      for (const m of node.value.matchAll(LINK_RE)) {
        if (m.index > last) parts.push({ type: 'text', value: node.value.slice(last, m.index) });
        parts.push({ type: 'html', value: anchor(index, m[1], m[2], m[3]) });
        last = m.index + m[0].length;
      }
      if (!parts.length) return;
      if (last < node.value.length) parts.push({ type: 'text', value: node.value.slice(last) });
      parent.children.splice(i, 1, ...parts);
      return i + parts.length;
    });
    visit(tree, 'blockquote', (node) => {
      const p = node.children[0];
      const t = p?.children?.[0];
      if (p?.type === 'paragraph' && t?.type === 'text' && /^\[!secret\]/i.test(t.value)) {
        t.value = t.value.replace(/^\[!secret\]\s*/i, '');
        node.data = { hName: 'aside', hProperties: { className: ['secret'] } };
      }
    });
    visit(tree, 'heading', (node) => {
      const text = node.children.map((c) => c.value || '').join('');
      node.data = { ...(node.data || {}), hProperties: { id: headingId(text) } };
    });
  };
}

// Autolinker: links the first plain mention of another article's title or alias in a page,
// the way World Anvil's autolinker does. Skips the page itself, articles the page already links
// with [[...]], headings, code and existing links. Titles match case-sensitively; a leading
// "The" may also be lower case. Autolinks get class "auto" so they read lighter than [[links]].
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function remarkAutolink() {
  return (tree, file) => {
    const self = file?.path ? slugOf(file.path) : null;
    const names = [];
    for (const f of walk(ARTICLES_DIR)) {
      const { data } = matter(fs.readFileSync(f, 'utf8'));
      const slug = slugOf(f);
      if (slug === self || data.autolink === false) continue;
      for (const n of [data.title, ...(data.aliases || [])].filter(Boolean)) {
        const t = String(n).trim();
        if (t.length < 4) continue;
        names.push([t, slug]);
        if (/^The /.test(t)) names.push(['the ' + t.slice(4), slug]);
      }
    }
    if (!names.length) return;
    names.sort((a, b) => b[0].length - a[0].length);
    const bySlug = new Map(names.map(([t, s]) => [t, s]));
    const re = new RegExp(`(?<![\\w'’-])(${names.map(([t]) => reEsc(t)).join('|')})(?![\\w'’-])`, 'g');
    // Articles already linked explicitly on this page are not autolinked again.
    const done = new Set();
    visit(tree, 'html', (n) => { for (const m of String(n.value).matchAll(/data-slug="([^"]+)"/g)) done.add(m[1]); });
    if (self) done.add(self);
    visitParents(tree, 'text', (node, ancestors) => {
      if (ancestors.some((a) => ['heading', 'link', 'linkReference', 'inlineCode', 'code', 'tableCell'].includes(a.type))) return;
      const parent = ancestors[ancestors.length - 1];
      const parts = [];
      let last = 0;
      for (const m of node.value.matchAll(re)) {
        const slug = bySlug.get(m[1]);
        if (!slug || done.has(slug)) continue;
        done.add(slug);
        if (m.index > last) parts.push({ type: 'text', value: node.value.slice(last, m.index) });
        parts.push({ type: 'html', value: `<a class="wl auto" href="/wiki/${slug}/" data-slug="${slug}">${esc(m[1])}</a>` });
        last = m.index + m[0].length;
      }
      if (!parts.length) return;
      if (last < node.value.length) parts.push({ type: 'text', value: node.value.slice(last) });
      const i = parent.children.indexOf(node);
      parent.children.splice(i, 1, ...parts);
      return [SKIP, i + parts.length];
    });
  };
}

// Script blocks: a fenced block marked ```script is laid out like a screenplay.
//   INT. FLYING OTTER - NIGHT     scene heading
//   GABE: Line of dialogue.       speaker + line (speaker links to their article if one matches)
//   GABE (quietly): Line.         parenthetical after the name
//   (She pockets the chip.)       direction
//   anything else                 action
const SPEAKER_RE = /^([A-Z][A-Za-z0-9 .'’-]{0,40}?)(?:\s*\(([^)]*)\))?:\s+(.+)$/;
export function scriptLines(text) {
  return String(text).split('\n').map((raw) => {
    const l = raw.replace(/\s*#\s*vo:[ \t]*[^\s#]*/g, '').trim(); // voice ids show on /dialogue/, not here
    if (!l) return { k: 'gap' };
    if (/^(INT|EXT|INT\/EXT)[. ]/i.test(l)) return { k: 'head', t: l };
    if (/^\(.*\)$/.test(l)) return { k: 'dir', t: l };
    const m = l.match(SPEAKER_RE);
    if (m) return { k: 'line', who: m[1].trim(), paren: m[2], t: m[3] };
    return { k: 'action', t: l };
  });
}
// Names that speak in an article's script blocks.
export function scriptSpeakers(body) {
  const out = new Set();
  for (const m of String(body || '').matchAll(/```script\n([\s\S]*?)```/g)) for (const l of scriptLines(m[1])) if (l.k === 'line') out.add(l.who);
  return [...out];
}
// Bark tables: hide the voice ids on the article page.
export function remarkVoiceIds() {
  return (tree) => { visit(tree, 'tableCell', (cell) => { visit(cell, 'text', (n) => { n.value = n.value.replace(/\s*#\s*vo:[ \t]*[^\s#"/]*/g, ''); }); }); };
}
export function remarkScript() {
  return (tree) => {
    let index = null;
    visit(tree, 'code', (node, i, parent) => {
      if (node.lang !== 'script' || !parent) return;
      index ||= buildIndex();
      const html = scriptLines(node.value).map((l) => {
        if (l.k === 'gap') return '';
        if (l.k === 'head') return `<p class="sc-head">${esc(l.t.toUpperCase())}</p>`;
        if (l.k === 'dir') return `<p class="sc-dir">${linkifyText(index, l.t)}</p>`;
        if (l.k === 'action') return `<p class="sc-act">${linkifyText(index, l.t)}</p>`;
        const slug = resolve(index, l.who) || resolve(index, l.who.toLowerCase().replace(/^./, (c) => c.toUpperCase()));
        const who = slug ? `<a class="wl" href="/wiki/${slug}/" data-slug="${slug}">${esc(l.who.toUpperCase())}</a>` : esc(l.who.toUpperCase());
        return `<div class="sc-line"><p class="sc-who">${who}${l.paren ? ` <span class="sc-paren">(${esc(l.paren)})</span>` : ''}</p><p class="sc-say">${linkifyText(index, l.t)}</p></div>`;
      }).join('');
      parent.children.splice(i, 1, { type: 'html', value: `<div class="script">${html}</div>` });
    });
  };
}
