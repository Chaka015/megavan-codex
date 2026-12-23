// The whole script for the game's importer: every scene in play order and every line anyone says in it
// (conversations, cutscenes and barks), keyed by voice ID. Branching stays in /ink/game.ink.
import { dialogue, spokenLines } from '../../lib/dialogue-data';
export async function GET() {
  const d = await dialogue();
  const scenes = d.scenes.map((s: any) => ({
    slug: s.slug, title: s.title, mission: s.mission, kind: s.kind, canon: s.canon, review: s.review.label, voiceCode: s.voice?.code || '',
    knots: [...s.inks, ...s.scripts].map((x: any) => x.entry), lines: spokenLines(s),
  }));
  return new Response(JSON.stringify({ format: 1, scenes }, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
