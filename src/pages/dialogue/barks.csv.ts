// Every bark line, one row each, for an Unreal Data Table (first column is the row name: the line's voice ID).
import { dialogue, spokenLines } from '../../lib/dialogue-data';
const q = (s: unknown) => `"${String(s ?? '').replace(/"/g, '""')}"`;
export async function GET() {
  const d = await dialogue();
  const rows = [['Name', 'Scene', 'Group', 'Trigger', 'Variant', 'Line', 'Speaker'].join(',')];
  let n = 0;
  for (const s of d.scenes) for (const l of spokenLines(s)) if (l.block === 'bark') rows.push([q(l.id || `NOVO_BARK_${String(++n).padStart(4, '0')}`), q(s.slug), q(l.group), q(l.trigger), l.variant, q(l.text), q(l.speaker)].join(','));
  return new Response(rows.join('\n') + '\n', { headers: { 'content-type': 'text/csv; charset=utf-8' } });
}
