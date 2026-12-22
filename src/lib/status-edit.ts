// Change a picture's status straight from the page: click the status pill, pick one,
// and it commits the change to GitHub (the site redeploys in about a minute).
// Uses the same sign-in as the rest of the Codex (an edit code, or a GitHub token): see gh.ts.
import { readDoc, writeDoc, token, askToken, forgetToken, GhError } from './gh';

async function commit(file: string, src: string, status: string, tok: string) {
  const d = await readDoc(file, tok);
  const g = (d.data.gallery || []).find((x: any) => x.src === src);
  if (!g) throw new Error('picture not found in the file');
  if (g.status === status) return;
  g.status = status;
  const name = file.split('/').pop()!.replace(/\.md$/, '');
  await writeDoc(file, d.data, d.body, `Codex: ${name} picture ${src.split('/').pop()} -> ${status}`, tok, d.sha);
}

let menu: HTMLDivElement | null = null;
const closeMenu = () => { menu?.remove(); menu = null; };

export function setStatus() {
  if ((window as any).__mvStatus) return; (window as any).__mvStatus = true;
  document.addEventListener('click', async (e) => {
    const t = e.target as HTMLElement;
    const pick = t.closest('.smenu button') as HTMLButtonElement | null;
    if (pick && menu) {
      const li = (menu as any).li as HTMLLIElement; const status = pick.dataset.s!; closeMenu();
      const btn = li.querySelector('.gstat') as HTMLButtonElement; const old = li.dataset.status!;
      let tok = token() || (await askToken('change pictures')); if (!tok) return;
      btn.textContent = 'Saving…'; btn.disabled = true;
      try {
        await commit(li.dataset.file!, li.dataset.src!, status, tok);
        li.dataset.status = status; li.className = `g-${status.toLowerCase()}`;
        btn.className = `gstat s-${status.toLowerCase()}`; btn.textContent = `${status} ▾`;
        btn.title = 'Saved. The site updates in about a minute.';
        const ok = document.createElement('span'); ok.className = 'gsaved'; ok.textContent = 'Saved'; btn.after(ok); setTimeout(() => ok.remove(), 4000);
      } catch (err: any) {
        btn.textContent = `${old} ▾`;
        if (err instanceof GhError && err.kind === 'token') { forgetToken(); alertBox('That sign-in was refused. Click the status again to sign in.'); }
        else alertBox(`Couldn't save: ${err.message}`);
      } finally { btn.disabled = false; }
      return;
    }
    const btn = t.closest('.gallery .gstat') as HTMLButtonElement | null;
    if (btn) {
      e.preventDefault(); const li = btn.closest('li') as HTMLLIElement;
      if (menu && (menu as any).li === li) return closeMenu();
      closeMenu();
      const sts: string[] = JSON.parse((li.closest('.gallery') as HTMLElement).dataset.statuses!);
      menu = document.createElement('div'); menu.className = 'smenu'; (menu as any).li = li;
      for (const s of sts) { const b = document.createElement('button'); b.type = 'button'; b.dataset.s = s; b.textContent = s; if (s === li.dataset.status) b.className = 'cur'; menu.appendChild(b); }
      btn.after(menu); return;
    }
    if (menu && !t.closest('.smenu')) closeMenu();
  });
}

function alertBox(msg: string) {
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; document.body.appendChild(d); setTimeout(() => d.remove(), 6000);
}
