// The conversation model behind /dialogue/: reads the Ink (and screenplay) we write in scene
// articles and works out the shape of each conversation: which lines play together, where the
// player chooses, where the branches rejoin, where the flow jumps, and which story flags each
// part sets or needs. Pure JS with no imports, so the build and the live editor in the browser
// use the same code.
//
// It reads the Ink we write (knots, stitches, choices, gathers, diverts, ~ logic, VAR, {conditions},
// # tags). It is not a full Ink parser: inkjs still compiles and plays the story, and its errors win.

export const LINE_RE = /^([A-Z][A-Za-z .'’-]{0,30}?)(?:\s*\(([^)]*)\))?:\s+(.*)$/;
const KEYWORDS = new Set(['not', 'and', 'or', 'true', 'false', 'mod', 'has', 'hasnt', 'temp', 'return', 'else', 'END', 'DONE', 'TURNS_SINCE', 'CHOICE_COUNT', 'RANDOM', 'SEED_RANDOM', 'LIST_COUNT', 'LIST_MIN', 'LIST_MAX', 'LIST_VALUE', 'LIST_ALL', 'LIST_RANGE', 'LIST_INVERT', 'LIST_RANDOM', 'READ_COUNT', 'TURNS', 'POW', 'FLOOR', 'CEILING', 'INT', 'FLOAT']);

// Identifiers used inside a condition or expression (strings removed).
export function identsIn(expr) {
  const s = String(expr || '').replace(/"[^"]*"/g, '');
  return [...new Set([...s.matchAll(/[A-Za-z_][A-Za-z0-9_.]*/g)].map((m) => m[0]).filter((w) => !KEYWORDS.has(w) && !/^\d/.test(w)))];
}

// Split "text # tag # tag" and pull out vo:, shot: and other tags.
function splitTags(s) {
  const parts = s.split(/(?<!\\)#/);
  const text = parts.shift().replace(/\\#/g, '#');
  const tags = parts.map((t) => t.trim()).filter(Boolean);
  const named = {};
  for (const t of tags) { const m = t.match(/^([a-z_]+)\s*:\s*(.*)$/i); if (m) named[m[1].toLowerCase()] = m[2].trim(); }
  return { text: text.trim(), tags, named };
}

// One written line, split into speaker / direction / words, or an action line.
export function readLine(raw) {
  const { text, tags, named } = splitTags(raw);
  const m = text.match(LINE_RE);
  if (m) return { kind: 'say', who: m[1].trim(), paren: m[2] || '', text: m[3], tags, vo: named.vo || '', shot: named.shot || '' };
  return { kind: 'act', text, tags, vo: named.vo || '', shot: named.shot || '' };
}

// Pull the divert off the end of a line: "text -> target", "-> a ->" (tunnel), "->->".
function takeDivert(s) {
  let m = s.match(/^(.*?)\s*->->\s*$/);
  if (m) return { rest: m[1], divert: { to: '->->', tunnel: false } };
  m = s.match(/^(.*?)\s*->\s*([A-Za-z_][\w.]*)\s*->\s*$/);
  if (m) return { rest: m[1], divert: { to: m[2], tunnel: true } };
  m = s.match(/^(.*?)\s*->\s*([A-Za-z_][\w.]*)\s*(?:\([^)]*\))?\s*$/);
  if (m) return { rest: m[1], divert: { to: m[2], tunnel: false } };
  return { rest: s, divert: null };
}

// Leading "(label)" and "{condition}" groups on a choice or gather.
function takeLabelAndConds(s) {
  let label = ''; const conds = [];
  s = s.trimStart();
  for (;;) {
    let m = s.match(/^\(([A-Za-z_]\w*)\)\s*/);
    if (m && !label) { label = m[1]; s = s.slice(m[0].length); continue; }
    m = s.match(/^\{([^{}]*)\}\s*/);
    if (m && !/[:|]/.test(m[1])) { conds.push(m[1].trim()); s = s.slice(m[0].length); continue; }
    break;
  }
  return { label, conds, rest: s };
}

// Inline {conditions}: "{x: a|b}" and "{x}" read x. Text alternatives {a|b} read nothing.
function inlineReads(s) {
  const out = [];
  for (const m of String(s).matchAll(/\{([^{}]*)\}/g)) {
    const body = m[1];
    const colon = body.indexOf(':');
    if (colon > 0) out.push(...identsIn(body.slice(0, colon)));
    else if (!body.includes('|') && !/^[~&!$]/.test(body)) out.push(...identsIn(body));
  }
  return out;
}

const noComments = (src) => {
  // Remove /* */ blocks (keeping line breaks so line numbers hold).
  return src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ''));
};

// Parse one Ink source into a flow graph.
// Returns { nodes, edges, vars, sets, reads, knots, labels, entry, issues }.
export function parseInk(src) {
  const lines = noComments(String(src || '')).split('\n');
  const nodes = []; const edges = [];
  const vars = []; const sets = []; const reads = [];
  const knots = []; const labels = {}; // name -> node id
  const issues = [];
  let knot = ''; let stitch = ''; let firstStitchPending = false;
  let cur = null; let levels = []; // levels[d] = { hub, ends: [] }
  let pendingEnds = [];
  let braceDepth = 0; // inside a multi-line {...} block
  let condStack = []; let condFirst = [];
  let inFunction = false;

  const scopeName = () => (stitch ? `${knot}.${stitch}` : knot) || '(start)';
  const mk = (kind, props = {}) => {
    const n = { id: `n${nodes.length}`, kind, knot, stitch, lines: [], sets: [], needs: [], line: props.line || 0, ...props };
    nodes.push(n); return n;
  };
  const edge = (from, to, props = {}) => { if (from && to) edges.push({ from: from.id || from, to: to.id || to, ...props }); };
  const ensureCur = (ln) => { if (!cur) { cur = mk('block', { line: ln, orphan: true }); } return cur; };
  const closeScope = () => {
    // Anything still open at the end of a knot or stitch is a loose end.
    const ends = [...pendingEnds];
    for (let d = levels.length - 1; d >= 1; d--) if (levels[d]) ends.push(...levels[d].ends);
    if (cur) ends.push(cur);
    for (const e of ends) if (e && e.kind !== 'knot') e.loose = true; else if (e && e.kind === 'knot' && !nodes.some((n) => n.knot === e.knot && n !== e)) e.loose = true;
    cur = null; levels = []; pendingEnds = [];
  };
  // The top of the story, before the first knot.
  cur = mk('knot', { title: 'Start', start: true, line: 1 });
  const divertFrom = (from, d, ln, label) => {
    if (!from) return;
    const scope = knot;
    edge(from, `@${d.to}`, { kind: d.to === '->->' ? 'return' : d.tunnel ? 'tunnel' : 'divert', scope, label: label || '', line: ln });
  };

  lines.forEach((rawLine, i) => {
    const ln = i + 1;
    let raw = rawLine;
    const slash = raw.search(/(?<![:\\])\/\//);
    const comment = slash >= 0 ? raw.slice(slash + 2).trim() : '';
    if (slash >= 0) raw = raw.slice(0, slash);
    const t = raw.trim();
    if (!t) return;

    // Multi-line conditional blocks: { cond: ... } spanning lines, or { - cond: ... }.
    if (braceDepth > 0) {
      if (/^\}\s*$/.test(t)) { braceDepth--; condStack.pop(); condFirst.pop(); return; }
      const br = t.match(/^-\s*(else\s*:|[^:]*:)\s*(.*)$/);
      if (br) {
        const c = br[1].replace(/:\s*$/, '').trim(); const top = condStack.length - 1;
        if (c === 'else') condStack[top] = condFirst[top] ? `not (${condFirst[top]})` : 'else';
        else { condStack[top] = c; if (!condFirst[top]) condFirst[top] = c; ensureCur(ln).needs.push(...identsIn(c).map((v) => ({ v, cond: c, line: ln }))); for (const v of identsIn(c)) reads.push({ v, node: cur.id, cond: c, line: ln }); }
        if (!br[2]) return; return handleText(br[2], ln);
      }
      return handleText(t, ln);
    }
    if (/^INCLUDE\s/.test(t)) return;
    let m = t.match(/^(VAR|CONST)\s+([A-Za-z_]\w*)\s*=\s*(.+)$/);
    if (m) { vars.push({ name: m[2], value: m[3].trim(), const: m[1] === 'CONST', note: comment, line: ln }); return; }
    m = t.match(/^LIST\s+([A-Za-z_]\w*)\s*=\s*(.+)$/);
    if (m) { vars.push({ name: m[1], value: m[2].trim(), list: true, note: comment, line: ln }); return; }
    m = t.match(/^={2,}\s*(function\s+)?([A-Za-z_]\w*)(\s*\([^)]*\))?\s*=*\s*$/);
    if (m) {
      closeScope();
      inFunction = !!m[1];
      knot = m[2]; stitch = ''; firstStitchPending = true;
      if (inFunction) { knots.push({ name: knot, fn: true, line: ln }); cur = null; return; }
      cur = mk('knot', { title: knot, line: ln });
      knots.push({ name: knot, node: cur.id, line: ln, stitches: [] });
      labels[knot] = cur.id;
      return;
    }
    if (inFunction) {
      // Functions: record what they set and read, but keep them out of the flow.
      const a = t.match(/^~\s*([A-Za-z_]\w*)\s*(\+=|-=|=|\+\+|--)\s*(.*)$/);
      if (a && !/^temp\b/.test(a[1])) sets.push({ v: a[1], op: a[2], value: a[3], node: null, fn: knot, line: ln });
      return;
    }
    m = t.match(/^=\s*([A-Za-z_]\w*)(\s*\([^)]*\))?\s*$/);
    if (m) {
      const prev = cur && firstStitchPending ? cur : null;
      const knotEmpty = prev && prev.kind === 'knot' && !nodes.some((n) => n.knot === knot && n !== prev);
      if (!firstStitchPending || !knotEmpty) closeScope(); else { cur = null; levels = []; pendingEnds = []; }
      stitch = m[1];
      const s = mk('knot', { title: `${knot}.${stitch}`, stitchOf: knot, line: ln });
      const k = knots.find((x) => x.name === knot); if (k) k.stitches.push({ name: stitch, node: s.id, line: ln });
      labels[`${knot}.${stitch}`] = s.id; if (!labels[stitch]) labels[stitch] = s.id;
      if (knotEmpty) edge(prev, s, { kind: 'flow' });
      firstStitchPending = false;
      cur = s; return;
    }
    if (/^~/.test(t)) {
      const body = t.replace(/^~\s*/, '');
      const a = body.match(/^(?:temp\s+)?([A-Za-z_]\w*)\s*(\+=|-=|=|\+\+|--)\s*(.*)$/);
      const n = ensureCur(ln);
      if (a && !/^temp\s/.test(body)) { const s = { v: a[1], op: a[2], value: a[3].trim(), node: n.id, line: ln }; sets.push(s); n.sets.push(s); }
      else n.lines.push({ kind: 'logic', text: body, line: ln });
      return;
    }
    // Choice
    m = t.match(/^((?:[*+]\s*)+)(.*)$/);
    if (m) {
      const depth = (m[1].match(/[*+]/g) || []).length;
      const sticky = m[1].trim().startsWith('+');
      // Close deeper weaves: their loose ends belong to the choice they sat under.
      const carried = [];
      for (let d = levels.length - 1; d > depth; d--) if (levels[d]) { carried.push(...levels[d].ends); levels[d] = undefined; }
      levels.length = Math.max(levels.length, depth + 1);
      let lv = levels[depth];
      if (!lv) { lv = levels[depth] = { hub: ensureCur(ln), ends: [] }; if (cur) cur.hub = true; }
      else { if (cur) lv.ends.push(cur); lv.ends.push(...carried); }
      if (!levels[depth].hub) levels[depth].hub = ensureCur(ln);
      const { label, conds, rest } = takeLabelAndConds(m[2]);
      const { rest: body, divert } = takeDivert(rest);
      const bm = body.match(/^([^\[]*)\[([^\]]*)\]?(.*)$/);
      const shown = bm ? (bm[1] + bm[2]).trim() : body.trim();
      const after = bm ? (bm[1] + bm[3]).trim() : body.trim();
      const tags = splitTags(after);
      const c = mk('choice', { title: shown, sticky, depth, conds, label, line: ln, fallback: !shown && !after });
      for (const cd of conds) for (const v of identsIn(cd)) { c.needs.push({ v, cond: cd, line: ln }); reads.push({ v, node: c.id, cond: cd, line: ln }); }
      for (const v of inlineReads(shown)) { reads.push({ v, node: c.id, cond: shown, line: ln }); }
      if (label) { labels[`${knot}.${label}`] = c.id; labels[label] = labels[label] || c.id; }
      edge(levels[depth].hub, c, { kind: 'choice', label: shown, cond: conds.join(' and '), sticky });
      if (tags.text) c.lines.push({ ...readLine(after), line: ln });
      cur = c;
      if (divert) { divertFrom(c, divert, ln); if (!divert.tunnel) cur = null; }
      return;
    }
    // Gather
    m = t.match(/^((?:-(?!>)\s*)+)(.*)$/);
    if (m && !/^-\s*>/.test(t)) {
      const depth = (m[1].match(/-/g) || []).length;
      const ends = [];
      for (let d = levels.length - 1; d >= depth; d--) if (levels[d]) { ends.push(...levels[d].ends); levels[d] = undefined; }
      levels.length = Math.min(levels.length, depth);
      if (cur) ends.push(cur);
      const { label, rest } = takeLabelAndConds(m[2]);
      const g = mk('gather', { label, depth, line: ln, title: label || '' });
      for (const e of ends) edge(e, g, { kind: e.kind === 'choice' || e.branch ? 'rejoin' : 'flow' });
      if (!ends.length) g.orphan = true;
      if (label) { labels[`${knot}.${label}`] = g.id; labels[label] = labels[label] || g.id; }
      cur = g;
      if (rest.trim()) handleText(rest, ln);
      return;
    }
    handleText(t, ln);
  });
  closeScope();

  function handleText(t, ln) {
    // A multi-line conditional opens with "{" or "{cond:" and no closing brace.
    const open = t.match(/^\{([^{}]*)$/);
    if (open) {
      braceDepth++;
      const c = open[1].replace(/:\s*$/, '').trim();
      condStack.push(c); condFirst.push(c);
      if (c) ensureCur(ln).needs.push(...identsIn(c).map((v) => ({ v, cond: c, line: ln })));
      if (c) for (const v of identsIn(c)) reads.push({ v, node: cur.id, cond: c, line: ln });
      return;
    }
    const { rest, divert } = takeDivert(t);
    const n = ensureCur(ln);
    if (rest.trim()) {
      const L = { ...readLine(rest), line: ln };
      if (condStack.length && condStack[condStack.length - 1]) L.cond = condStack[condStack.length - 1];
      n.lines.push(L);
      for (const v of inlineReads(rest)) { reads.push({ v, node: n.id, cond: rest, line: ln }); n.needs.push({ v, cond: rest, line: ln, inline: true }); }
    }
    if (divert) {
      const c = condStack.length ? condStack[condStack.length - 1] : '';
      divertFrom(n, divert, ln, c ? `if ${c}` : '');
      if (!divert.tunnel && !condStack.length) cur = null;
    }
  }

  // Resolve divert targets to nodes.
  const end = { id: 'END', kind: 'end', title: 'End', lines: [], sets: [], needs: [] };
  let usedEnd = false; const external = [];
  for (const e of edges) {
    if (typeof e.to !== 'string' || !e.to.startsWith('@')) continue;
    const name = e.to.slice(1);
    if (name === 'END' || name === 'DONE' || name === '->->') { e.to = 'END'; usedEnd = true; if (name === '->->') e.kind = 'return'; continue; }
    const id = labels[`${e.scope}.${name}`] || labels[name];
    if (id) { e.to = id; if (nodes.find((n) => n.id === id)?.kind !== 'choice') e.jump = true; }
    else { e.to = `ext:${name}`; external.push(name); }
  }
  if (usedEnd) nodes.push(end);
  for (const name of [...new Set(external)]) nodes.push({ id: `ext:${name}`, kind: 'external', title: name, lines: [], sets: [], needs: [] });

  // Mark back-jumps (to an earlier line) so the map can draw them as loops.
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  for (const e of edges) { const a = byId[e.from], b = byId[e.to]; if (a && b && b.line && a.line && b.line <= a.line && e.kind !== 'choice') e.back = true; }

  // Reads of knots, stitches and labels are visit counts, not story flags.
  const varNames = new Set(vars.map((v) => v.name));
  for (const r of reads) r.visit = !varNames.has(r.v) && !!labels[r.v];

  // Checks a writer would want to know about.
  const incoming = new Set(edges.map((e) => e.to));
  const start = nodes.find((n) => n.start);
  // Drop the Start card when the scene has nothing before its first knot (it is entered from the game).
  if (start && !start.lines.length && !start.sets.length && !edges.some((e) => e.from === start.id || e.to === start.id)) { nodes.splice(nodes.indexOf(start), 1); start.dropped = true; }
  for (const n of nodes) {
    if (n.loose && !n.start) issues.push({ level: 'warn', line: n.line, msg: `The flow runs out here without a divert (-> somewhere or -> END).` });
    if (n.kind === 'knot' && !incoming.has(n.id) && n.knot && !n.stitchOf) n.entryPoint = true; // entered from the game
    if ((n.kind === 'block' && n.orphan && !incoming.has(n.id)) || (n.kind === 'gather' && n.orphan && !incoming.has(n.id) && n.depth > 0)) issues.push({ level: 'warn', line: n.line, msg: 'Nothing leads to these lines, so they can never play.' });
    if (n.kind === 'choice' && !n.lines.length && !edges.some((e) => e.from === n.id)) issues.push({ level: 'note', line: n.line, msg: `The choice "${n.title}" has no reply.` });
  }
  for (const name of [...new Set(external)]) issues.push({ level: 'note', msg: `Jumps to "${name}", which isn't in this scene (another scene, or a typo).` });

  return { nodes, edges, vars, sets, reads, knots, labels, entry: start && !start.dropped ? start.id : null, issues };
}

// The lines in a ```script (screenplay) block.
export function parseScript(src) {
  const out = [];
  String(src || '').split('\n').forEach((raw, i) => {
    const t = raw.trim(); if (!t) return;
    if (/^(INT\.|EXT\.|INT\/EXT\.|I\/E\.)/.test(t)) { out.push({ kind: 'slug', text: t, line: i + 1 }); return; }
    if (/^\(.*\)$/.test(t)) { out.push({ kind: 'act', text: t.slice(1, -1), line: i + 1 }); return; }
    const l = { ...readLine(t), line: i + 1 };
    // "[trim]" marks a line that can go if the scene runs long. It is a note, not something anyone says.
    if (/\s*\[trim\]$/i.test(l.text)) { l.text = l.text.replace(/\s*\[trim\]$/i, ''); l.optional = true; }
    out.push(l);
  });
  return out;
}

// Spoken lines in play order (for the line table), with where they sit in the flow.
export function lineTable(g) {
  const rows = [];
  for (const n of g.nodes) {
    const where = n.kind === 'choice' ? `after "${n.title}"` : n.kind === 'gather' && n.label ? `at ${n.label}` : '';
    const cond = n.kind === 'choice' && n.conds.length ? n.conds.join(' and ') : '';
    for (const l of n.lines) if (l.kind === 'say' || l.kind === 'act') rows.push({ ...l, knot: n.knot ? (n.stitch ? `${n.knot}.${n.stitch}` : n.knot) : 'start', where, cond: l.cond || cond, node: n.id });
  }
  return rows.sort((a, b) => a.line - b.line);
}

// The fenced blocks in an article body: ```ink, ```script and the barks tables.
export function blocksIn(body) {
  const out = [];
  const re = /```(ink|script)\n([\s\S]*?)```/g; let m;
  while ((m = re.exec(String(body || '')))) out.push({ lang: m[1], src: m[2], at: m.index });
  return out;
}

// Replace the nth ```lang block in a body (used by the live editor when saving).
export function replaceBlock(body, lang, n, src) {
  let i = -1;
  return String(body).replace(new RegExp('```' + lang + '\\n([\\s\\S]*?)```', 'g'), (all) => (++i === n ? '```' + lang + '\n' + src.replace(/\n*$/, '\n') + '```' : all));
}

// Barks: markdown tables headed "Trigger | Variants" or "Trigger | Speaker | Variants". Lines are in quotes,
// split by " / ", each with its own "# vo:" id. Notes in (brackets) are sounds or directions, not lines.
// When a row has several speakers, each group of lines ends with its name: "Moving." / "Going." (Wren) · "If I must." (Lu)
export function barkCells(body) {
  const out = []; let group = ''; let fenced = false;
  const lines = String(body || '').split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (/^```/.test(lines[i])) { fenced = !fenced; continue; }
    if (fenced) continue;
    const h = lines[i].match(/^#{2,4}\s+(.*)$/); if (h) { group = h[1].trim(); continue; }
    const head = lines[i].match(/^\|\s*Trigger\s*\|(\s*Speaker\s*\|)?\s*Variants?\s*\|/i);
    if (!head) continue;
    i += 2;
    for (; i < lines.length && /^\|/.test(lines[i]); i++) {
      const cells = []; let at = 1;
      for (const c of lines[i].slice(1).split('|')) { cells.push({ text: c, at }); at += c.length + 1; }
      const trigger = cells[0]?.text.trim(); const cell = cells[head[1] ? 2 : 1];
      if (!trigger || !cell) continue;
      const names = head[1] ? cells[1].text.trim() : group.replace(/\s*[,(].*$/, '');
      const list = names.split('/').map((s) => s.trim()).filter(Boolean);
      const tag = '(?:\\s*#\\s*vo:[ \\t]*[^\\s#"/|]*)?';
      const quoted = [...cell.text.matchAll(new RegExp(`["“]([^"”]+)["”]${tag}`, 'g'))];
      const found = quoted.length ? quoted.map((m) => ({ raw: m[0], text: m[1], from: m.index }))
        : [...cell.text.matchAll(/(?:^|\s\/\s)\s*((?:(?!\s\/\s).)+)/g)].map((m) => ({ raw: m[1].trimEnd(), text: m[1].replace(/#\s*vo:.*$/, '').trim(), from: m.index + m[0].length - m[1].length })).filter((v) => v.text && !/^\(.*\)$/.test(v.text));
      const ends = [...cell.text.matchAll(/\(([^()]+)\)/g)].filter((m) => list.includes(m[1].trim()));
      const rows = found.map((v) => ({ ...v, from: cell.at + v.from, vo: (v.raw.match(/#\s*vo:[ \t]*([^\s#"/|]*)/) || [])[1] || '', speaker: ends.find((e) => e.index > v.from)?.[1].trim() || names }));
      out.push({ group, trigger, speaker: names, hasSpeaker: !!head[1], lines: rows, line: i + 1 });
    }
  }
  return out;
}
export function parseBarks(body) {
  return barkCells(body).map(({ group, trigger, speaker, hasSpeaker, lines, line }) => ({ group, trigger, speaker, hasSpeaker, line, variants: lines.map((l) => l.text), lines: lines.map(({ text, vo, speaker: who }) => ({ text, vo, speaker: who })) }));
}

// Fingerprint of a scene's words (Ink, scripts and barks, not the notes around them). Stored when a
// person passes a scene, so any later change to the words shows up. Line endings, trailing spaces and
// voice ids don't count, so adding an id never undoes a review.
export function scriptHash(body) {
  const text = JSON.stringify([
    blocksIn(String(body || '').replace(/\r\n/g, '\n')).map((b) => [b.lang, b.src.replace(/[ \t]*#\s*vo:[ \t]*[^\s#]*/g, '').replace(/[ \t]+$/gm, '').trim()]),
    parseBarks(String(body || '').replace(/\r\n/g, '\n')).map((b) => [b.group, b.trigger, b.lines.map((l) => [l.speaker, l.text])]),
  ]);
  let h = 0xcbf29ce484222325n;
  for (const c of new TextEncoder().encode(text)) h = BigInt.asUintN(64, (h ^ BigInt(c)) * 0x100000001b3n);
  return `w${h.toString(16).padStart(16, '0')}`; // the letter keeps YAML from reading it as a number
}

// Ink names must be unique across the whole game story: scene entry knot from its slug.
export const entryKnot = (slug, n = 0, count = 1) => `scene_${slug.replace(/[^A-Za-z0-9]+/g, '_')}${count > 1 ? `_${n + 1}` : ''}`;

// A cutscene's entry knot. It only needs its own name when the scene also holds a conversation.
export const scriptKnot = (slug, n = 0, count = 1, inks = 0) => `${entryKnot(slug)}${inks ? '_script' : ''}${count > 1 ? `_${n + 1}` : ''}`;

// A screenplay as Ink: the same lines in order, no choices. Marks that mean something in Ink are escaped.
const inkText = (s) => String(s).replace(/[\\{}|#~<>\[\]]/g, '\\$&').replace(/->/g, '-\\>').replace(/\/(?=[/*])/g, '/\\').replace(/^([*+=-])/, '\\$1').replace(/^(VAR|CONST|LIST|INCLUDE|EXTERNAL|TODO)\b/, '\\$1');
export function scriptInk(src) {
  const rows = parseScript(src).map((l) => {
    const tags = [...(l.tags || []), ...(l.optional ? ['optional'] : []), ...(l.kind === 'slug' ? ['slug'] : [])];
    const text = l.kind === 'say' ? `${l.who}${l.paren ? ` (${l.paren})` : ''}: ${l.text}` : l.text;
    return inkText(text) + tags.map((t) => ` # ${t}`).join('');
  });
  return [...rows, '-> END', ''].join('\n');
}

// Build the one game story Unreal loads: every conversation and cutscene, each behind its own entry knot,
// with every VAR hoisted to the top. Barks aren't in it: they are picked by trigger, not played in order. Returns { ink, entries, problems }.
export function gameStory(scenes) {
  const header = ['// MEGAVAN game story. Built from the Codex scene articles on every deploy.', '// Do not edit this file: edit the scene on the Codex. Each scene starts at its scene_ knot.', ''];
  const decl = []; const body = []; const entries = []; const problems = []; const seenVar = new Map(); const seenKnot = new Map();
  for (const s of scenes) {
    const scripts = s.scripts || [];
    [...s.blocks, ...scripts.map(scriptInk)].forEach((src, i) => {
      const n = i - s.blocks.length;
      const entry = n < 0 ? entryKnot(s.slug, i, s.blocks.length) : scriptKnot(s.slug, n, scripts.length, s.blocks.length);
      entries.push({ slug: s.slug, title: s.title, knot: entry });
      const pre = []; const rest = []; let inKnot = false;
      for (const line of src.split('\n')) {
        const v = line.match(/^\s*(VAR|CONST|LIST)\s+([A-Za-z_]\w*)/);
        if (v) { if (seenVar.has(v[2])) problems.push(`Flag "${v[2]}" is declared in both ${seenVar.get(v[2])} and ${s.slug}. Use one name per flag.`); else { seenVar.set(v[2], s.slug); decl.push(`${line.trim()}  // from ${s.slug}`); } continue; }
        const k = line.match(/^\s*={2,}\s*(?:function\s+)?([A-Za-z_]\w*)/);
        if (k) { inKnot = true; if (seenKnot.has(k[1])) problems.push(`Knot "${k[1]}" is in both ${seenKnot.get(k[1])} and ${s.slug}. Knot names must be unique across the game.`); else seenKnot.set(k[1], s.slug); }
        (inKnot ? rest : pre).push(line);
      }
      body.push(`\n// ===== ${s.title} (${s.slug}) =====`, `== ${entry} ==`, ...(pre.some((l) => l.trim()) ? pre : ['-> END']), ...rest);
    });
  }
  return { ink: [...header, ...decl, '', '-> END', ...body, ''].join('\n'), entries, problems };
}
