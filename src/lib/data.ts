import { getCollection, type CollectionEntry } from 'astro:content';
import { TYPES } from './types.mjs';
import { buildIndex, resolve, linksIn } from './wiki.mjs';

export type Article = CollectionEntry<'articles'>;

let cache: Article[] | null = null;
export async function articles(): Promise<Article[]> {
  if (!cache) cache = (await getCollection('articles')).sort((a, b) => a.data.title.localeCompare(b.data.title));
  return cache;
}

export const index = () => buildIndex();

// All [[links]] an article makes: body, infobox values and related list.
export function outgoing(a: Article): string[] {
  return [
    ...linksIn(a.body),
    ...Object.values(a.data.fields).flatMap((v) => linksIn(String(v))),
    ...a.data.related.flatMap((r) => (r.includes('[[') ? linksIn(r) : [r])),
  ];
}

export async function backlinks(slug: string): Promise<Article[]> {
  const idx = index();
  return (await articles()).filter((a) => a.id !== slug && outgoing(a).some((n) => resolve(idx, n) === slug));
}

export function missingFields(a: Article): string[] {
  return TYPES[a.data.type].fields.filter((f: string) => !(f in a.data.fields) || String(a.data.fields[f]).trim() === '');
}

export async function brokenLinks(a: Article): Promise<string[]> {
  const idx = index();
  return [...new Set(outgoing(a).filter((n) => !resolve(idx, n)))];
}

export type Rel = { kind: string; other: Article; note?: string; inverse: boolean };

// Typed relations touching an article: its own, plus inverses declared elsewhere.
export async function relationsOf(a: Article): Promise<Rel[]> {
  const idx = index();
  const all = await articles();
  const byId = new Map(all.map((x) => [x.id, x]));
  const out: Rel[] = [];
  for (const r of a.data.relations) {
    const o = byId.get(resolve(idx, r.to) || '');
    if (o) out.push({ kind: r.kind, other: o, note: r.note, inverse: false });
  }
  for (const x of all) {
    if (x.id === a.id) continue;
    for (const r of x.data.relations) {
      if (resolve(idx, r.to) === a.id) out.push({ kind: r.kind, other: x, note: r.note, inverse: true });
    }
  }
  return out;
}

export async function graph() {
  const idx = index();
  const all = await articles();
  const nodes = all.map((a) => ({ id: a.id, t: a.data.title, k: a.data.type, c: a.data.canon }));
  const links: { s: string; d: string; k: string }[] = [];
  const seen = new Set<string>();
  for (const a of all) {
    for (const r of a.data.relations) {
      const d = resolve(idx, r.to);
      if (d && d !== a.id) { links.push({ s: a.id, d, k: r.kind }); seen.add([a.id, d].sort().join('|')); }
    }
  }
  for (const a of all) {
    for (const n of outgoing(a)) {
      const d = resolve(idx, n);
      const key = d ? [a.id, d].sort().join('|') : '';
      if (d && d !== a.id && !seen.has(key)) { links.push({ s: a.id, d, k: 'link' }); seen.add(key); }
    }
  }
  return { nodes, links };
}
