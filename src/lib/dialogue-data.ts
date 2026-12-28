// Build-time view of every script, conversation and bark set in the Codex, for /dialogue/.
// Scenes are the source; nothing here is stored anywhere else.
import { articles, index, type Article } from './data';
import { resolve, linksIn } from './wiki.mjs';
import { compileInk } from './ink.mjs';
import { partsOf } from './script-rows.mjs';
import { parseInk, parseScript, parseBarks, blocksIn, lineTable, gameStory, entryKnot, scriptKnot, scriptHash } from './dialogue.mjs';

export type Flag = {
  name: string; value: string; note: string; scene: string; line: number;
  sets: { scene: string; node: string; where: string; op: string; value: string; line: number }[];
  reads: { scene: string; node: string; where: string; cond: string; line: number }[];
};

const kindOf = (a: Article, langs: string[], barks: number) =>
  String(a.data.fields.kind || (langs.includes('ink') ? 'dialogue tree' : barks ? 'barks' : langs.includes('script') ? 'script' : ''));

// Where a node sits, in words: "questions, choice: What's the job?"
function whereOf(g: any, id: string) {
  const n = g.nodes.find((x: any) => x.id === id); if (!n) return '';
  const k = n.knot ? (n.stitch ? `${n.knot}.${n.stitch}` : n.knot) : 'start';
  return n.kind === 'choice' ? `${k}, choice "${n.title}"` : k;
}

// Where a scene's words stand: Draft until a person passes them, and "changed" if they were edited after that.
function reviewOf(a: Article) {
  const r = a.data.review; const hash = scriptHash(a.body);
  const state = r?.state || 'Draft';
  const changed = state === 'Reviewed' && r?.hash !== hash;
  const label = state === 'Reviewed' ? (changed ? 'Changed since review' : 'Reviewed') : state === 'In rewrite' ? 'In rewrite' : 'Draft, needs a pass';
  return { state, by: r?.by || '', on: r?.on || '', hash, changed, done: state === 'Reviewed' && !changed, label, cls: changed ? 'changed' : state.toLowerCase().replace(/\s+/g, '-') };
}

let cache: any = null;
export async function dialogue() {
  if (cache) return cache;
  const idx = index();
  const all = await articles();
  const missions = all.filter((a) => a.data.type === 'mission');
  // Mission order: fields.order, then title. Scene order inside a mission: the order its article links them.
  missions.sort((a, b) => (Number(a.data.fields.order) || 99) - (Number(b.data.fields.order) || 99) || a.data.title.localeCompare(b.data.title));
  const sceneOrder = new Map<string, number>();
  missions.forEach((m, mi) => linksIn(m.body).forEach((l: string, li: number) => { const s = resolve(idx, l); if (s && !sceneOrder.has(s)) sceneOrder.set(s, mi * 1000 + li); }));

  const scenes = all.filter((a) => a.data.type === 'scene' || blocksIn(a.body).length).map((a) => {
    const blocks = blocksIn(a.body);
    const barks = parseBarks(a.body);
    const mission = resolve(idx, String(a.data.fields.mission || '').replace(/^\[\[|\]\]$/g, '')) || '';
    const inks = blocks.filter((b) => b.lang === 'ink').map((b, n, arr) => ({ src: b.src, graph: parseInk(b.src), entry: entryKnot(a.id, n, arr.length) }));
    const scripts = blocks.filter((b) => b.lang === 'script').map((b, n, arr) => ({ src: b.src, lines: parseScript(b.src), entry: scriptKnot(a.id, n, arr.length, inks.length) }));
    return {
      slug: a.id, title: a.data.title, summary: a.data.summary, canon: a.data.canon, mission,
      missionTitle: missions.find((m) => m.id === mission)?.data.title || '',
      kind: kindOf(a, blocks.map((b) => b.lang), barks.length), status: String(a.data.fields.status || ''),
      cast: String(a.data.fields.cast || ''), file: `src/content/articles/${a.filePath?.split('/articles/')[1] || `scenes/${a.id}.md`}`,
      review: reviewOf(a), voice: a.data.voice || null,
      order: sceneOrder.get(a.id) ?? 99999, inks, scripts, barks, parts: partsOf(a.body),
      compile: [] as { errors: any[] }[],
    };
  }).sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

  // Story flags: every VAR, where it is set and where it is read, across all scenes.
  const flags = new Map<string, Flag>();
  for (const s of scenes) for (const ink of s.inks) for (const v of ink.graph.vars) {
    if (!flags.has(v.name)) flags.set(v.name, { name: v.name, value: v.value, note: v.note, scene: s.slug, line: v.line, sets: [], reads: [] });
  }
  for (const s of scenes) for (const ink of s.inks) {
    const g = ink.graph;
    for (const x of g.sets) flags.get(x.v)?.sets.push({ scene: s.slug, node: x.node, where: x.fn ? `function ${x.fn}` : whereOf(g, x.node), op: x.op, value: x.value, line: x.line });
    for (const r of g.reads) if (!r.visit) flags.get(r.v)?.reads.push({ scene: s.slug, node: r.node, where: whereOf(g, r.node), cond: r.cond, line: r.line });
  }

  // Compile each scene on its own, with any flags it borrows from other scenes declared after it
  // (so line numbers in errors still match the article).
  for (const s of scenes) {
    s.compile = s.inks.map((ink) => {
      const own = new Set(ink.graph.vars.map((v: any) => v.name));
      const borrowed = [...new Set(ink.graph.reads.concat(ink.graph.sets).map((r: any) => r.v))].filter((v) => !own.has(v) && flags.has(v));
      const src = ink.src + (borrowed.length ? '\n' + borrowed.map((v) => `VAR ${v} = ${flags.get(v)!.value}`).join('\n') + '\n' : '');
      const r = compileInk(src);
      return { json: r.json, errors: r.errors.filter((e: any) => e.type !== 'note'), borrowed };
    });
  }

  const game = gameStory(scenes.filter((s) => s.inks.length || s.scripts.length).map((s) => ({ slug: s.slug, title: s.title, blocks: s.inks.map((i) => i.src), scripts: s.scripts.map((x) => x.src) })));
  const gameCompile = compileInk(game.ink);
  cache = { scenes, missions: missions.map((m) => ({ slug: m.id, title: m.data.title })), flags: [...flags.values()], game: { ...game, json: gameCompile.json, errors: gameCompile.errors.filter((e: any) => e.type !== 'note') } };
  return cache;
}

// Every line somebody says in a scene, in written order: conversations, cutscenes and barks.
export function spokenLines(s: any) {
  const say = (block: string, knot: string, rows: any[]) => rows.filter((l) => l.kind === 'say').map((l) => ({
    id: l.vo, block, knot, speaker: l.who.toUpperCase(), direction: l.paren, text: l.text,
    where: block === 'cutscene' ? 'script' : `${l.knot}${l.where ? `, ${l.where}` : ''}`, onlyIf: l.cond || '', shot: l.shot || '', optional: !!l.optional,
  }));
  return [
    ...s.inks.flatMap((i: any) => say('conversation', i.entry, lineTable(i.graph))),
    ...s.scripts.flatMap((x: any) => say('cutscene', x.entry, x.lines)),
    ...s.barks.flatMap((b: any) => b.lines.map((l: any, i: number) => ({ id: l.vo, block: 'bark', speaker: l.speaker.toUpperCase(), text: l.text, group: b.group, trigger: b.trigger, variant: i + 1 }))),
  ];
}

// Per-scene numbers for the hub.
export function stats(s: any) {
  const inkLines = s.inks.flatMap((i: any) => lineTable(i.graph));
  const scriptLines = s.scripts.flatMap((x: any) => x.lines);
  const spoken = [...inkLines, ...scriptLines].filter((l: any) => l.kind === 'say');
  const barkLines = s.barks.reduce((n: number, b: any) => n + b.variants.length, 0);
  const choices = s.inks.reduce((n: number, i: any) => n + i.graph.nodes.filter((x: any) => x.kind === 'choice').length, 0);
  const speakers = [...new Set(spoken.map((l: any) => l.who.toUpperCase()))];
  const noVo = spokenLines(s).filter((l: any) => !l.id).length;
  const errors = s.compile.reduce((n: number, c: any) => n + c.errors.filter((e: any) => e.type === 'error').length, 0);
  const warnings = s.inks.reduce((n: number, i: any) => n + i.graph.issues.filter((x: any) => x.level === 'warn').length, 0);
  return { lines: spoken.length + barkLines, spoken: spoken.length, barkLines, choices, speakers, noVo, errors, warnings };
}

// Checks across the whole story: flags nobody reads, flags nobody sets, duplicate VO ids.
export function storyChecks(d: any) {
  const out: { level: string; msg: string; scene?: string }[] = [];
  for (const f of d.flags) {
    if (!f.reads.length) out.push({ level: 'note', scene: f.scene, msg: `Flag ${f.name} is set but nothing checks it yet, so the choice has no consequence.` });
    if (!f.sets.length) out.push({ level: 'note', scene: f.scene, msg: `Flag ${f.name} is checked but never changed, so it always stays ${f.value}.` });
  }
  const vo = new Map<string, string>(); const codes = new Map<string, string>();
  for (const s of d.scenes) {
    const code = s.voice?.code;
    if (code && codes.has(code)) out.push({ level: 'warn', scene: s.slug, msg: `Voice code ${code} is also used by ${codes.get(code)}. Each scene needs its own.` }); else if (code) codes.set(code, s.slug);
    for (const l of spokenLines(s)) {
      if (l.id && vo.has(l.id)) out.push({ level: 'warn', scene: s.slug, msg: `Voice ID ${l.id} is on two lines (also in ${vo.get(l.id)}), so one would play the other's recording.` }); else if (l.id) vo.set(l.id, s.slug);
      if (/\{[^}]*[|:]/.test(l.text)) out.push({ level: 'warn', scene: s.slug, msg: `${l.id || 'A line'} changes its words with a condition, so one recording can't fit both. Give each version its own line.` });
    }
  }
  for (const p of d.game.problems) out.push({ level: 'warn', msg: p });
  for (const e of d.game.errors) out.push({ level: 'warn', msg: `Game story: ${e.msg}` });
  return out;
}
