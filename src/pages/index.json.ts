// Machine-readable catalog of the whole Codex: one small entry per article, no bodies.
// Lets Claude (or any tool) find the one page it needs without loading everything.
import { articles } from '../lib/data';
import { sectionOf, FOLDERS } from '../lib/types.mjs';
export async function GET() {
  const out = (await articles()).map((a) => ({
    slug: a.id,
    title: a.data.title,
    type: a.data.type,
    section: sectionOf(a.data.type),
    canon: a.data.canon,
    summary: a.data.summary,
    aliases: a.data.aliases,
    tags: a.data.tags,
    status: a.data.fields.status ?? undefined,
    decisions: a.data.decisions.length || undefined,
    pictures: a.data.gallery.length || undefined,
    url: `/wiki/${a.id}/`,
    file: `src/content/articles/${FOLDERS[a.data.type]}/${a.id}.md`,
  }));
  return new Response(JSON.stringify({ generated: new Date().toISOString(), count: out.length, articles: out }), { headers: { 'Content-Type': 'application/json' } });
}
