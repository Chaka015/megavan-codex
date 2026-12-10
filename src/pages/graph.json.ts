import { graph } from '../lib/data';
export async function GET() {
  return new Response(JSON.stringify(await graph()), { headers: { 'content-type': 'application/json' } });
}
