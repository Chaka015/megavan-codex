// Every spoken line in play order: the VO recording script and subtitle source.
import { dialogue } from '../../lib/dialogue-data';
import { lineTable } from '../../lib/dialogue.mjs';
const q = (s: unknown) => `"${String(s ?? '').replace(/"/g, '""')}"`;
export async function GET() {
  const d = await dialogue();
  const rows = [['Name', 'Scene', 'Speaker', 'Direction', 'Line', 'Where', 'Only if', 'Shot'].join(',')];
  let n = 0;
  for (const s of d.scenes) {
    const lines = [...s.inks.flatMap((i: any) => lineTable(i.graph)), ...s.scripts.flatMap((x: any) => x.lines.map((l: any) => ({ ...l, knot: 'script' })))];
    for (const l of lines) if (l.kind === 'say') rows.push([q(l.vo || `NOVO_${String(++n).padStart(4, '0')}`), q(s.slug), q(l.who.toUpperCase()), q(l.paren), q(l.text), q(`${l.knot}${l.where ? `, ${l.where}` : ''}`), q(l.cond || ''), q(l.shot || '')].join(','));
  }
  return new Response(rows.join('\n') + '\n', { headers: { 'content-type': 'text/csv; charset=utf-8' } });
}
