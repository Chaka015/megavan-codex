// Every conversation in the Codex as one Ink story, for Unreal (Inkpot) or Inky.
// Each scene starts at its own knot: scene_<slug with underscores>.
import { dialogue } from '../../lib/dialogue-data';
export async function GET() {
  const d = await dialogue();
  return new Response(d.game.ink, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
