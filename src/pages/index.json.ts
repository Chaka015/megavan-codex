// Machine-readable catalog of the whole Codex: one small entry per article, no bodies.
// Lets Claude (or any tool) find the one page it needs without loading everything.
import { articles } from '../lib/data';
import { sectionOf, FOLDERS } from '../lib/types.mjs';
import { dialogue, stats } from '../lib/dialogue-data';
export async function GET() {
  // Scenes with conversations, scripts or barks also carry their /dialogue/ numbers.
  const d = await dialogue();
  const convo = new Map<string, any>();
  for (const s of d.scenes) {
    const st = stats(s);
    convo.set(s.slug, {
      dialogue_url: `/dialogue/${s.slug}/`, lines: st.lines, choices: st.choices, review: s.review.label,
      flags_set: [...new Set(d.flags.flatMap((f: any) => f.sets.filter((x: any) => x.scene === s.slug).map(() => f.name)))],
      flags_checked: [...new Set(d.flags.flatMap((f: any) => f.reads.filter((x: any) => x.scene === s.slug).map(() => f.name)))],
    });
  }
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
    ...(convo.get(a.id) || {}),
  }));
  return new Response(JSON.stringify({ generated: new Date().toISOString(), count: out.length, articles: out }), { headers: { 'Content-Type': 'application/json' } });
}
