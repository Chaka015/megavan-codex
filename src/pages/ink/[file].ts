// Every Ink block in the Codex as a .ink file, for Unreal (Inkpot) or the Inky editor.
import { articles } from '../../lib/data';
import { inkBlocks } from '../../lib/ink.mjs';
export async function getStaticPaths() {
  const out: { params: { file: string }; props: { src: string } }[] = [];
  for (const a of await articles()) {
    const b = inkBlocks(a.body);
    b.forEach((src, i) => out.push({ params: { file: `${a.id}${b.length > 1 ? `-${i + 1}` : ''}.ink` }, props: { src } }));
  }
  return out;
}
export function GET({ props }: { props: { src: string } }) {
  return new Response(props.src, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
