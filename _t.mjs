import fs from 'fs';
import { parseInk, blocksIn, lineTable, parseBarks, gameStory } from './src/lib/dialogue.mjs';
import { compileInk } from './src/lib/ink.mjs';
const dir='src/content/articles/scenes/'; const scenes=[];
for (const f of fs.readdirSync(dir)) { const body=fs.readFileSync(dir+f,'utf8'); const bl=blocksIn(body).filter(b=>b.lang==='ink');
  if (bl.length) scenes.push({slug:f.replace('.md',''), title:f, blocks: bl.map(b=>b.src)});
  for (const b of bl) { const g=parseInk(b.src); console.log('##',f, 'nodes',g.nodes.length,'edges',g.edges.length,'vars',g.vars.map(v=>v.name).join(','),'sets',g.sets.length,'reads',g.reads.filter(r=>!r.visit).map(r=>r.v).join(','), 'visits', g.reads.filter(r=>r.visit).map(r=>r.v).join(','));
    for (const n of g.nodes) console.log('  ',n.id,n.kind,n.title||'',n.lines.length,'L', n.loose?'LOOSE':'', n.sets.map(s=>s.v+s.op+s.value).join(' '), n.needs.map(x=>x.cond).join(';'));
    for (const e of g.edges) console.log('   e',e.from,'->',e.to,e.kind,e.label||'',e.back?'BACK':'');
    console.log('  issues',g.issues); }
  const bk=parseBarks(body); if (bk.length) console.log('barks',f,bk.length,bk.slice(0,2));
}
const gs=gameStory(scenes); console.log(gs.problems, gs.entries); const r=compileInk(gs.ink); console.log('game compile', !!r.json, r.errors.slice(0,5));
