// Every spoken line in play order: the VO recording script and subtitle source. Barks have their own file.
import { dialogue, spokenLines } from '../../lib/dialogue-data';
const q = (s: unknown) => `"${String(s ?? '').replace(/"/g, '""')}"`;
export async function GET() {
  const d = await dialogue();
  const rows = [['Name', 'Scene', 'Speaker', 'Direction', 'Line', 'Where', 'Only if', 'Shot', 'Optional'].join(',')];
  let n = 0;
  for (const s of d.scenes) for (const l of spokenLines(s)) if (l.block !== 'bark') rows.push([l.id || `NOVO_${String(++n).padStart(4, '0')}`, s.slug, l.speaker, l.direction, l.text, l.where, l.onlyIf, l.shot, l.optional ? 'yes' : ''].map(q).join(','));
  return new Response(rows.join('\n') + '\n', { headers: { 'content-type': 'text/csv; charset=utf-8' } });
}
