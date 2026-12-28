// The script on the page, editable where it stands: click any line, direction or choice and type.
// Rows come from script-rows.mjs; the scene store keeps the draft, the undo and the save.
import { toRows, toSrc, insertRow, insertChoice, removeRow, moveRow, moveTo, choiceEnd, clean, jumpOf, voOf, canTrim, barkVariants, barkText, addBark, removeBark } from './script-rows.mjs';
import type { SceneStore } from './scene-store';

const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const OTHER = '__other__';
const plain = (() => { const d = document.createElement('div'); d.setAttribute('contenteditable', 'plaintext-only'); return d.contentEditable === 'plaintext-only' ? 'plaintext-only' : 'true'; })();
const box = (f: string, text: string, ph: string, label: string) => `<span class="se-${f}" data-f="${f}" contenteditable="${plain}" role="textbox" aria-label="${esc(label)}" data-ph="${esc(ph)}" spellcheck="true">${esc(text)}</span>`;
const btn = (act: string, text: string, label: string) => `<button type="button" tabindex="-1" data-act="${act}" title="${esc(label)}" aria-label="${esc(label)}">${text}</button>`;

function caretTo(el: HTMLElement, pos: number) {
  el.focus(); const n = el.firstChild; const r = document.createRange(); const s = getSelection()!;
  if (n) r.setStart(n, Math.min(pos, n.textContent!.length)); else r.setStart(el, 0);
  r.collapse(true); s.removeAllRanges(); s.addRange(r);
}
const caretAt = (el: HTMLElement) => { const s = getSelection(); if (!s?.rangeCount || !el.contains(s.focusNode)) return 0; const r = document.createRange(); r.selectNodeContents(el); r.setEnd(s.focusNode!, s.focusOffset); return r.toString().length; };
// Words typed or pasted, without the line breaks or styling a browser may add.
function pastePlain(e: ClipboardEvent) {
  const t = (e.clipboardData?.getData('text/plain') || '').replace(/\r\n?/g, '\n').replace(/^\n+|\n+$/g, '');
  e.preventDefault(); return t;
}
const typeIn = (t: string) => document.execCommand('insertText', false, t);
const undoKey = (e: KeyboardEvent) => (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'z';

export type ScriptEditor = { goLine: (line: number) => boolean };

export function mountScript(root: HTMLElement, o: { store: SceneStore; part: string; lang: 'ink' | 'script'; speakers: string[] }): ScriptEditor {
  const { store, part, lang } = o; const me = `rows:${part}`;
  let rows: any[] = toRows(store.src(part), lang); let lines: number[] = toSrc(rows, lang).lines;
  root.classList.add('se');
  root.innerHTML = `<p class="se-tip dim small" data-wo>Click any line or direction to change it. <kbd>Enter</kbd> adds a line below, <kbd>Ctrl</kbd>+<kbd>Enter</kbd> adds a direction, and <kbd>Alt</kbd>+<kbd>↑</kbd><kbd>↓</kbd> moves it.${lang === 'ink' ? ' <label><input type="checkbox" class="se-logic" /> Show story logic</label>' : ''}</p><div class="se-list"></div>`;
  const list = root.querySelector<HTMLElement>('.se-list')!;
  const names = () => [...new Set([...rows.filter((r) => r.kind === 'say').map((r) => r.who), ...o.speakers])].filter(Boolean);

  const html = () => {
    const who = names(); let depth = 0;
    return rows.map((r, i) => {
      if (r.kind === 'blank') return '';
      if (r.kind === 'knot') { depth = 0; return `<div class="se-row se-knot" data-i="${i}"><span class="se-label">${esc(r.name.replace(/_/g, ' '))}</span><span class="se-tools" data-wo>${btn('say', '+ Line', 'Add a line at the start of this part')}${btn('act', '+ Direction', 'Add a direction at the start of this part')}</span></div>`; }
      if (r.kind === 'choice') depth = r.depth; else if (r.gather) depth = r.gather - 1;
      const d = r.kind === 'choice' ? depth - 1 : depth; const open = `data-i="${i}" style="--d:${d}"`;
      const jump = jumpOf(r.post); const to = jump ? `<span class="se-jump">${jump === 'END' || jump === 'DONE' ? 'scene ends' : `goes to “${esc(jump.replace(/_/g, ' '))}”`}</span>` : '';
      if (r.kind === 'code') return `<div class="se-row se-code" ${open}><code>${esc(r.raw.trim())}</code></div>`;
      if (r.kind === 'jump' || r.kind === 'rejoin') return `<div class="se-row se-flow" ${open}>${r.gather ? '<span class="se-jump">branches rejoin</span> ' : ''}${to}</div>`;
      const add = `${btn('say', '+ Line', 'Add a line below')}${btn('act', '+ Direction', 'Add a direction below')}`;
      const move = ['say', 'act'].includes(r.kind) ? `${btn('up', '↑', 'Move up')}${btn('down', '↓', 'Move down')}` : '';
      if (r.kind === 'choice') return `<div class="se-row se-choice" ${open}><span class="se-tag">Player picks</span><span class="se-body">${box('text', r.text, 'What the player can pick', 'Player choice')}${r.conds.length ? ` <span class="se-cond">only if ${esc(r.conds.join(' and '))}</span>` : ''} ${to}</span><span class="se-tools" data-wo>${add}${btn('choice', '+ Choice', 'Add a choice after this one')}${btn('del', '✕', 'Delete this choice and its replies')}</span></div>`;
      const tools = `<span class="se-tools" data-wo>${add}${move}${btn('del', '✕', 'Delete')}</span>`;
      if (r.kind === 'slug') return `<div class="se-row se-slug" ${open}><span class="se-body">${box('text', r.text, 'INT. PLACE - NIGHT', 'Place heading')}</span>${tools}</div>`;
      if (r.kind === 'act') return `<div class="se-row se-act" ${open}><span class="se-body">${box('text', r.text, 'What happens', 'Direction')} ${to}</span>${tools}</div>`;
      const mine = who.includes(r.who) ? who : [r.who, ...who];
      return `<div class="se-row se-say" ${open}><select class="se-who" aria-label="Speaker">${mine.map((n) => `<option${n === r.who ? ' selected' : ''}>${esc(n)}</option>`).join('')}<option value="${OTHER}">Someone else…</option></select><span class="se-body">${box('paren', r.paren, 'how it’s said', 'How it’s said')}${box('text', r.text, 'What they say', `${r.who} says`)}${canTrim(r) ? ' <span class="se-jump">can be trimmed</span>' : ''} ${to}</span><code class="se-vo" title="Voice ID: stays with this line when you reword it">${esc(voOf(r.post) || (r.text ? 'ID on save' : ''))}</code>${tools}</div>`;
    }).join('') || `<p class="dim">Nothing here yet.</p>`;
  };
  const draw = (focus?: { i: number; f: string; pos: number }) => {
    const a = document.activeElement as HTMLElement | null;
    if (!focus && a?.dataset.f && list.contains(a)) focus = { i: Number(a.closest<HTMLElement>('.se-row')!.dataset.i), f: a.dataset.f, pos: caretAt(a) };
    list.innerHTML = html();
    if (focus) { const el = list.querySelector<HTMLElement>(`[data-i="${focus.i}"] [data-f="${focus.f}"]`); if (el) caretTo(el, focus.pos); }
  };
  const push = (step = '') => { const r = toSrc(rows, lang); lines = r.lines; store.set(part, r.src, me, step); };
  const rowOf = (el: Element) => Number(el.closest<HTMLElement>('.se-row')!.dataset.i);

  // Who speaks next: in a two-hander the other person, otherwise whoever spoke last.
  const nextWho = (i: number) => {
    const said = rows.slice(0, i + 1).filter((r) => r.kind === 'say' && r.text).map((r) => r.who).reverse();
    const other = said.find((w) => w !== said[0]) || rows.slice(i + 1).find((r) => r.kind === 'say' && r.who !== said[0])?.who;
    return other || said[0] || names()[0] || 'GABE';
  };
  const add = (i: number, kind: 'say' | 'act', text = '') => {
    const who = kind === 'say' ? nextWho(i) : ''; const k = insertRow(rows, i, { kind, who, text }); push(); draw({ i: k, f: 'text', pos: text.length }); return k;
  };
  const remove = (i: number) => {
    if (rows[i].kind === 'choice' && choiceEnd(rows, i) > i + 1 && !confirm(`Delete the choice “${rows[i].text}” and everything under it?`)) return;
    removeRow(rows, i); push();
    let k = Math.min(i, rows.length) - 1; while (k >= 0 && !['say', 'act', 'choice', 'slug'].includes(rows[k].kind)) k--;
    (document.activeElement as HTMLElement)?.blur?.(); draw(k >= 0 ? { i: k, f: 'text', pos: 1e6 } : undefined);
  };
  const move = (i: number, dir: 1 | -1) => { if (moveTo(rows, i, dir) < 0) return; const k = moveRow(rows, i, dir); push(); draw({ i: k, f: 'text', pos: 1e6 }); };

  list.addEventListener('input', (e) => {
    const el = e.target as HTMLElement; const f = el.dataset.f; if (!f) return;
    const i = rowOf(el); const was = rows[i].text; rows[i][f] = el.textContent || ''; rows[i].dirty = true;
    // A new choice starts with Gabe saying the same words. They follow the choice until that line is changed or saved.
    const echo = rows[i + 1]; if (rows[i].kind === 'choice' && echo?.kind === 'say' && echo.text === was && !voOf(echo.post)) { echo.text = rows[i].text; echo.dirty = true; const e2 = list.querySelector(`[data-i="${i + 1}"] [data-f=text]`); if (e2) e2.textContent = echo.text; }
    if (!el.textContent) el.innerHTML = '';
    push(`${i}:${f}`);
  });
  list.addEventListener('change', (e) => {
    const el = e.target as HTMLSelectElement; if (!el.matches('.se-who')) return; const r = rows[rowOf(el)];
    const v = el.value === OTHER ? clean(prompt('Who says it?') || '', 'who') : el.value;
    if (v) { r.who = names().find((n) => n.toUpperCase() === v.toUpperCase()) || v.toUpperCase(); r.dirty = true; push(); }
    draw();
  });
  list.addEventListener('keydown', (e) => {
    if (undoKey(e)) { e.preventDefault(); store.undo(); return; }
    const el = e.target as HTMLElement; if (!el.dataset.f || e.isComposing) return; const i = rowOf(el);
    if (e.key === 'Enter') { e.preventDefault(); if (el.dataset.f === 'paren') caretTo(el.parentElement!.querySelector('[data-f=text]')!, 1e6); else add(i, e.ctrlKey || e.metaKey ? 'act' : 'say'); return; }
    if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); move(i, e.key === 'ArrowUp' ? -1 : 1); return; }
    if (e.key === 'Backspace' && el.dataset.f === 'text' && !el.textContent && rows[i].kind !== 'choice') { e.preventDefault(); remove(i); return; }
    if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && !e.shiftKey) {
      // Step to the next line once the caret is on the first or last line of this one.
      const s = getSelection(); const c = s?.rangeCount ? s.getRangeAt(0).getClientRects()[0] : null; const b = el.getBoundingClientRect(); const up = e.key === 'ArrowUp';
      if (c && (up ? c.top - b.top > c.height : b.bottom - c.bottom > c.height)) return;
      const all = [...list.querySelectorAll<HTMLElement>('.se-body > [data-f=text]')]; const here = all.indexOf(el.dataset.f === 'text' ? el : el.parentElement!.querySelector('[data-f=text]')!);
      const next = all[here + (up ? -1 : 1)]; if (next) { e.preventDefault(); caretTo(next, up ? 1e6 : 0); }
    }
  });
  list.addEventListener('paste', (e) => {
    const el = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-f]') : null; if (!el) return;
    const t = pastePlain(e); const parts = t.split('\n').map((x) => x.trim()).filter(Boolean); const i = rowOf(el);
    if (parts.length < 2 || el.dataset.f !== 'text' || !['say', 'act'].includes(rows[i].kind)) { typeIn(t.replace(/\s*\n\s*/g, ' ')); return; }
    // Several lines at once become several rows: "GABE: ..." is spoken, anything else is a direction.
    let at = i; const empty = !el.textContent;
    toRows(parts.join('\n'), 'script').forEach((r: any) => { const say = r.kind === 'say' && r.who === r.who.toUpperCase(); const k = insertRow(rows, at, say ? { kind: 'say', who: r.who, paren: r.paren, text: r.text } : { kind: 'act', text: r.raw.replace(/#.*$/, '').replace(/^\((.*)\)\s*$/, '$1').trim() }); at = k; });
    if (empty && !rows[i].text) { removeRow(rows, i); at--; }
    push(); draw({ i: at, f: 'text', pos: 1e6 });
  });
  list.addEventListener('mousedown', (e) => { if ((e.target as HTMLElement).closest('.se-tools button')) e.preventDefault(); });
  list.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-act]'); if (!b) return; const i = rowOf(b); const act = b.dataset.act!;
    if (act === 'say' || act === 'act') add(i, act);
    else if (act === 'choice') { const k = insertChoice(rows, i); push(); draw({ i: k, f: 'text', pos: 1e6 }); const s = getSelection(); s?.selectAllChildren(list.querySelector(`[data-i="${k}"] [data-f=text]`)!); }
    else if (act === 'del') remove(i); else move(i, act === 'up' ? -1 : 1);
  });
  root.querySelector('.se-logic')?.addEventListener('change', (e) => root.classList.toggle('logic', (e.target as HTMLInputElement).checked));
  store.on(part, (src, by) => { if (by === me) return; rows = toRows(src, lang); lines = toSrc(rows, lang).lines; draw(); });
  draw();
  return {
    goLine(line) {
      const i = lines.indexOf(line); const el = list.querySelector<HTMLElement>(`[data-i="${i}"]`); if (!el) return false;
      if (getComputedStyle(el).display === 'none') { const c = root.querySelector<HTMLInputElement>('.se-logic'); if (c) { c.checked = true; root.classList.add('logic'); } }
      el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600);
      const f = el.querySelector<HTMLElement>('[data-f=text]'); if (f) caretTo(f, 1e6); return true;
    },
  };
}

// One row of a barks table: the lines one trigger can play.
export function mountBark(root: HTMLElement, o: { store: SceneStore; part: string; group: string; hasSpeaker: boolean }) {
  const { store, part } = o; const me = `bark:${part}`; let b: any = null;
  const read = () => (b = barkVariants(store.src(part), o.group, o.hasSpeaker));
  const draw = (focus = -1, pos = 1e6) => {
    const a = document.activeElement as HTMLElement | null; if (focus < 0 && a && root.contains(a) && a.dataset.f) { focus = Number(a.closest<HTMLElement>('[data-i]')!.dataset.i); pos = caretAt(a); }
    root.innerHTML = b.list.map((v: any, i: number) => `<div class="se-row se-bark" data-i="${i}">${b.many ? `<b class="se-tag">${esc(v.speaker)}</b>` : ''}<span class="se-body">${box('text', v.text, 'What they say', 'Bark')}</span><code class="se-vo">${esc(v.vo || (v.text ? 'ID on save' : ''))}</code><span class="se-tools" data-wo>${btn('add', '+ Variant', 'Add another line for this trigger')}${b.list.length > 1 ? btn('del', '✕', 'Delete this line') : ''}</span></div>`).join('');
    const el = focus >= 0 ? root.querySelector<HTMLElement>(`[data-i="${Math.min(focus, b.list.length - 1)}"] [data-f]`) : null; if (el) caretTo(el, pos);
  };
  const push = (step = '') => { if (b.list.some((v: any) => v.text.trim())) store.set(part, barkText(b), me, step); };
  const at = (el: Element) => Number(el.closest<HTMLElement>('[data-i]')!.dataset.i);
  const del = (i: number) => { if (b.list.length < 2) return; removeBark(b, i); push(); draw(Math.max(0, i - 1)); };
  root.addEventListener('input', (e) => { const el = e.target as HTMLElement; const v = b.list[at(el)]; v.text = el.textContent || ''; v.dirty = true; if (!v.text) el.innerHTML = ''; push(`${at(el)}`); });
  root.addEventListener('keydown', (e) => {
    if (undoKey(e)) { e.preventDefault(); store.undo(); return; }
    const el = e.target as HTMLElement; if (!el.dataset.f || e.isComposing) return;
    if (e.key === 'Enter') { e.preventDefault(); const k = addBark(b, at(el)); draw(k); }
    else if (e.key === 'Backspace' && !el.textContent) { e.preventDefault(); del(at(el)); }
  });
  root.addEventListener('paste', (e) => { if ((e.target as Element).closest?.('[data-f]')) typeIn(pastePlain(e).replace(/\s*\n\s*/g, ' ')); });
  root.addEventListener('mousedown', (e) => { if ((e.target as HTMLElement).closest('.se-tools button')) e.preventDefault(); });
  root.addEventListener('click', (e) => { const x = (e.target as HTMLElement).closest<HTMLElement>('[data-act]'); if (!x) return; if (x.dataset.act === 'add') draw(addBark(b, at(x))); else del(at(x)); });
  store.on(part, (_src, by) => { if (by === me) return; read(); if (b) draw(); });
  read(); if (b) draw();
}
