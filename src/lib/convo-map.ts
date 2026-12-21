// Draws a conversation as a branch map: cards for what plays, choices fanning out,
// branches rejoining, and jumps that loop back to a hub. Used by /dialogue/<scene>/ and its editor.
import dagre from '@dagrejs/dagre';

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const MAX_LINES = 7;

export type MapApi = { mark: (ids: Iterable<string>, cls: string) => void; clear: (cls: string) => void; fit: () => void; nodeEl: (id: string) => HTMLElement | undefined };

function card(n: any, who: Record<string, string>) {
  const chips: string[] = [];
  const conds = [...new Set((n.kind === 'choice' ? n.conds : n.needs.filter((x: any) => !x.inline).map((x: any) => x.cond)) as string[])];
  for (const c of conds) chips.push(`<span class="cm-chip need" title="Only when this is true">if ${esc(c)}</span>`);
  for (const s of n.sets) chips.push(`<span class="cm-chip set" data-flag="${esc(s.v)}" title="Changes a story flag">${esc(s.v)} ${s.op === '=' ? '=' : esc(s.op)} ${esc(s.value)}</span>`);
  const lines = n.lines.filter((l: any) => l.kind !== 'logic');
  const shown = lines.slice(0, MAX_LINES).map((l: any) => {
    if (l.kind === 'say') {
      const slug = who[l.who];
      const name = esc(l.who.toUpperCase());
      return `<div class="cm-l"><b>${slug ? `<a class="wl" href="/wiki/${slug}/" data-slug="${slug}">${name}</a>` : name}</b>${l.paren ? ` <i>(${esc(l.paren)})</i>` : ''} ${esc(l.text)}${l.cond ? ` <span class="cm-chip need sm">if ${esc(l.cond)}</span>` : ''}</div>`;
    }
    return `<div class="cm-l act">${esc(l.text)}</div>`;
  }).join('');
  const more = lines.length > MAX_LINES ? `<div class="cm-more">+ ${lines.length - MAX_LINES} more line${lines.length - MAX_LINES > 1 ? 's' : ''}</div>` : '';
  let head = '';
  if (n.kind === 'knot') head = `<div class="cm-h knot">${n.start ? 'Start' : esc(n.title)}${n.entryPoint && !n.start ? ' <span class="cm-tag" title="Nothing in this scene jumps here: the game starts it">game starts here</span>' : ''}</div>`;
  else if (n.kind === 'choice') head = `<div class="cm-h choice">▸ ${esc(n.title || '(no text: runs by itself)')}${n.sticky ? ' <span class="cm-tag" title="A + choice stays on offer after it is picked">repeatable</span>' : ''}</div>`;
  else if (n.kind === 'gather') head = `<div class="cm-h gather">↩ branches rejoin${n.label ? ` <span class="cm-tag">${esc(n.label)}</span>` : ''}</div>`;
  else if (n.kind === 'end') return `<div class="cm-pill end">End of conversation</div>`;
  else if (n.kind === 'external') return `<div class="cm-pill ext">→ ${esc(n.title)} <small>(not in this scene)</small></div>`;
  const warn = n.loose ? `<div class="cm-warn">Flow stops here with no divert</div>` : '';
  return `${head}${chips.length ? `<div class="cm-chips">${chips.join('')}</div>` : ''}${shown}${more}${warn}`;
}

export function drawMap(host: HTMLElement, g: any, opts: { who?: Record<string, string>; onNode?: (n: any, e: MouseEvent) => void } = {}): MapApi {
  const who = opts.who || {};
  host.innerHTML = `<div class="cm-view"><div class="cm-inner"><svg class="cm-edges"><defs>
    <marker id="cm-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs></svg></div>
    <div class="cm-ctl"><button type="button" data-z="in" title="Zoom in">+</button><button type="button" data-z="out" title="Zoom out">−</button><button type="button" data-z="fit">Fit</button></div>
    <div class="cm-key"><span class="k choice">choice</span><span class="k rejoin">rejoins</span><span class="k back">loops back</span><span class="k divert">jumps</span><span class="cm-chip set">sets a flag</span><span class="cm-chip need">needs a flag</span></div></div>`;
  const view = host.querySelector<HTMLElement>('.cm-view')!;
  const inner = host.querySelector<HTMLElement>('.cm-inner')!;
  const svg = host.querySelector<SVGSVGElement>('.cm-edges')!;
  const els = new Map<string, HTMLElement>();
  for (const n of g.nodes) {
    const d = document.createElement('div');
    d.className = `cm-node k-${n.kind}${n.start ? ' start' : ''}`;
    d.dataset.id = n.id; d.dataset.line = String(n.line || '');
    d.innerHTML = card(n, who);
    d.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) return; opts.onNode?.(n, e); });
    inner.appendChild(d); els.set(n.id, d);
  }
  const G = new dagre.graphlib.Graph({ multigraph: true });
  const backs = g.edges.filter((e: any) => e.back && els.has(e.from) && els.has(e.to));
  const lane = backs.length ? 30 + backs.length * 10 : 0;
  G.setGraph({ rankdir: 'TB', nodesep: 28, ranksep: 46, edgesep: 14, marginx: 20 + lane, marginy: 20 });
  G.setDefaultEdgeLabel(() => ({}));
  for (const n of g.nodes) { const d = els.get(n.id)!; G.setNode(n.id, { width: d.offsetWidth || 260, height: d.offsetHeight || 60 }); }
  // Loop-backs stay out of the layout (so choices keep their written order left to right)
  // and are drawn afterwards down a lane on the left of the map.
  // (dagre lays siblings out in reverse insertion order, so the edges go in last to first.)
  g.edges.map((e: any, i: number) => [e, i] as const).reverse().forEach(([e, i]) => { if (!e.back && els.has(e.from) && els.has(e.to)) G.setEdge(e.from, e.to, { weight: e.kind === 'choice' ? 2 : 1 }, `e${i}`); });
  dagre.layout(G);
  const W = G.graph().width || 400, H = G.graph().height || 300;
  for (const id of G.nodes()) { const p = G.node(id); const d = els.get(id)!; d.style.left = `${p.x - p.width / 2}px`; d.style.top = `${p.y - p.height / 2}px`; }
  svg.setAttribute('width', String(W)); svg.setAttribute('height', String(H));
  const paths: string[] = [];
  let bi = 0;
  g.edges.forEach((e: any, i: number) => {
    if (e.back) {
      const a = G.node(e.from), b = G.node(e.to); if (!a || !b) return;
      const lx = 14 + (bi++) * 10;
      const ax = a.x - a.width / 2, bx = b.x - b.width / 2;
      const d = `M${ax},${a.y} C${lx},${a.y} ${lx},${a.y} ${lx},${(a.y + b.y) / 2} S${lx},${b.y} ${bx},${b.y}`;
      paths.push(`<path class="cm-e back" d="${d}" marker-end="url(#cm-a)"><title>Loops back to ${esc(G.node(e.to) ? (g.nodes.find((n: any) => n.id === e.to)?.title || 'an earlier point') : '')}</title></path>`);
      if (e.label) paths.push(`<text class="cm-el" x="${lx + 4}" y="${(a.y + b.y) / 2}">${esc(e.label)}</text>`);
      return;
    }
    const ed = G.edge({ v: e.from, w: e.to, name: `e${i}` }); if (!ed) return;
    const pts = ed.points as { x: number; y: number }[];
    let d = `M${pts[0].x},${pts[0].y}`;
    for (let k = 1; k < pts.length - 1; k++) { const m = { x: (pts[k].x + pts[k + 1].x) / 2, y: (pts[k].y + pts[k + 1].y) / 2 }; d += ` Q${pts[k].x},${pts[k].y} ${m.x},${m.y}`; }
    d += ` L${pts[pts.length - 1].x},${pts[pts.length - 1].y}`;
    const cls = e.back ? 'back' : e.kind === 'choice' ? 'choice' : e.kind === 'rejoin' ? 'rejoin' : e.kind === 'flow' ? 'flow' : 'divert';
    paths.push(`<path class="cm-e ${cls}" d="${d}" marker-end="url(#cm-a)"><title>${esc(e.back ? 'Loops back' : e.kind === 'choice' ? `Choice: ${e.label}` : e.kind === 'rejoin' ? 'Rejoins the main conversation' : e.label || 'Jumps')}</title></path>`);
    if (e.label && e.kind !== 'choice') { const mid = pts[Math.floor(pts.length / 2)]; paths.push(`<text class="cm-el" x="${mid.x + 6}" y="${mid.y}">${esc(e.label)}</text>`); }
  });
  svg.insertAdjacentHTML('beforeend', paths.join(''));
  inner.style.width = `${W}px`; inner.style.height = `${H}px`;

  // Pan by dragging, zoom with the wheel or the buttons.
  let k = 1, x = 0, y = 0;
  const apply = () => { inner.style.transform = `translate(${x}px,${y}px) scale(${k})`; };
  // Fit the width, but never so small that the words can't be read; then pan to the start.
  const fit = () => { const vw = view.clientWidth; k = Math.max(0.62, Math.min(1, vw / W)); x = W * k <= vw ? (vw - W * k) / 2 : (vw - W * k) / 2; y = 10; apply(); };
  const zoomAt = (f: number, cx: number, cy: number) => { const nk = Math.min(2, Math.max(0.15, k * f)); x = cx - ((cx - x) * nk) / k; y = cy - ((cy - y) * nk) / k; k = nk; apply(); };
  view.addEventListener('wheel', (e) => { e.preventDefault(); const r = view.getBoundingClientRect(); zoomAt(Math.pow(1.02, -Math.sign(e.deltaY) * Math.min(5, Math.abs(e.deltaY) / 20)), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  let drag: { sx: number; sy: number; x: number; y: number } | null = null;
  view.addEventListener('pointerdown', (e) => { if ((e.target as HTMLElement).closest('.cm-node,.cm-ctl,.cm-key')) return; drag = { sx: e.clientX, sy: e.clientY, x, y }; view.setPointerCapture(e.pointerId); view.classList.add('drag'); });
  view.addEventListener('pointermove', (e) => { if (!drag) return; x = drag.x + e.clientX - drag.sx; y = drag.y + e.clientY - drag.sy; apply(); });
  view.addEventListener('pointerup', () => { drag = null; view.classList.remove('drag'); });
  host.querySelector('.cm-ctl')!.addEventListener('click', (e) => {
    const z = (e.target as HTMLElement).dataset.z; const c = { x: view.clientWidth / 2, y: view.clientHeight / 2 };
    if (z === 'in') zoomAt(1.2, c.x, c.y); else if (z === 'out') zoomAt(1 / 1.2, c.x, c.y); else if (z === 'fit') fit();
  });
  fit();
  return {
    mark: (ids, cls) => { for (const id of ids) els.get(id)?.classList.add(cls); },
    clear: (cls) => els.forEach((d) => d.classList.remove(cls)),
    fit,
    nodeEl: (id) => els.get(id),
  };
}
