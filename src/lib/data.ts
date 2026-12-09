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
