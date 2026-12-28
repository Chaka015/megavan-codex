// One conversation on the page: the script (editable in place), branch map, playtest and the Ink code.
// Everything re-reads the Ink as you type. The scene store keeps the draft and saves it.
import { Compiler, CompilerOptions } from 'inkjs/full';
import { parseInk, lineTable } from './dialogue.mjs';
import { drawMap, type MapApi } from './convo-map';
import { mountPlayer } from './convo-player';
import { mountScript } from './script-editor';
import type { SceneStore } from './scene-store';

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

export type ConvoData = {
  slug: string; file: string; n: number; speakers: string[];
  who: Record<string, string>;
  flags: Record<string, string>;   // every story flag in the game: name -> starting value
  flagHome: Record<string, string>; // flag -> scene slug that declares it
};

export function compileLive(src: string, flags: Record<string, string>) {
  const graph = parseInk(src);
  const own = new Set(graph.vars.map((v: any) => v.name));
  const borrowed = [...new Set([...graph.reads, ...graph.sets].map((r: any) => r.v))].filter((v) => !own.has(v) && v in flags);
  const full = src + (borrowed.length ? '\n' + borrowed.map((v) => `VAR ${v} = ${flags[v]}`).join('\n') + '\n' : '');
  const errors: { type: string; msg: string }[] = [];
  let json: string | null = null;
  try {
    const story = new Compiler(full, new CompilerOptions(null, [], false, (msg: string, type: number) => errors.push({ type: type === 2 ? 'error' : type === 1 ? 'warning' : 'note', msg }))).Compile();
    if (story && !errors.some((e) => e.type === 'error')) json = story.ToJson();
  } catch (e: any) { if (!errors.length) errors.push({ type: 'error', msg: e.message }); }
  return { graph, json, errors: errors.filter((e) => e.type !== 'note'), borrowed };
}

const lineOf = (msg: string) => Number((msg.match(/line (\d+)/) || [])[1] || 0);

export function mountConversation(root: HTMLElement, d: ConvoData, store: SceneStore) {
  const part = `ink:${d.n}`;
  root.innerHTML = `
  <div class="cv-tabs" role="tablist">
    <button type="button" data-t="lines" class="on">Script</button><button type="button" data-t="map">Branch map</button><button type="button" data-t="play">Play it</button>
    <button type="button" data-t="flags">Flags</button><button type="button" data-t="checks">Checks <span class="cv-n"></span></button>
    <button type="button" data-t="edit" data-wo>Ink code</button>
  </div>
  <div class="cv-body">
    <div class="cv-edit" hidden>
      <div class="cv-ebar"><b>The Ink behind this conversation</b> <span class="dim small">For branches and story flags. Lines are easier to change in Script.</span></div>
      <textarea class="cv-src" spellcheck="false"></textarea>
      <details class="cv-help"><summary>How to write branches</summary><div>
        <p><code>* [What's the job?]</code> a choice (picked once). <code>+ [Leave]</code> a choice that stays on offer. <code>** </code> a choice inside a choice.</p>
        <p><code>- </code> on its own line: the branches above rejoin here and the conversation carries on.</p>
        <p><code>== questions ==</code> a named part (a knot). <code>-> questions</code> jumps there; jumping back to a hub of choices is how a BioWare-style conversation loops.</p>
        <p><code>VAR trusts_declan = false // why it matters</code> a story flag. <code>~ trusts_declan = true</code> sets it. <code>* {trusts_declan} [Ask about Wren]</code> only offers the choice when it's true. <code>{trusts_declan: line if true|line if false}</code> changes a line. Flags declared in one scene can be checked in any later scene: that's a consequence.</p>
        <p><code>GABE: line # vo: GAB_OTR_001</code> a spoken line with its voice ID. Leave the ID off a new line: saving adds it. When you reword a line, keep its ID, so its recording stays attached. A line with no NAME: is action or direction.</p>
      </div></details>
    </div>
    <div class="cv-pane" data-p="map" hidden><div class="cv-map"></div></div>
    <div class="cv-pane" data-p="play" hidden><div class="cv-play"></div></div>
    <div class="cv-pane" data-p="lines"><div class="cv-lines"></div></div>
    <div class="cv-pane" data-p="flags" hidden><div class="cv-flags"></div></div>
    <div class="cv-pane" data-p="checks" hidden><div class="cv-checks"></div></div>
  </div>`;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const ta = $<HTMLTextAreaElement>('.cv-src');
  const src = store.src(part);
  ta.value = src;
  let cur = compileLive(src, d.flags);
  let map: MapApi | null = null;
  let tab = 'lines';
  let mapDirty = true, playDirty = true;

  const selectLine = (line: number) => {
    if (!line) return;
    const lines = ta.value.split('\n'); let pos = 0;
    for (let i = 0; i < line - 1 && i < lines.length; i++) pos += lines[i].length + 1;
    const lh = parseFloat(getComputedStyle(ta).lineHeight) || 18; ta.scrollTop = Math.max(0, (line - 4) * lh);
    ta.blur(); ta.setSelectionRange(pos, pos + (lines[line - 1] || '').length); ta.focus();
  };
  const editing = () => !$('.cv-edit').hidden;

  const renderMap = () => {
    if (!mapDirty) return; mapDirty = false;
    map = drawMap($('.cv-map'), cur.graph, {
      who: d.who,
      onNode: (n) => { map!.clear('sel'); map!.mark([n.id], 'sel'); if (editing()) selectLine(n.line); },
    });
  };
  const renderPlay = () => {
    if (!playDirty) return; playDirty = false;
    const host = $('.cv-play');
    if (!cur.json) { host.innerHTML = `<p class="ink-err">This Ink has errors, so it can't play yet. See Checks.</p>`; return; }
    mountPlayer(host, {
      json: cur.json, graph: cur.graph, who: d.who, borrowed: cur.borrowed,
      onPath: (visited, picked) => {
        if (!map) return; map.clear('hit');
        const ids = cur.graph.nodes.filter((n: any) => n.kind === 'knot' && visited.includes(n.knot) && !n.stitch).map((n: any) => n.id);
        map.mark([...ids, ...picked], 'hit');
      },
    });
  };
  const renderFlags = () => {
    const g = cur.graph;
    const names = [...new Set([...g.vars.map((v: any) => v.name), ...g.sets.map((s: any) => s.v), ...g.reads.filter((r: any) => !r.visit).map((r: any) => r.v)])];
    if (!names.length) { $('.cv-flags').innerHTML = '<p class="dim">This conversation doesn\'t set or check any story flags.</p>'; return; }
    const at = (id: string) => { const n = g.nodes.find((x: any) => x.id === id); return n ? (n.kind === 'choice' ? `choice "${esc(n.title)}"` : esc(n.knot || 'start')) : ''; };
    $('.cv-flags').innerHTML = `<table class="lt"><thead><tr><th>Flag</th><th>Starts as</th><th>Changed</th><th>Checked</th><th></th></tr></thead><tbody>${names.map((nm) => {
      const v = g.vars.find((x: any) => x.name === nm);
      const home = d.flagHome[nm];
      const sets = g.sets.filter((s: any) => s.v === nm), reads = g.reads.filter((r: any) => r.v === nm && !r.visit);
      return `<tr><td><a href="/dialogue/consequences/#flag-${esc(nm)}"><code>${esc(nm)}</code></a>${v?.note ? `<div class="dim small">${esc(v.note)}</div>` : ''}</td><td>${v ? esc(v.value) : home && home !== d.slug ? `from <a href="/dialogue/${home}/">${esc(home)}</a>` : '<span class="ink-err">not declared</span>'}</td>
        <td>${sets.map((s: any) => `<div><a href="#" data-node="${s.node}">${at(s.node)}</a>: ${s.op === '=' ? '=' : esc(s.op)} ${esc(s.value)}</div>`).join('') || '<span class="dim">no</span>'}</td>
        <td>${reads.map((r: any) => `<div><a href="#" data-node="${r.node}">${at(r.node)}</a>: <code>${esc(r.cond.length > 60 ? r.cond.slice(0, 60) + '…' : r.cond)}</code></div>`).join('') || '<span class="dim">not in this scene</span>'}</td>
        <td class="small"><a href="/dialogue/consequences/#flag-${esc(nm)}">all scenes</a></td></tr>`;
    }).join('')}</tbody></table>`;
  };
  const renderChecks = () => {
    const items = [...cur.errors.map((e) => ({ level: e.type === 'error' ? 'error' : 'warn', msg: e.msg, line: lineOf(e.msg) })), ...cur.graph.issues];
    const spoken = lineTable(cur.graph).filter((l: any) => l.kind === 'say');
    const noVo = spoken.filter((l: any) => !l.vo);
    if (noVo.length) items.push({ level: 'note', msg: `${noVo.length} new line${noVo.length > 1 ? 's' : ''} without a voice ID. ${noVo.length > 1 ? 'They get theirs' : 'It gets one'} when you save.`, line: noVo[0].line });
    const unknown = [...new Set(spoken.map((l: any) => l.who).filter((w: string) => !d.who[w]))];
    if (unknown.length) items.push({ level: 'note', msg: `Speakers with no Codex article: ${unknown.join(', ')}.`, line: 0 });
    $('.cv-n').textContent = items.some((i) => i.level === 'error') ? '✕' : items.filter((i) => i.level === 'warn').length ? String(items.filter((i) => i.level === 'warn').length) : '✓';
    $('.cv-n').className = `cv-n ${items.some((i) => i.level === 'error') ? 'bad' : items.some((i) => i.level === 'warn') ? 'warn' : 'ok'}`;
    $('.cv-checks').innerHTML = items.length ? `<ul class="checks">${items.map((i: any) => `<li class="${i.level}">${i.line ? `<a href="#" data-line="${i.line}">line ${i.line}</a> ` : ''}${esc(i.msg)}</li>`).join('')}</ul>` : '<p>All clear: it compiles, every branch ends or rejoins, and every spoken line has a voice ID.</p>';
  };
  const show = (t: string) => {
    tab = t;
    root.querySelectorAll<HTMLElement>('.cv-tabs button').forEach((b) => b.classList.toggle('on', b.dataset.t === t || (t !== 'edit' && b.dataset.t === 'edit' && editing())));
    root.querySelectorAll<HTMLElement>('.cv-pane').forEach((p) => (p.hidden = p.dataset.p !== t));
    if (t === 'map') renderMap(); if (t === 'play') { renderMap(); renderPlay(); }
  };
  const refresh = () => {
    mapDirty = true; playDirty = true;
    renderFlags(); renderChecks();
    if (tab === 'map') renderMap(); else if (tab === 'play') renderPlay();
  };
  root.querySelector('.cv-tabs')!.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button'); if (!b) return;
    if (b.dataset.t === 'edit') { const ed = $('.cv-edit'); ed.hidden = !ed.hidden; root.classList.toggle('editing', !ed.hidden); b.classList.toggle('on', !ed.hidden); mapDirty = true; show(tab); return; }
    show(b.dataset.t!);
  });
  root.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLElement>('[data-line],[data-node]'); if (!a || a.tagName === 'DIV') return;
    e.preventDefault();
    if (a.dataset.node) { show('map'); map?.clear('sel'); map?.mark([a.dataset.node], 'sel'); map?.nodeEl(a.dataset.node)?.scrollIntoView({ block: 'center', inline: 'center' }); const n = cur.graph.nodes.find((x: any) => x.id === a.dataset.node); if (editing() && n) selectLine(n.line); return; }
    const line = Number(a.dataset.line);
    if (!editing()) { show('lines'); if (script.goLine(line)) return; $('.cv-edit').hidden = false; root.classList.add('editing'); show('lines'); }
    selectLine(line);
  });

  // Live editing. The Ink code and the script rows change the same words.
  const script = mountScript($('.cv-lines'), { store, part, lang: 'ink', speakers: d.speakers });
  let timer = 0;
  ta.addEventListener('input', () => store.set(part, ta.value, 'ink', 'code'));
  store.on(part, (now, by) => {
    if (by !== 'ink') ta.value = now;
    clearTimeout(timer); timer = window.setTimeout(() => { cur = compileLive(now, d.flags); refresh(); }, by === 'ink' || by.startsWith('rows') ? 350 : 0);
  });
  ta.addEventListener('keydown', (e) => { if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('  ', s, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); } });
  const others = store.hasErrors; store.hasErrors = () => others() || compileLive(store.src(part), d.flags).errors.some((e) => e.type === 'error');
  refresh(); show('lines');
  if (!d.file) { show('map'); $<HTMLButtonElement>('.cv-tabs [data-t=edit]').click(); }
}
