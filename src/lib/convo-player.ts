// Plays a compiled Ink story for review: set story flags first ("as if the player earlier chose..."),
// start from any knot, step back a choice, and report the path taken so the map can light it up.
import { Story } from 'inkjs';

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const LINE = /^([A-Z][A-Za-z .'’-]{0,30}?)(?:\s*\(([^)]*)\))?:\s+(.*)$/;

export type PlayerOpts = {
  json: string;
  graph: any;
  who?: Record<string, string>;
  borrowed?: string[];           // flags that come from other scenes
  onPath?: (visitedKnots: string[], pickedChoiceIds: string[]) => void;
};

export function mountPlayer(host: HTMLElement, o: PlayerOpts) {
  const who = o.who || {};
  const knots = (o.graph.knots || []).filter((k: any) => !k.fn).map((k: any) => k.name);
  host.innerHTML = `<div class="pl">
    <div class="pl-bar"><label>Start at <select class="pl-from"><option value="">the top</option>${knots.map((k: string) => `<option>${esc(k)}</option>`).join('')}</select></label>
      <button type="button" class="pl-restart">Restart</button><button type="button" class="pl-back" disabled>Back one choice</button></div>
    <div class="pl-cols"><div class="pl-main"><div class="pl-out"></div><div class="pl-choices"></div></div>
    <aside class="pl-flags"><b>Story flags</b><p class="dim small">Change a flag, then Restart, to play it as if the player made a different choice earlier.</p><div class="pl-vars"></div></aside></div></div>`;
  const out = host.querySelector<HTMLElement>('.pl-out')!, ch = host.querySelector<HTMLElement>('.pl-choices')!, varsBox = host.querySelector<HTMLElement>('.pl-vars')!;
  const from = host.querySelector<HTMLSelectElement>('.pl-from')!, back = host.querySelector<HTMLButtonElement>('.pl-back')!;
  const overrides: Record<string, any> = {};
  let story: InstanceType<typeof Story>;
  let history: { state: string; html: string; picked: string[] }[] = [];
  let picked: string[] = [];

  const line = (text: string, tags: string[]) => {
    const m = text.match(LINE); const p = document.createElement('div');
    const tagHtml = tags.length ? ` <span class="ink-tags">${tags.map((t) => `<span>${esc(t.trim())}</span>`).join('')}</span>` : '';
    if (m) {
      const slug = who[m[1].trim()]; const name = esc(m[1].trim().toUpperCase());
      p.className = 'ink-line';
      p.innerHTML = `<span class="ink-who">${slug ? `<a class="wl" href="/wiki/${slug}/" data-slug="${slug}">${name}</a>` : name}${m[2] ? ` <span class="sc-paren">(${esc(m[2])})</span>` : ''}</span><span class="ink-say">${esc(m[3])}${tagHtml}</span>`;
    } else { p.className = 'ink-act'; p.innerHTML = esc(text) + tagHtml; }
    out.appendChild(p);
  };
  const names = () => [...((story.variablesState as any)._globalVariables.keys() as Iterable<string>)];
  const showVars = () => {
    varsBox.innerHTML = names().map((n) => {
      const v = story.variablesState[n]; const b = o.borrowed?.includes(n);
      const input = typeof v === 'boolean' ? `<input type="checkbox" data-v="${esc(n)}"${(n in overrides ? overrides[n] : v) ? ' checked' : ''}>`
        : `<input type="${typeof v === 'number' ? 'number' : 'text'}" data-v="${esc(n)}" value="${esc(n in overrides ? overrides[n] : v)}">`;
      return `<label class="pl-var${n in overrides ? ' changed' : ''}">${input} <code>${esc(n)}</code> <span class="dim">now ${esc(v)}</span>${b ? ' <span class="cm-tag" title="Declared in another scene">earlier scene</span>' : ''}</label>`;
    }).join('') || '<p class="dim small">This conversation has no flags.</p>';
  };
  varsBox.addEventListener('change', (e) => {
    const i = e.target as HTMLInputElement; const n = i.dataset.v!; if (!n) return;
    const cur = story.variablesState[n];
    overrides[n] = i.type === 'checkbox' ? i.checked : typeof cur === 'number' ? Number(i.value) : i.value;
    i.closest('.pl-var')?.classList.add('changed');
  });
  const report = () => {
    const visited = knots.filter((k: string) => { try { return story.state.VisitCountAtPathString(k) > 0; } catch { return false; } });
    o.onPath?.(visited, picked);
  };
  const step = () => {
    while (story.canContinue) { const t = story.Continue()!.trim(); if (t) line(t, story.currentTags || []); }
    ch.innerHTML = '';
    if (!story.currentChoices.length) { const e = document.createElement('p'); e.className = 'ink-end dim'; e.textContent = 'End of conversation.'; ch.appendChild(e); }
    const here = (story.state.currentPathString || '').split('.')[0];
    story.currentChoices.forEach((c) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = c.text;
      b.addEventListener('click', () => {
        history.push({ state: story.state.toJson(), html: out.innerHTML, picked: [...picked] });
        back.disabled = false;
        const node = o.graph.nodes.find((n: any) => n.kind === 'choice' && n.title === c.text.trim() && (!here || n.knot === here)) || o.graph.nodes.find((n: any) => n.kind === 'choice' && n.title === c.text.trim());
        if (node) picked.push(node.id);
        const y = document.createElement('div'); y.className = 'ink-picked'; y.textContent = '▸ ' + c.text; out.appendChild(y);
        story.ChooseChoiceIndex(c.index); step();
      });
      ch.appendChild(b);
    });
    showVars(); report();
  };
  const start = () => {
    story = new Story(o.json); out.innerHTML = ''; history = []; picked = []; back.disabled = true;
    for (const [n, v] of Object.entries(overrides)) { try { story.variablesState[n] = v; } catch {} }
    if (from.value) story.ChoosePathString(from.value);
    step();
  };
  back.addEventListener('click', () => {
    const h = history.pop(); if (!h) return;
    story.state.LoadJson(h.state); out.innerHTML = h.html; picked = h.picked; back.disabled = !history.length;
    step();
  });
  host.querySelector('.pl-restart')!.addEventListener('click', start);
  from.addEventListener('change', start);
  try { start(); } catch (e: any) { out.textContent = `Couldn't play: ${e.message}`; }
  return { restart: start, startAt: (k: string) => { from.value = k; start(); } };
}
