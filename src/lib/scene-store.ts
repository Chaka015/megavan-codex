// The words of one scene while they are being edited on its page. Every editor on the page (script rows,
// Ink code, barks) reads and writes here, so there is one draft, one undo and one Save for the scene.
// The draft stays in this browser until it is saved; saving commits the scene article.
import { withToken, readDoc, stampScene, writeDoc, toast } from './gh';
import { askName, reviewer, today } from './review-edit';
import { scriptHash } from './dialogue.mjs';
import { partsOf, withParts } from './script-rows.mjs';

type Part = { base: string; src: string };
export type SceneData = { slug: string; file: string; canSave: boolean; parts: Record<string, string> };
const FRESH = 20 * 60e3; // How long the site may still show the version before a save.
const read = (k: string) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };

export class SceneStore {
  parts: Record<string, Part> = {};
  private subs: { key: string; fn: (src: string, by: string) => void }[] = [];
  private undos: { key: string; src: string }[] = [];
  private last = ''; private lastAt = 0;
  private bar: HTMLElement | null = null;
  private saving = false;

  constructor(public d: SceneData) {
    const saved = read(this.key('saved')); const draft = read(this.key('draft')) || {}; let restored = false;
    for (const [k, page] of Object.entries(d.parts)) {
      const s = saved && Date.now() - saved.at < FRESH ? saved.parts[k] : null;
      const base = s && s.from === page ? s.to : page;
      const p = (this.parts[k] = { base, src: base });
      // Drafts from the older editor had no record of the version they started from.
      const old = k.startsWith('ink:') ? `mv-dlg:${d.slug}:${k.slice(4)}` : ''; const oldSrc = old && localStorage.getItem(old);
      const mine = draft[k] || (oldSrc ? { base, src: oldSrc } : null);
      if (mine && mine.src !== base) { p.base = mine.base; p.src = mine.src; restored = true; }
      if (oldSrc) localStorage.removeItem(old);
    }
    if (d.file) this.mountBar();
    if (restored) { this.keep(); setTimeout(() => toast('Your unsaved changes to this scene are back. Discard drops them.'), 300); }
  }
  private key(what: string) { return `mv-scene-${what}:${this.d.slug || 'example'}`; }
  src(k: string) { return this.parts[k].src; }
  on(key: string, fn: (src: string, by: string) => void) { this.subs.push({ key, fn }); }
  changed() { return Object.keys(this.parts).filter((k) => this.parts[k].src !== this.parts[k].base); }

  // `step` names what is being typed in: typing in one place without a pause is one undo.
  set(key: string, src: string, by: string, step = '') {
    const p = this.parts[key]; if (p.src === src) return;
    const now = Date.now(); const same = step && this.last === `${key}|${step}` && now - this.lastAt < 1500;
    if (!same) this.undos.push({ key, src: p.src });
    this.last = step ? `${key}|${step}` : ''; this.lastAt = now;
    p.src = src; this.tell(key, by);
  }
  undo() {
    let u = this.undos.pop(); while (u && this.parts[u.key].src === u.src) u = this.undos.pop();
    if (!u) return; this.last = '';
    this.parts[u.key].src = u.src; this.tell(u.key, 'undo');
  }
  discard() {
    this.undos = []; this.last = '';
    for (const k of this.changed()) {
      // A draft of an older version goes back to what the page shows now.
      const page = this.d.parts[k]; const s = read(this.key('saved'))?.parts?.[k];
      this.parts[k].base = this.parts[k].src = s && s.from === page ? s.to : page; this.tell(k, 'discard');
    }
    this.keep();
  }
  private tell(key: string, by: string) { this.subs.filter((s) => s.key === key).forEach((s) => s.fn(this.parts[key].src, by)); this.keep(); }
  private keep() {
    const c = this.changed();
    if (c.length) localStorage.setItem(this.key('draft'), JSON.stringify(Object.fromEntries(c.map((k) => [k, this.parts[k]])))); else localStorage.removeItem(this.key('draft'));
    if (!this.bar) return;
    this.bar.hidden = !c.length;
    this.bar.querySelector<HTMLButtonElement>('.sb-undo')!.disabled = !this.undos.length;
  }
  private mountBar() {
    const b = (this.bar = document.createElement('div')); b.className = 'savebar'; b.hidden = true; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Unsaved changes'); b.dataset.wo = '';
    b.innerHTML = '<span><b>Unsaved changes.</b> <span class="dim">Kept in this browser until you save.</span></span><button type="button" class="sb-undo">Undo</button><button type="button" class="sb-drop">Discard</button><button type="button" class="sb-pass">Save and mark reviewed</button><button type="button" class="sb-save">Save to the Codex</button>';
    document.body.appendChild(b);
    b.querySelector('.sb-undo')!.addEventListener('click', () => this.undo());
    b.querySelector('.sb-drop')!.addEventListener('click', () => { if (confirm('Discard all your unsaved changes to this scene?')) this.discard(); });
    b.querySelector('.sb-save')!.addEventListener('click', () => this.save());
    b.querySelector('.sb-pass')!.addEventListener('click', () => this.save(true));
  }

  hasErrors: () => boolean = () => false;
  // Told after each save: the fingerprint of the saved words ('' if the page doesn't show all of them) and who passed them.
  onSaved: (hash: string, by: string) => void = () => {};
  // `pass` also marks the scene reviewed, in the same save. Only ever from a person's click.
  async save(pass = false) {
    if (this.saving) return;
    if (!this.d.canSave) { toast('This page is a preview. Saving works on the live Codex.'); return; }
    if (this.hasErrors() && !confirm('The branches have an error (see Checks), so this conversation won\'t play until it\'s fixed. Save anyway?')) return;
    const by = pass ? reviewer() || (await askName(this.bar!)) : ''; if (pass && !by) return;
    const btn = this.bar!.querySelector<HTMLButtonElement>('.sb-save')!; const btn2 = this.bar!.querySelector<HTMLButtonElement>('.sb-pass')!;
    this.saving = true; btn.disabled = btn2.disabled = true; btn.textContent = 'Saving…';
    try {
      await withToken('save this scene', async (tok) => {
        const doc = await readDoc(this.d.file, tok); const main = partsOf(doc.body) as Record<string, string>;
        const keys = this.changed(); const sent = Object.fromEntries(keys.map((k) => [k, this.parts[k].src]));
        if (keys.some((k) => main[k] === undefined)) { toast('This scene was reorganised on the Codex since this page was built. Reload the page; your changes are kept.', 9000); return; }
        if (keys.some((k) => main[k] !== this.parts[k].base && main[k] !== sent[k]) && !confirm('Someone changed these lines on the Codex since this page was built. Save over their version?')) return;
        const s = await stampScene(this.d.file, doc.data, withParts(doc.body, sent), doc);
        // Only the words on this page can be passed. If other lines changed meanwhile, nobody here has read those.
        const all = Object.keys(main).length === Object.keys(this.parts).length && Object.keys(main).every((k) => k in sent || main[k] === this.parts[k]?.base);
        const hash = all ? scriptHash(s.body) : ''; const passed = by && hash ? by : '';
        const data = passed ? { ...s.data, review: { state: 'Reviewed', by: passed, on: today(), hash } } : s.data;
        await writeDoc(this.d.file, data, s.body, `Codex edit: ${this.d.slug}: script edit${passed ? `, Reviewed (${passed})` : ''}`, tok, doc.sha);
        // Take over the voice IDs the save added, unless more was typed while it ran.
        const now = partsOf(s.body) as Record<string, string>; const was = read(this.key('saved'))?.parts || {};
        for (const k of keys) {
          const p = this.parts[k]; p.base = now[k]; was[k] = { from: this.d.parts[k], to: now[k] };
          if (p.src === sent[k] && p.src !== now[k]) { p.src = now[k]; this.tell(k, 'save'); }
        }
        this.undos = []; this.last = '';
        localStorage.setItem(this.key('saved'), JSON.stringify({ at: Date.now(), parts: was }));
        this.onSaved(hash, this.changed().length ? '' : passed);
        if (by && !passed) toast('Saved, but not marked reviewed: other lines in this scene changed on the Codex since this page loaded. Reload in a minute, read them, then mark it.', 12000);
        else toast(`Saved${passed ? ' and marked reviewed' : ''}. The rest of the Codex and the game story update in about a minute.`);
      });
    } catch (e: any) { toast(`Couldn't save: ${e.message}`, 9000); }
    this.saving = false; btn.disabled = btn2.disabled = false; btn.textContent = 'Save to the Codex'; this.keep();
  }
}
