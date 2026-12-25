// Voice IDs: one permanent ID per spoken line, written in the scene as "# vo: GAB_OTR_001".
// The ID ties a line to its wav, face animation and subtitle in Unreal, so three rules hold:
//   1. it stays with its line when the words are rewritten,
//   2. it is never given to another line, even after its own line is cut,
//   3. nobody has to type one: saving on the Codex (or `npm run voice`) adds what is missing.
// An ID is SPEAKER_SCENE_NUMBER. Each scene has its own code, and its front matter remembers the
// highest number handed out per speaker (voice: {code, used}), which is what makes rule 2 hold.
// Pure JS: the browser editors, the build and scripts/voice-ids.mjs all use this file.
import { parseInk, parseScript, lineTable, barkCells } from './dialogue.mjs';

// Codes of scenes that were deleted. Add the code here when you delete a scene, so it is never handed out again.
export const RETIRED_CODES = ['FOB']; // FOB: the booth, folded into Outside the Otter and the walk (Dec 24)

const TAG = /#\s*vo:[ \t]*([^\s#"/|]*)/;
const NAMES = { GABE: 'GAB', WREN: 'WRN', LU: 'LU', DECLAN: 'DEC', CARRICK: 'CAR', RAY: 'RAY', GUARDS: 'GRD', 'DOCK WORKERS': 'DWK', 'ANY OF THE THREE': 'CRW' };

// The short speaker part of an ID. It is only a readable label: if a line changes speaker, its ID stays.
export function speakerPrefix(who) {
  const w = String(who || '').toUpperCase().trim();
  if (NAMES[w]) return NAMES[w];
  if (/\bAND\b|&/.test(w)) return 'CRW';
  return (w.replace(/[^A-Z ]/g, '').trim().split(/\s+/)[0] || 'VOX').slice(0, 3);
}

// A code for a new scene, from its file name: the first free one of GET, GETA, GET2...
export function sceneCode(slug, taken = []) {
  const no = new Set([...taken, ...RETIRED_CODES]);
  const words = String(slug || '').toUpperCase().split(/[^A-Z0-9]+/).filter((w) => /^[A-Z]/.test(w) && !['THE', 'A', 'AN', 'OF', 'TO', 'AND', 'IN', 'ON', 'AT'].includes(w));
  const all = words.join('') || 'SCN';
  const tries = [all.slice(0, 3), ...(words.length > 2 ? [words.map((w) => w[0]).join('').slice(0, 4)] : []), all.slice(0, 4)];
  for (let n = 2; ;) { const c = tries.shift() || `${all.slice(0, 3)}${n++}`; if (c.length > 1 && !no.has(c)) return c; }
}

// Every spoken line in a scene body, in written order, with where its ID is or should go.
export function voiceSlots(body) {
  const src = String(body || ''); const out = [];
  const starts = [0]; for (let i = 0; i < src.length; i++) if (src[i] === '\n') starts.push(i + 1);
  const lineAt = (pos) => { let lo = 0, hi = starts.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (starts[m] <= pos) lo = m; else hi = m - 1; } return lo; };
  const textOf = (n) => src.slice(starts[n], n + 1 < starts.length ? starts[n + 1] - 1 : src.length).replace(/\r$/, '');
  const slot = (from, raw, who, text) => {
    const m = raw.match(TAG);
    if (m) return out.push({ who, text, id: m[1], from: from + m.index, to: from + m.index + m[0].length, pad: '' });
    const at = from + raw.replace(/\s+$/, '').length;
    out.push({ who, text, id: '', from: at, to: at, pad: ' ' });
  };
  for (const m of src.matchAll(/```(ink|script)\n([\s\S]*?)```/g)) {
    const first = lineAt(m.index) + 1; const ink = m[1] === 'ink';
    const rows = ink ? lineTable(parseInk(m[2])) : parseScript(m[2]);
    for (const l of rows) {
      if (l.kind !== 'say') continue;
      const n = first + l.line - 1; let raw = textOf(n);
      // In Ink the tag goes before a comment or a jump at the end of the line.
      if (ink) raw = raw.replace(/(?<![:\\])\/\/.*$|\/\*.*$/, '').replace(/\s*->[^#]*$/, '');
      slot(starts[n], raw, l.who, l.text);
    }
  }
  for (const c of barkCells(src)) for (const v of c.lines) slot(starts[c.line - 1] + v.from, v.raw, v.speaker, v.text);
  return out.sort((a, b) => a.from - b.from);
}

const same = (a, b) => a.who.toUpperCase() === b.who.toUpperCase();
const words = (s) => new Set(String(s).toLowerCase().match(/[\p{L}\p{N}']+/gu) || []);
function likeness(a, b) {
  const x = words(a), y = words(b); if (!x.size || !y.size) return 0;
  let n = 0; for (const w of x) if (y.has(w)) n++;
  return n / Math.max(x.size, y.size);
}

// Give every line in `body` its ID. `old` is the scene before this edit: it is how a line that was
// retyped without its tag gets its own ID back instead of a new one. `oldVoice` is that version's record
// (the same as `voice` in the browser; the terminal tool compares with main, which may be further back).
// `moved` holds IDs that were live in another scene, so a line coming back to its first scene keeps its ID.
// Returns { body, voice, added, restored, replaced }.
export function stampVoiceIds(body, { voice = null, old = null, oldVoice = voice, code = '', moved = new Set() } = {}) {
  const slots = voiceSlots(body); const before = old == null ? [] : voiceSlots(old).filter((s) => s.id);
  const c = voice?.code || code; const known = oldVoice?.used || null;
  const result = { body: String(body), voice: voice || null, added: [], restored: [], replaced: [] };
  if (!slots.length && !before.length) return result;
  if (!c) throw new Error('This scene has no voice code.');
  const used = { ...(voice?.used || {}) };
  const own = (id) => { const m = String(id).match(/^([A-Z0-9]+)_([A-Z0-9]+)_(\d+)$/); return m && m[2] === c ? { p: m[1], n: Number(m[3]) } : null; };
  const oldById = new Map(before.map((s) => [s.id, s]));

  // An ID that appears twice stays with the line that had it. A cut line's ID typed again is not reused.
  const claims = new Map();
  for (const s of slots) if (s.id) claims.set(s.id, [...(claims.get(s.id) || []), s]);
  for (const [id, list] of claims) {
    const was = oldById.get(id); const o = own(id);
    const retired = known && old != null && !was && !moved.has(id) && o && o.n <= (known[o.p] || 0);
    const keep = retired ? null : (was && list.find((s) => same(s, was) && s.text === was.text)) || list[0];
    for (const s of list) if (s !== keep) { s.dropped = id; s.id = ''; }
  }
  for (const s of [...before, ...slots]) { const o = own(s.id); if (o) used[o.p] = Math.max(used[o.p] || 0, o.n); }

  // Lines that lost their tag: the same words first, then the nearest rewrite in the same place.
  const live = new Set(slots.map((s) => s.id).filter(Boolean));
  let gone = before.filter((s) => !live.has(s.id));
  const give = (s, was) => { s.id = was.id; live.add(was.id); gone = gone.filter((g) => g !== was); result.restored.push(was.id); };
  const open = () => slots.filter((s) => !s.id && !s.dropped);
  for (const s of open()) { const was = gone.find((g) => same(g, s) && g.text === s.text); if (was) give(s, was); }
  const gapOf = (list, s, keep) => { let i = list.indexOf(s) - 1; while (i >= 0 && !keep.has(list[i].id)) i--; return i < 0 ? '' : list[i].id; };
  const anchors = new Set(before.map((s) => s.id).filter((id) => live.has(id)));
  const pairs = open().map((s) => ({ s, gap: gapOf(slots, s, anchors) }));
  const lost = gone.map((g) => ({ g, gap: gapOf(before, g, anchors) }));
  const ranked = pairs.flatMap((p) => lost.filter((l) => same(l.g, p.s)).map((l) => ({ p, l, near: l.gap === p.gap ? 1 : 0, score: likeness(l.g.text, p.s.text) }))).filter((x) => x.score >= (x.near ? 0.4 : 0.6)).sort((a, b) => b.near - a.near || b.score - a.score);
  for (const { p, l } of ranked) if (!p.s.id && gone.includes(l.g)) give(p.s, l.g);
  // Nothing alike left: if this speaker has as many untagged lines here as went missing, they are rewrites.
  for (const p of pairs) {
    if (p.s.id) continue;
    const mine = pairs.filter((q) => !q.s.id && q.gap === p.gap && same(q.s, p.s));
    const theirs = lost.filter((l) => gone.includes(l.g) && l.gap === p.gap && same(l.g, p.s));
    if (mine.length === theirs.length) mine.forEach((q, i) => give(q.s, theirs[i].g));
  }

  // New lines. A speaker keeps the prefix they already have in this scene (the regulars are RG1 and RG2).
  const prefixes = new Map();
  for (const s of [...before, ...slots]) { const m = s.id.match(/^([A-Z0-9]+)_/); const w = s.who.toUpperCase(); if (m && !prefixes.has(w)) prefixes.set(w, m[1]); }
  for (const s of slots) {
    if (s.id) continue;
    const p = prefixes.get(s.who.toUpperCase()) || speakerPrefix(s.who);
    used[p] = (used[p] || 0) + 1;
    s.id = `${p}_${c}_${String(used[p]).padStart(3, '0')}`;
    if (s.dropped) result.replaced.push({ from: s.dropped, to: s.id }); else result.added.push(s.id);
  }

  let text = String(body);
  for (const s of [...slots].reverse()) text = `${text.slice(0, s.from)}${s.pad}# vo: ${s.id}${text.slice(s.to)}`;
  result.body = text;
  result.voice = { code: c, used: Object.fromEntries(Object.entries(used).sort(([a], [b]) => a.localeCompare(b))) };
  return result;
}
