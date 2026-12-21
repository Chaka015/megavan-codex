// Every bark line, one row each, for an Unreal Data Table (first column is the row name).
import { dialogue } from '../../lib/dialogue-data';
const q = (s: unknown) => `"${String(s ?? '').replace(/"/g, '""')}"`;
const id = (s: string) => s.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40);
export async function GET() {
  const d = await dialogue();
  const rows = [['Name', 'Scene', 'Group', 'Trigger', 'Variant', 'Line'].join(',')];
  for (const s of d.scenes) for (const b of s.barks) b.variants.forEach((v: string, i: number) => rows.push([q(`${id(s.slug)}_${id(b.group)}_${id(b.trigger)}_${i + 1}`), q(s.slug), q(b.group), q(b.trigger), i + 1, q(v)].join(',')));
  return new Response(rows.join('\n') + '\n', { headers: { 'content-type': 'text/csv; charset=utf-8' } });
}
