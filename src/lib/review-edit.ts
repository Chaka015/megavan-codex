// The review buttons on a scene's /dialogue/ page. A person reads the scene and passes it; the result is
// saved in the scene article's `review` front matter, with a fingerprint of the words they passed.
import { withToken, readDoc, writeDoc, toast } from './gh';
import { scriptHash } from './dialogue.mjs';

export type ReviewData = { slug: string; file: string; hash: string; canSave: boolean };
const NAME = 'mv-reviewer';

// Ask who is reviewing, once per browser. Shown inline, next to the buttons.
export function askName(root: HTMLElement): Promise<string | null> {
  root.querySelector('.rv-who')?.remove();
  return new Promise((res) => {
    const f = document.createElement('form'); f.className = 'rv-who';
    f.innerHTML = '<label>Your name <input required maxlength="40" /></label> <button>Save</button> <button type="button" class="no">Cancel</button>';
    const i = f.querySelector('input')!; i.value = localStorage.getItem(NAME) || '';
    f.addEventListener('submit', (e) => { e.preventDefault(); const v = i.value.trim(); if (!v) return; localStorage.setItem(NAME, v); f.remove(); res(v); });
    f.querySelector('.no')!.addEventListener('click', () => { f.remove(); res(null); });
    root.appendChild(f); i.focus();
  });
}

export const reviewer = () => localStorage.getItem(NAME) || '';
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

// `unsaved` hands a "Mark reviewed" over to the scene's save when there are edits that aren't saved yet.
export function mountReview(root: HTMLElement, d: ReviewData, unsaved: () => boolean = () => false, saveReviewed: () => void = () => {}) {
  let passed = root.classList.contains('rv-reviewed') || root.classList.contains('rv-changed');
  const show = (state: string, note: string) => {
    root.className = `rv-bar rv-${state === 'Changed since review' ? 'changed' : state.toLowerCase().replace(/\s+/g, '-')}`;
    root.querySelector('.rv-msg')!.innerHTML = '<b></b> <span></span>';
    root.querySelector('.rv-msg b')!.textContent = `${state}.`; root.querySelector('.rv-msg span')!.textContent = note;
    passed = state === 'Reviewed' || state === 'Changed since review';
    buttons.forEach((b) => (b.hidden = b.dataset.set === state));
  };
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-set]')];
  buttons.forEach((b) => b.addEventListener('click', async () => {
    if (!d.canSave) { toast('This is a preview. Set the review on the live Codex.'); return; }
    const state = b.dataset.set!;
    if (state === 'Reviewed' && unsaved()) { saveReviewed(); return; }
    const by = await askName(root); if (!by) return;
    buttons.forEach((x) => (x.disabled = true));
    try {
      await withToken('review scripts', async (tok) => {
        const doc = await readDoc(d.file, tok);
        // Pass only the words on this page. If the scene moved on since the build, they haven't read it.
        if (state === 'Reviewed' && scriptHash(doc.body) !== d.hash) { toast('This scene changed since this page loaded. Reload in a minute, read the new version, then mark it.'); return; }
        const review = state === 'Draft' ? undefined : { state, by, on: today(), ...(state === 'Reviewed' ? { hash: d.hash } : {}) };
        const { review: _old, ...rest } = doc.data;
        await writeDoc(d.file, review ? { ...rest, review } : rest, doc.body, `Codex review: ${d.slug}: ${state} (${by})`, tok, doc.sha);
        show(state, 'Saved. The rest of the Codex updates in about a minute.');
        toast('Review saved.');
      });
    } catch (e: any) { toast(`Couldn't save: ${e.message}`); }
    buttons.forEach((x) => (x.disabled = false));
  }));
  // The scene was saved from this page: the words on it are the saved ones, so they can be passed without a reload.
  return (hash: string, by: string) => {
    if (hash) d.hash = hash;
    if (by) show('Reviewed', `Passed by ${by} just now.`);
    else if (passed) show('Changed since review', 'The words were edited after they were passed.');
  };
}
