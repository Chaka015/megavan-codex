import { articles } from '../lib/data';
import { TYPES } from '../lib/types.mjs';
export async function GET() {
  const out: Record<string, { t: string; k: string; c: string; s: string }> = {};
  for (const a of await articles()) out[a.id] = { t: a.data.title, k: TYPES[a.data.type].label, c: a.data.canon, s: a.data.summary };
  return new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json' } });
}
