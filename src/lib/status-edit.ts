// Change a picture's status straight from the page: click the status pill, pick one,
// and it commits the change to GitHub (the site redeploys in about a minute).
// Uses the GitHub token the /admin editor already stored in this browser, or asks once.
import { parse, stringify } from 'yaml';

const REPO = 'Chaka015/megavan-codex';
const API = `https://api.github.com/repos/${REPO}/contents/`;

function token(): string | null {
  try { const u = JSON.parse(localStorage.getItem('sveltia-cms.user') || 'null'); if (u?.token) return u.token; } catch {}
  return localStorage.getItem('mv-gh-token');
}

const b64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
const unb64 = (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\n/g, '')), (c) => c.charCodeAt(0)));

async function commit(file: string, src: string, status: string, tok: string) {
  const h = { Authorization: `Bearer ${tok}`, Accept: 'application/vnd.github+json' };
  const r = await fetch(API + file + '?ref=main', { headers: h, cache: 'no-store' });
  if (!r.ok) throw new Error(r.status === 401 ? 'token' : `read ${r.status}`);
  const j = await r.json();
  const text = unb64(j.content);
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error('no front matter');
  const data = parse(m[1]);
  const g = (data.gallery || []).find((x: any) => x.src === src);
  if (!g) throw new Error('picture not found in the file');
  if (g.status === status) return;
  g.status = status;
  const out = `---\n${stringify(data, { lineWidth: 0 })}---\n${m[2]}`;
  const name = file.split('/').pop()!.replace(/\.md$/, '');
  const w = await fetch(API + file, { method: 'PUT', headers: h, body: JSON.stringify({ message: `Codex: ${name} picture ${src.split('/').pop()} -> ${status}`, content: b64(out), sha: j.sha, branch: 'main' }) });
  if (!w.ok) throw new Error(w.status === 409 ? 'conflict, try again' : w.status === 401 || w.status === 403 ? 'token' : `save ${w.status}`);
}

function askToken(): Promise<string | null> {
  return new Promise((res) => {
    const d = document.createElement('div'); d.className = 'tokbox';
    d.innerHTML = `<div><b>Sign in to change pictures</b><p>Paste a GitHub token for the megavan-codex repo (Contents: read and write). It is the same token the editor at <a href="/admin/">/admin</a> uses; signing in there also works. It stays in this browser only.</p><input type="password" placeholder="github_pat_..." /><div class="tokbtns"><button class="ok">Save</button><button class="no">Cancel</button></div></div>`;
    document.body.appendChild(d);
    const i = d.querySelector('input')!; i.focus();
    const done = (v: string | null) => { d.remove(); if (v) localStorage.setItem('mv-gh-token', v); res(v); };
    d.querySelector('.ok')!.addEventListener('click', () => done(i.value.trim() || null));
    d.querySelector('.no')!.addEventListener('click', () => done(null));
    i.addEventListener('keydown', (e) => { if (e.key === 'Enter') done(i.value.trim() || null); if (e.key === 'Escape') done(null); });
  });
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
      let tok = token() || (await askToken()); if (!tok) return;
      btn.textContent = 'Saving…'; btn.disabled = true;
      try {
        await commit(li.dataset.file!, li.dataset.src!, status, tok);
        li.dataset.status = status; li.className = `g-${status.toLowerCase()}`;
        btn.className = `gstat s-${status.toLowerCase()}`; btn.textContent = `${status} ▾`;
        btn.title = 'Saved. The site updates in about a minute.';
        const ok = document.createElement('span'); ok.className = 'gsaved'; ok.textContent = 'Saved'; btn.after(ok); setTimeout(() => ok.remove(), 4000);
      } catch (err: any) {
        btn.textContent = `${old} ▾`;
        if (err.message === 'token') { localStorage.removeItem('mv-gh-token'); alertBox('That token was refused. Click the status again to paste a new one.'); }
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
