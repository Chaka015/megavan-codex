// The voice code of every scene, so the editors can pick a free one when a scene gets its first line.
import { dialogue } from '../../lib/dialogue-data';
export async function GET() {
  const d = await dialogue();
  return new Response(JSON.stringify(Object.fromEntries(d.scenes.filter((s: any) => s.voice?.code).map((s: any) => [s.voice.code, s.slug]))), { headers: { 'content-type': 'application/json' } });
}
