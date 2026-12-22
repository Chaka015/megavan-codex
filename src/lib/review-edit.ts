// The review buttons on a scene's /dialogue/ page. A person reads the scene and passes it; the result is
// saved in the scene article's `review` front matter, with a fingerprint of the words they passed.
import { withToken, readDoc, writeDoc, toast } from './gh';
import { scriptHash } from './dialogue.mjs';

export type ReviewData = { slug: string; file: string; hash: string; canSave: boolean };
const NAME = 'mv-reviewer';

// Ask who is reviewing, once per browser. Shown inline, next to the buttons.
function askName(root: HTMLElement): Promise<string | null> {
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

const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export function mountReview(root: HTMLElement, d: ReviewData) {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-set]')];
  buttons.forEach((b) => b.addEventListener('click', async () => {
    if (!d.canSave) { toast('This is a preview. Set the review on the live Codex.'); return; }
    const state = b.dataset.set!;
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
        root.querySelector('.rv-msg')!.innerHTML = '<b></b> Saved. The page updates in about a minute.';
        root.querySelector('.rv-msg b')!.textContent = state === 'Draft' ? 'Back to draft.' : `${state}.`;
        root.className = `rv-bar rv-${state.toLowerCase().replace(/\s+/g, '-')}`;
        toast('Review saved.');
      });
    } catch (e: any) { toast(`Couldn't save: ${e.message}`); }
    buttons.forEach((x) => (x.disabled = false));
  }));
}
