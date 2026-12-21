// The game story, compiled by inkjs (the same JSON format inklecate makes).
import { dialogue } from '../../lib/dialogue-data';
export async function GET() {
  const d = await dialogue();
  return new Response(d.game.json || JSON.stringify({ errors: d.game.errors }), { headers: { 'content-type': 'application/json; charset=utf-8' } });
}
