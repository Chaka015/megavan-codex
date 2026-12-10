// List of Ink files, so a script in the game project can pull them all.
import { articles } from '../../lib/data';
import { inkBlocks } from '../../lib/ink.mjs';
export async function GET() {
  const files = [];
  for (const a of await articles()) {
    const b = inkBlocks(a.body);
    b.forEach((_, i) => files.push({ file: `/ink/${a.id}${b.length > 1 ? `-${i + 1}` : ''}.ink`, article: a.id, title: a.data.title, canon: a.data.canon, mission: a.data.fields.mission || '' }));
  }
  return new Response(JSON.stringify({ files }, null, 2), { headers: { 'content-type': 'application/json' } });
}
