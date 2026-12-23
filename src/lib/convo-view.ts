// One conversation on the page: branch map, playtest, line table and the live editor.
// The editor re-reads the Ink as you type (map, errors and playtest update), keeps a draft in
// this browser, and saves by committing the scene article to the Codex repo.
import { Compiler, CompilerOptions } from 'inkjs/full';
import { parseInk, lineTable, replaceBlock, blocksIn } from './dialogue.mjs';
import { drawMap, type MapApi } from './convo-map';
import { mountPlayer } from './convo-player';
import { withToken, readDoc, stampScene, writeDoc, toast } from './gh';

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

export type ConvoData = {
  slug: string; title: string; file: string; n: number; src: string;
  who: Record<string, string>;
  flags: Record<string, string>;   // every story flag in the game: name -> starting value
  flagHome: Record<string, string>; // flag -> scene slug that declares it
  canSave: boolean;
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

export function mountConversation(root: HTMLElement, d: ConvoData) {
  root.innerHTML = `
  <div class="cv-tabs" role="tablist">
    <button type="button" data-t="map" class="on">Branch map</button><button type="button" data-t="play">Play it</button>
    <button type="button" data-t="lines">Lines</button><button type="button" data-t="flags">Flags</button><button type="button" data-t="checks">Checks <span class="cv-n"></span></button>
    <button type="button" data-t="edit" data-wo>Edit</button>
  </div>
  <div class="cv-body">
    <div class="cv-edit" hidden>
      <div class="cv-ebar"><b>Editing the Ink</b> <span class="dim small cv-state"></span>
        <span class="sp"></span><button type="button" class="cv-revert">Undo my changes</button><button type="button" class="cv-save">Save to the Codex</button></div>
      <textarea class="cv-src" spellcheck="false"></textarea>
      <details class="cv-help"><summary>How to write branches</summary><div>
        <p><code>* [What's the job?]</code> a choice (picked once). <code>+ [Leave]</code> a choice that stays on offer. <code>** </code> a choice inside a choice.</p>
        <p><code>- </code> on its own line: the branches above rejoin here and the conversation carries on.</p>
        <p><code>== questions ==</code> a named part (a knot). <code>-> questions</code> jumps there; jumping back to a hub of choices is how a BioWare-style conversation loops.</p>
        <p><code>VAR trusts_declan = false // why it matters</code> a story flag. <code>~ trusts_declan = true</code> sets it. <code>* {trusts_declan} [Ask about Wren]</code> only offers the choice when it's true. <code>{trusts_declan: line if true|line if false}</code> changes a line. Flags declared in one scene can be checked in any later scene: that's a consequence.</p>
        <p><code>GABE: line # vo: GAB_OTR_001</code> a spoken line with its voice ID. Leave the ID off a new line: saving adds it. When you reword a line, keep its ID, so its recording stays attached. A line with no NAME: is action or direction.</p>
      </div></details>
    </div>
    <div class="cv-pane" data-p="map"><div class="cv-map"></div></div>
    <div class="cv-pane" data-p="play" hidden><div class="cv-play"></div></div>
    <div class="cv-pane" data-p="lines" hidden><div class="cv-lines"></div></div>
    <div class="cv-pane" data-p="flags" hidden><div class="cv-flags"></div></div>
    <div class="cv-pane" data-p="checks" hidden><div class="cv-checks"></div></div>
  </div>`;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const ta = $<HTMLTextAreaElement>('.cv-src');
  const key = `mv-dlg:${d.slug || 'example'}:${d.n}`;
  let src = d.src;
  const draft = localStorage.getItem(key);
  if (draft && draft !== d.src) { src = draft; setTimeout(() => toast('Your unsaved draft of this conversation was restored. Undo my changes drops it.'), 300); }
  ta.value = src;
  let cur = compileLive(src, d.flags);
  let map: MapApi | null = null;
  let tab = 'map';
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
  const renderLines = () => {
    const rows = lineTable(cur.graph);
    $('.cv-lines').innerHTML = rows.length ? `<table class="lt"><thead><tr><th>Ink line</th><th>Voice ID</th><th>Speaker</th><th>Line</th><th>Where</th><th>Only if</th></tr></thead><tbody>${rows.map((r: any) => `<tr class="${r.kind}"><td class="dim"><a href="#" data-line="${r.line}">${r.line}</a></td><td><code>${esc(r.vo)}</code></td><td><b>${r.kind === 'say' ? esc(r.who.toUpperCase()) : ''}</b>${r.paren ? ` <i>(${esc(r.paren)})</i>` : ''}</td><td>${r.kind === 'act' ? `<i class="dim">${esc(r.text)}</i>` : esc(r.text)}</td><td class="dim small">${esc(r.knot)}${r.where ? `, ${esc(r.where)}` : ''}</td><td class="small">${esc(r.cond || '')}</td></tr>`).join('')}</tbody></table>` : '<p class="dim">No lines yet.</p>';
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
    renderLines(); renderFlags(); renderChecks();
    if (tab === 'map') renderMap(); else if (tab === 'play') renderPlay();
  };
  root.querySelector('.cv-tabs')!.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button'); if (!b) return;
    if (b.dataset.t === 'edit') { const ed = $('.cv-edit'); ed.hidden = !ed.hidden; root.classList.toggle('editing', !ed.hidden); b.classList.toggle('on', !ed.hidden); mapDirty = true; show(tab === 'edit' ? 'map' : tab); return; }
    show(b.dataset.t!);
  });
  root.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLElement>('[data-line],[data-node]'); if (!a || a.tagName === 'DIV') return;
    e.preventDefault();
    if (a.dataset.node) { show('map'); map?.clear('sel'); map?.mark([a.dataset.node], 'sel'); map?.nodeEl(a.dataset.node)?.scrollIntoView({ block: 'center', inline: 'center' }); const n = cur.graph.nodes.find((x: any) => x.id === a.dataset.node); if (editing() && n) selectLine(n.line); return; }
    const line = Number(a.dataset.line);
    if (!editing()) { $('.cv-edit').hidden = false; root.classList.add('editing'); }
    selectLine(line);
  });

  // Live editing.
  let timer = 0;
  const state = () => { $('.cv-state').textContent = ta.value === d.src ? 'No changes.' : 'Unsaved changes (kept in this browser until you save).'; };
  ta.addEventListener('input', () => {
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (ta.value === d.src) localStorage.removeItem(key); else localStorage.setItem(key, ta.value);
      cur = compileLive(ta.value, d.flags); refresh(); state();
    }, 350);
  });
  ta.addEventListener('keydown', (e) => { if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('  ', s, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); } });
  $('.cv-revert').addEventListener('click', () => { if (ta.value !== d.src && !confirm('Drop your changes to this conversation?')) return; ta.value = d.src; localStorage.removeItem(key); cur = compileLive(d.src, d.flags); refresh(); state(); });
  $('.cv-save').addEventListener('click', async () => {
    if (!d.canSave) { toast('This page is a preview. Saving works on the live Codex once this scene is published there.'); return; }
    if (cur.errors.some((e) => e.type === 'error') && !confirm('The Ink has errors, so it won\'t play until they are fixed. Save anyway?')) return;
    const note = prompt('What did you change? (one line for the change log)', 'dialogue edit'); if (note === null) return;
    const btn = $<HTMLButtonElement>('.cv-save'); btn.disabled = true; btn.textContent = 'Saving…';
    try {
      await withToken('save this conversation', async (tok) => {
        const doc = await readDoc(d.file, tok);
        const onMain = blocksIn(doc.body).filter((b: any) => b.lang === 'ink')[d.n]?.src;
        if (onMain !== undefined && onMain !== d.src && onMain !== ta.value && !confirm('Someone changed this conversation on the Codex since this page was built. Save over their version?')) return;
        const typed = ta.value;
        const s = await stampScene(d.file, doc.data, replaceBlock(doc.body, 'ink', d.n, typed), doc);
        await writeDoc(d.file, s.data, s.body, `Codex edit: ${d.slug}: ${note || 'dialogue edit'}`, tok, doc.sha);
        // Show the voice IDs the save added, unless more was typed while it ran.
        d.src = blocksIn(s.body).filter((b: any) => b.lang === 'ink')[d.n].src;
        if (ta.value === typed) { ta.value = d.src; localStorage.removeItem(key); cur = compileLive(d.src, d.flags); refresh(); }
        state();
        toast('Saved. The Codex and the game story update in about a minute.');
      });
    } catch (e: any) { toast(`Couldn't save: ${e.message}`); }
    btn.disabled = false; btn.textContent = 'Save to the Codex';
  });
  if (!d.file) { $('.cv-save').hidden = true; $('.cv-revert').textContent = 'Reset the example'; }
  state();
  refresh(); show('map');
  if (!d.file) $<HTMLButtonElement>('.cv-tabs [data-t=edit]').click();
}
