// Shared GitHub helpers for editing the Codex from the page. Every save is a commit to main,
// and Cloudflare redeploys in about a minute.
// Two ways to sign in: an edit code (most people; saves go through /api/gh/, which holds the
// one shared GitHub key: see functions/api/gh/[[path]].js), or a personal GitHub token
// (the one /admin stores, or one pasted once). An edit code is passed around as "code:<code>".
import { parse, stringify } from 'yaml';
import { stampVoiceIds, voiceSlots, sceneCode } from './voice-ids.mjs';

export const REPO = 'Chaka015/megavan-codex';
const API = `https://api.github.com/repos/${REPO}/`;

export function token(): string | null {
  const code = localStorage.getItem('mv-edit-code'); if (code) return `code:${code}`;
  try { const u = JSON.parse(localStorage.getItem('sveltia-cms.user') || 'null'); if (u?.token) return u.token; } catch {}
  return localStorage.getItem('mv-gh-token');
}
export const forgetToken = () => { localStorage.removeItem('mv-gh-token'); localStorage.removeItem('mv-edit-code'); };
export const signedIn = () => !!token();

const b64 = (s: string) => { const b = new TextEncoder().encode(s); let out = ''; for (let i = 0; i < b.length; i += 0x8000) out += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(out); };
const unb64 = (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\n/g, '')), (c) => c.charCodeAt(0)));
const headers = (tok: string) => ({ Authorization: `Bearer ${tok}`, Accept: 'application/vnd.github+json' });

export class GhError extends Error { constructor(public kind: 'token' | 'conflict' | 'exists' | 'other', msg: string) { super(msg); } }

export async function api(path: string, tok: string, init: RequestInit = {}) {
  const viaSite = tok.startsWith('code:');
  const r = viaSite
    ? await fetch('/api/gh/' + path, { ...init, headers: { 'X-Codex-Editor': tok.slice(5), ...(init.headers || {}) }, cache: 'no-store' })
    : await fetch(API + path, { ...init, headers: { ...headers(tok), ...(init.headers || {}) }, cache: 'no-store' });
  if (viaSite && r.status === 503) throw new GhError('other', 'Editing is not switched on yet (the site key is missing in Cloudflare).');
  if (r.status === 401 || r.status === 403) throw new GhError('token', viaSite ? 'That edit code was not recognised' : 'GitHub refused the token');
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

// Before a scene is saved: give new spoken lines their voice ID, and keep every other line's own.
// `was` is the version being replaced. Anything that isn't a scene passes through unchanged.
export async function stampScene(file: string, data: Record<string, any>, body: string, was: Doc | null = null) {
  if (data.type !== 'scene') return { data, body };
  const voice = was?.data.voice || data.voice || null; let code = voice?.code || '';
  if (!code) {
    if (!voiceSlots(body).length) return { data, body };
    const r = await fetch('/dialogue/voice-codes.json', { cache: 'no-store' });
    if (!r.ok) throw new GhError('other', 'Could not give the new lines their voice IDs. Try again in a minute.');
    code = sceneCode(file.split('/').pop()!.replace(/\.md$/, ''), Object.keys(await r.json()));
  }
  const s = stampVoiceIds(body, { voice, old: was ? was.body : null, code });
  return { data: s.voice ? { ...data, voice: s.voice } : data, body: s.body };
}

export async function writeDoc(file: string, data: Record<string, any>, body: string, message: string, tok: string, sha?: string) {
  return api(`contents/${file}`, tok, { method: 'PUT', body: JSON.stringify({ message, content: b64(render(data, body)), branch: 'main', ...(sha ? { sha } : {}) }) });
}

export function askToken(what = 'edit the Codex'): Promise<string | null> {
  return new Promise((res) => {
    const d = document.createElement('div'); d.className = 'tokbox';
    d.innerHTML = `<div><b>Sign in to ${what}</b><p>Enter your edit code. Jordan gives each editor their own; your name goes on every change you save. You enter it once in this browser.</p><input type="password" placeholder="Edit code" autocomplete="off" /><p class="dim small">Have a GitHub token for the repo? Paste it here instead and it works too.</p><div class="tokbtns"><button class="ok">Sign in</button><button class="no">Cancel</button></div><p class="err small" hidden></p></div>`;
    document.body.appendChild(d);
    const i = d.querySelector('input')!; i.focus();
    const err = d.querySelector('.err') as HTMLElement;
    const close = (v: string | null) => { d.remove(); res(v); };
    const submit = async () => {
      const v = i.value.trim(); if (!v) return close(null);
      if (/^(github_pat_|ghp_|gho_|ghu_)/.test(v)) { localStorage.removeItem('mv-edit-code'); localStorage.setItem('mv-gh-token', v); return close(v); }
      const r = await fetch('/api/gh/whoami', { headers: { 'X-Codex-Editor': v }, cache: 'no-store' }).catch(() => null);
      if (r && r.ok) { const j = await r.json(); localStorage.setItem('mv-edit-code', v); toast(`Signed in as ${j.name}`, 3000); return close(`code:${v}`); }
      err.hidden = false; err.textContent = r && r.status === 503 ? 'Editing is not switched on yet: the site key is missing in Cloudflare.' : 'That code was not recognised.';
    };
    d.querySelector('.ok')!.addEventListener('click', submit);
    d.querySelector('.no')!.addEventListener('click', () => close(null));
    i.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); if (e.key === 'Escape') close(null); });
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
