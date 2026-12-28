// A conversation or cutscene as a list of rows that can be edited one at a time on the page, and back to
// text again. Each row is one written line. A row nobody touched is written back exactly as it was, so
// editing one line never reformats the rest. Pure JS: the page editor and the tests use this file.
import { LINE_RE, barkCells } from './dialogue.mjs';

// Where the words of a line end and its tags, jump, comment or [trim] note begin.
function tailAt(s, lang) {
  const marks = lang === 'ink' ? [/\s*(?<!\\)#/, /\s*->/, /\s*(?<![:\\])\/\//, /\s*\/\*/] : [/\s*\[trim\]\s*(?=#|$)/i, /\s*(?<!\\)#/, /\s+$/];
  return Math.min(s.length, ...marks.map((r) => s.search(r)).filter((i) => i >= 0));
}
const cut = (s, lang) => { const i = tailAt(s, lang); return [s.slice(0, i).replace(/\s+$/, ''), s.slice(s.slice(0, i).replace(/\s+$/, '').length)]; };
const show = (s) => s.replace(/\\#/g, '#');
export const jumpOf = (post) => (String(post || '').match(/->\s*([A-Za-z_][\w.]*)/) || [])[1] || '';
export const voOf = (post) => (String(post || '').match(/#\s*vo:[ \t]*([^\s#]*)/) || [])[1] || '';
export const canTrim = (r) => /^\s*\[trim\]/i.test(r.post || '');

function words(row, body) {
  const m = body.match(LINE_RE) || body.match(/^([A-Z][A-Za-z .'’-]{0,30}?)(?:\s*\(([^)]*)\))?:()$/);
  if (m) return { ...row, kind: 'say', who: m[1].trim(), paren: show(m[2] || ''), text: show(m[3]) };
  const w = body.match(/^\((.*)\)$/);
  return { ...row, kind: 'act', wrap: !!w, text: show(w ? w[1] : body) };
}

// lang: 'ink' or 'script'. Row kinds: say, act, choice, slug (editable), knot, code, jump, rejoin, blank.
export function toRows(src, lang) {
  let braces = 0; let comment = false;
  return String(src || '').replace(/\n$/, '').split('\n').map((raw) => {
    const t = raw.trim(); const row = { raw };
    if (!t) return { ...row, kind: 'blank' };
    if (lang === 'script') {
      const pre = raw.match(/^\s*/)[0]; const [body, post] = cut(raw.slice(pre.length), lang);
      if (/^(INT\.|EXT\.|INT\/EXT\.|I\/E\.)/.test(body)) return { ...row, kind: 'slug', pre, text: show(body), post };
      return words({ ...row, pre, post }, body);
    }
    const code = { ...row, kind: 'code' };
    if (comment) { if (t.includes('*/')) comment = false; return code; }
    if (/^\/\*/.test(t)) { comment = !t.includes('*/'); return code; }
    if (/^(\/\/|~|VAR\s|CONST\s|LIST\s|INCLUDE\s|EXTERNAL\s)/.test(t)) return code;
    if (braces && /^\}/.test(t)) { braces--; return code; }
    if (braces && /^-(?!>)\s*[^:]*:/.test(t)) return code;
    if (/^\{/.test(t)) { if (!t.includes('}')) braces++; return code; }
    let m = t.match(/^={1,}\s*(function\s+)?([A-Za-z_]\w*)/);
    if (m) return { ...row, kind: 'knot', name: m[2], fn: !!m[1] };
    m = raw.match(/^(\s*(?:[*+]\s*)+(?:\([A-Za-z_]\w*\)\s*)?(?:\{[^{}]*\}\s*)*)(.*)$/);
    if (m) {
      const c = { ...row, kind: 'choice', pre: m[1], depth: (m[1].match(/^[\s*+]*/)[0].match(/[*+]/g) || []).length, conds: [...m[1].matchAll(/\{([^{}]*)\}/g)].map((x) => x[1].trim()) };
      const b = m[2].match(/^([^\[]*\[)([^\]]*)(\].*)$/);
      if (b) return { ...c, pre: c.pre + b[1], text: show(b[2]), post: b[3] };
      const [body, post] = cut(m[2], lang);
      return body ? { ...c, text: show(body), post } : code;
    }
    m = raw.match(/^(\s*(?:-(?!>)\s*)+(?:\([A-Za-z_]\w*\)\s*)?)(.*)$/);
    const pre = m ? m[1] : raw.match(/^\s*/)[0]; const gather = m ? (m[1].match(/-/g) || []).length : 0;
    const [body, post] = cut(raw.slice(pre.length), lang);
    if (!body) return { ...row, kind: jumpOf(post) || /->/.test(post) ? 'jump' : gather ? 'rejoin' : 'code', pre, gather, post };
    return words({ ...row, pre, gather, post }, body);
  });
}

// Typed words, made safe: nothing a writer types should turn into a tag, a jump or a new line by accident.
export function clean(s, kind, lang) {
  let t = String(s || '').replace(/[\s\u00a0]+/g, ' ').replace(/`{3,}/g, "'").trim();
  if (kind === 'who') return t.replace(/[^A-Za-z .'’-]/g, '').replace(/^[^A-Za-z]+/, '').slice(0, 31).trim().replace(/^[a-z]/, (c) => c.toUpperCase());
  if (kind === 'paren') return t.replace(/[()#]|->|\/\//g, '').trim();
  if (lang === 'ink') { t = t.replace(/->/g, '→').replace(/\/\//g, '/').replace(/\/\*|\*\//g, ''); if (kind === 'act') t = t.replace(/^[*+=~{}-]+\s*/, ''); }
  if (kind === 'choice') t = t.replace(/[[\]]/g, '');
  return t.replace(/\\?#/g, '\\#');
}

const hasWords = (r) => !['say', 'act', 'slug'].includes(r.kind) || !!clean(r.text, r.kind);
export function rowText(r, lang) {
  if (!r.dirty) return r.raw;
  const t = clean(r.text, r.kind, lang);
  if (r.kind === 'say') { const p = clean(r.paren, 'paren'); return `${r.pre}${clean(r.who, 'who') || 'SOMEONE'}${p ? ` (${p})` : ''}: ${t}${r.post}`; }
  // Brackets keep "Later: the door opens" a direction, not a line spoken by somebody called Later.
  if (r.kind === 'act') return `${r.pre}${r.wrap || LINE_RE.test(t) ? `(${t})` : t}${r.post}`;
  return `${r.pre}${t}${r.post}`;
}

// Back to text. A row left empty disappears, but never takes a jump or a rejoin with it.
export function toSrc(rows, lang) {
  const out = []; const lines = [];
  rows.forEach((r) => {
    let s = rowText(r, lang);
    if (r.dirty && !hasWords(r)) { const j = (r.post || '').match(/->.*$/)?.[0] || ''; if (!j && !r.gather) { lines.push(0); return; } s = `${r.pre}${j}`.trimEnd(); }
    out.push(s); lines.push(out.length);
  });
  return { src: `${out.join('\n')}\n`, lines };
}

const indentOf = (r) => (r?.pre ?? r?.raw ?? '').match(/^\s*/)[0];
const fixed = (r) => !!r.gather || /->/.test(r.post || '');
// First row after everything that belongs to the choice at i.
export function choiceEnd(rows, i) {
  let k = i + 1;
  while (k < rows.length && rows[k].kind !== 'knot' && !(rows[k].kind === 'choice' && rows[k].depth <= rows[i].depth) && !(rows[k].gather && rows[k].gather <= rows[i].depth)) k++;
  while (k > i + 1 && rows[k - 1].kind === 'blank') k--;
  return k;
}

// Add a row after row i (-1: at the top). Returns its place. A jump at the end of row i moves down to the new row, so it still plays.
export function insertRow(rows, i, row) {
  const at = rows[i]; let k = i + 1; let post = '';
  const pre = !at ? '' : at.kind === 'choice' ? `${indentOf(at)}  ` : indentOf(at);
  if (at?.kind === 'choice' && /->/.test(at.post)) { post = at.post.match(/\s*->.*$/)[0]; at.post = at.post.slice(0, -post.length); at.dirty = true; }
  else if (at && ['say', 'act'].includes(at.kind) && /->/.test(at.post)) { post = at.post.match(/\s*->[^#]*/)[0].trimEnd(); at.post = at.post.replace(post, ''); at.dirty = true; }
  if (at?.kind === 'choice') while (rows[k]?.kind === 'code' && /^\s*~/.test(rows[k].raw)) k++;
  rows.splice(k, 0, { pre, post, paren: '', text: '', ...row, dirty: true });
  return k;
}
export function insertChoice(rows, i) {
  const at = rows[i]; const k = choiceEnd(rows, i); const pad = indentOf(at);
  rows.splice(k, 0, { kind: 'choice', pre: `${pad}${Array(at.depth).fill('*').join(' ')} [`, post: ']', text: 'New question', depth: at.depth, conds: [], dirty: true }, { kind: 'say', pre: `${pad}  `, who: 'GABE', paren: '', text: 'New question', post: '', dirty: true });
  return k;
}
export function removeRow(rows, i) {
  const r = rows[i];
  if (r.kind === 'choice') { rows.splice(i, choiceEnd(rows, i) - i); return; }
  if (fixed(r)) { r.text = ''; r.dirty = true; Object.assign(r, toRows(toSrc([r], 'ink').src, 'ink')[0], { dirty: false }); return; }
  rows.splice(i, 1);
}
// Where row i would land one step up or down, or -1 when a branch, a heading or a jump is in the way.
export function moveTo(rows, i, dir) {
  if (!['say', 'act'].includes(rows[i]?.kind) || fixed(rows[i])) return -1;
  let k = i + dir;
  while (rows[k] && (rows[k].kind === 'blank' || (rows[k].kind === 'code' && /^\s*~/.test(rows[k].raw)))) k += dir;
  return rows[k] && ['say', 'act'].includes(rows[k].kind) && !fixed(rows[k]) ? k : -1;
}
export function moveRow(rows, i, dir) {
  const k = moveTo(rows, i, dir); if (k < 0) return i;
  [rows[i], rows[k]] = [rows[k], rows[i]]; return k;
}

// One row of a barks table: its lines and whatever sits between them (" / ", names, sounds in brackets).
export function barkVariants(row, group, hasSpeaker) {
  const b = barkCells(`### ${group || 'Barks'}\n| Trigger |${hasSpeaker ? ' Speaker |' : ''} Variants |\n|---|---|${hasSpeaker ? '---|' : ''}\n${row}`)[0];
  if (!b?.lines.length) return null;
  const many = b.speaker.split('/').map((s) => s.trim()); const list = []; let at = 0; let head = '';
  for (const l of b.lines) {
    let gap = row.slice(at, l.from);
    const m = gap.match(/^\s*\(([^()]+)\)/); // "(Wren)" after a group of lines says who speaks them
    if (list.length && m && many.length > 1 && many.includes(m[1].trim())) { list.at(-1).mark = m[0]; gap = gap.slice(m[0].length); }
    if (!list.length) { head = gap; gap = ''; }
    const q = l.raw.match(/^(["“])[^"”]*["”]([\s\S]*)$/);
    list.push({ gap, text: l.text, open: q ? q[1] : '"', tail: q ? q[2] : (l.raw.match(/\s*#\s*vo:.*$/) || [''])[0], raw: l.raw, vo: l.vo, speaker: l.speaker, mark: '' });
    at = l.from + l.raw.length;
  }
  let rest = row.slice(at); const m = rest.match(/^\s*\(([^()]+)\)/);
  if (m && many.length > 1 && many.includes(m[1].trim())) { list.at(-1).mark = m[0]; rest = rest.slice(m[0].length); }
  return { head, list, rest, trigger: b.trigger, speaker: b.speaker, many: many.length > 1 };
}
export const cleanBark = (s) => String(s || '').replace(/[\s\u00a0]+/g, ' ').replace(/["“”]/g, "'").replace(/\|/g, '/').replace(/`{3,}/g, "'").trim();
export function barkText(b) {
  const live = b.list.filter((v) => cleanBark(v.text)); const quoteAll = b.list.some((v) => v.dirty);
  return b.head + live.map((v, i) => {
    const body = !v.dirty && (!quoteAll || /^["“]/.test(v.raw)) ? v.raw : `${v.open}${cleanBark(v.text)}${v.open === '“' ? '”' : '"'}${v.tail}`;
    return (i ? v.gap || ' / ' : '') + body + v.mark;
  }).join('') + b.rest;
}
export function addBark(b, i) {
  const at = b.list[i];
  b.list.splice(i + 1, 0, { gap: ' / ', text: '', open: '"', tail: '', raw: '', vo: '', speaker: at.speaker, mark: at.mark, dirty: true }); at.mark = '';
  return i + 1;
}
export function removeBark(b, i) {
  const [v] = b.list.splice(i, 1); const prev = b.list[i - 1];
  if (v.mark && prev && prev.speaker === v.speaker && !prev.mark) prev.mark = v.mark;
  // The separator before the next line is the one that told the two groups apart.
  else if (v.mark && b.list[i] && i) b.list[i].gap = v.gap;
}
// Put changed bark rows and changed blocks back into a scene body. Keys: "ink:0", "script:1", "bark:4".
export function partsOf(body) {
  const src = String(body || ''); const out = {}; const n = { ink: 0, script: 0 };
  for (const m of src.matchAll(/```(ink|script)\n([\s\S]*?)```/g)) out[`${m[1]}:${n[m[1]]++}`] = m[2];
  const lines = src.split('\n'); barkCells(src).forEach((c, i) => (out[`bark:${i}`] = lines[c.line - 1]));
  return out;
}
export function withParts(body, changed) {
  const lines = String(body).split('\n'); const cells = barkCells(body);
  for (const [k, v] of Object.entries(changed)) if (k.startsWith('bark:')) { const c = cells[Number(k.slice(5))]; if (c) lines[c.line - 1] = v; }
  const n = { ink: 0, script: 0 };
  return lines.join('\n').replace(/```(ink|script)\n([\s\S]*?)```/g, (all, lang) => { const v = changed[`${lang}:${n[lang]++}`]; return v === undefined ? all : `\`\`\`${lang}\n${v.replace(/\n*$/, '\n')}\`\`\``; });
}
