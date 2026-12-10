// Shared GitHub helpers for editing the Codex from the page. Every save is a commit to main,
// and Cloudflare redeploys in about a minute. The token is the one /admin stores, or one pasted once.
import { parse, stringify } from 'yaml';

export const REPO = 'Chaka015/megavan-codex';
const API = `https://api.github.com/repos/${REPO}/`;

export function token(): string | null {
  try { const u = JSON.parse(localStorage.getItem('sveltia-cms.user') || 'null'); if (u?.token) return u.token; } catch {}
  return localStorage.getItem('mv-gh-token');
}
export const forgetToken = () => localStorage.removeItem('mv-gh-token');

const b64 = (s: string) => { const b = new TextEncoder().encode(s); let out = ''; for (let i = 0; i < b.length; i += 0x8000) out += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(out); };
const unb64 = (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\n/g, '')), (c) => c.charCodeAt(0)));
const headers = (tok: string) => ({ Authorization: `Bearer ${tok}`, Accept: 'application/vnd.github+json' });

export class GhError extends Error { constructor(public kind: 'token' | 'conflict' | 'exists' | 'other', msg: string) { super(msg); } }

export async function api(path: string, tok: string, init: RequestInit = {}) {
  const r = await fetch(API + path, { ...init, headers: { ...headers(tok), ...(init.headers || {}) }, cache: 'no-store' });
  if (r.status === 401 || r.status === 403) throw new GhError('token', 'GitHub refused the token');
  if (r.status === 409) throw new GhError('conflict', 'Someone else saved this file meanwhile. Reload and try again.');
  if (r.status === 422 && init.method === 'PUT') throw new GhError('exists', 'A file with that name already exists.');
  if (!r.ok) throw new GhError('other', `GitHub said ${r.status}`);
  return r.json();
}

export type Doc = { data: Record<string, any>; body: string; sha: string };

export async function readDoc(file: string, tok: string): Promise<Doc> {
  const j = await api(`contents/${file}?ref=main`, tok);
  const text = unb64(j.content);
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new GhError('other', 'This file has no front matter');
  return { data: parse(m[1]) || {}, body: m[2], sha: j.sha };
}

export function render(data: Record<string, any>, body: string) {
  return `---\n${stringify(data, { lineWidth: 0 })}---\n${body.replace(/^\n+/, '')}`;
}

export async function writeDoc(file: string, data: Record<string, any>, body: string, message: string, tok: string, sha?: string) {
  return api(`contents/${file}`, tok, { method: 'PUT', body: JSON.stringify({ message, content: b64(render(data, body)), branch: 'main', ...(sha ? { sha } : {}) }) });
}

export function askToken(what = 'edit the Codex'): Promise<string | null> {
  return new Promise((res) => {
    const d = document.createElement('div'); d.className = 'tokbox';
    d.innerHTML = `<div><b>Sign in to ${what}</b><p>Paste a GitHub token for the megavan-codex repo (fine-grained, Contents: read and write). It is the same token the editor at <a href="/admin/">/admin</a> uses. It stays in this browser only; you paste it once.</p><input type="password" placeholder="github_pat_..." /><div class="tokbtns"><button class="ok">Save</button><button class="no">Cancel</button></div></div>`;
    document.body.appendChild(d);
    const i = d.querySelector('input')!; i.focus();
    const done = (v: string | null) => { d.remove(); if (v) localStorage.setItem('mv-gh-token', v); res(v); };
    d.querySelector('.ok')!.addEventListener('click', () => done(i.value.trim() || null));
    d.querySelector('.no')!.addEventListener('click', () => done(null));
    i.addEventListener('keydown', (e) => { if (e.key === 'Enter') done(i.value.trim() || null); if (e.key === 'Escape') done(null); });
  });
}

export async function withToken<T>(what: string, fn: (tok: string) => Promise<T>): Promise<T | undefined> {
  let tok = token() || (await askToken(what)); if (!tok) return;
  try { return await fn(tok); }
  catch (e) {
    if (e instanceof GhError && e.kind === 'token') { forgetToken(); tok = await askToken(what); if (tok) return fn(tok); return; }
    throw e;
  }
}

export function toast(msg: string, ms = 6000) {
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; document.body.appendChild(d); setTimeout(() => d.remove(), ms);
}
