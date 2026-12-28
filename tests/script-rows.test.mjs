import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { toRows, toSrc, insertRow, insertChoice, removeRow, moveRow, partsOf, withParts, barkVariants, barkText, addBark, removeBark } from '../src/lib/script-rows.mjs';
import { parseInk, parseScript, lineTable, barkCells } from '../src/lib/dialogue.mjs';
import { compileInk } from '../src/lib/ink.mjs';

const dir = new URL('../src/content/articles/scenes/', import.meta.url);
const scenes = readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => ({ f, body: readFileSync(new URL(f, dir), 'utf8') }));
const said = (l) => [l.kind, l.who || '', l.paren || '', l.text];
const set = (r, x) => Object.assign(r, x, { dirty: true });

test('every scene survives a round trip, also when every line is rewritten as itself', () => {
  for (const { f, body } of scenes) {
    const parts = partsOf(body); assert.equal(withParts(body, parts), body, f);
    for (const [k, src] of Object.entries(parts)) {
      const lang = k.split(':')[0];
      if (lang === 'bark') {
        const c = barkCells(body)[Number(k.slice(5))]; const b = barkVariants(src, c.group, c.hasSpeaker);
        assert.equal(barkText(b), src, f); b.list.forEach((v) => (v.dirty = true)); assert.equal(barkText(b), src, f); continue;
      }
      const rows = toRows(src, lang); assert.equal(toSrc(rows, lang).src, src, f);
      rows.forEach((r) => { if (['say', 'act', 'choice', 'slug'].includes(r.kind)) r.dirty = true; });
      const read = lang === 'ink' ? (s) => lineTable(parseInk(s)) : parseScript;
      assert.deepEqual(read(toSrc(rows, lang).src).map(said), read(src).map(said), f);
    }
  }
});

const hub = `-> q

== q ==
GABE (low): Hi. # vo: GAB_T_001
* {not x} [Why?]
  ~ temp a = 1
  DEC: Because. # vo: DEC_T_001
  ** [Really?] -> done
  ** [Oh.]
  -- DEC: Yes. # vo: DEC_T_002
* [Go] -> done
- -> q
== done ==
GABE: Bye. -> END
`.replace('{not x} ', '');
const rows = () => toRows(hub, 'ink');
const at = (rs, t) => rs.findIndex((r) => r.text === t);
const errors = (rs) => compileInk(toSrc(rs, 'ink').src).errors.filter((e) => e.type === 'error');

test('edits touch one line and keep its voice ID', () => {
  const rs = rows(); set(rs[at(rs, 'Because.')], { text: 'It\'s #1 -> or // not', paren: 'tired (very)' });
  assert.equal(toSrc(rs, 'ink').src, hub.replace('DEC: Because.', 'DEC (tired very): It\'s \\#1 → or / not'));
  assert.equal(lineTable(parseInk(toSrc(rs, 'ink').src)).find((l) => l.vo === 'DEC_T_001').text, "It's #1 → or / not");
  assert.deepEqual(errors(rs), []);
});

test('a new line keeps the jump below it, and an empty one is dropped', () => {
  const rs = rows(); const k = insertRow(rs, at(rs, 'Bye.'), { kind: 'say', who: 'GABE' });
  assert.match(toSrc(rs, 'ink').src, /Bye\.\n -> END\n|Bye\.\n-> END\n/);
  rs[k].text = 'Really.'; assert.match(toSrc(rs, 'ink').src, /GABE: Bye\.\nGABE: Really\. -> END\n$/);
  const g = insertRow(rs, at(rs, 'Go'), { kind: 'act' }); rs[g].text = 'Later: he goes.';
  assert.match(toSrc(rs, 'ink').src, /\* \[Go\]\n  \(Later: he goes\.\) -> done\n/);
  assert.deepEqual(errors(rs), []);
});

test('removing a line never loses a jump; removing a choice takes its replies', () => {
  const rs = rows(); removeRow(rs, at(rs, 'Bye.')); assert.match(toSrc(rs, 'ink').src, /== done ==\n-> END\n$/);
  removeRow(rs, at(rs, 'Why?')); const s = toSrc(rs, 'ink').src;
  assert.ok(!/Because|Really|Yes/.test(s)); assert.match(s, /\* \[Go\] -> done\n- -> q/); assert.deepEqual(errors(rs), []);
});

test('a new choice goes after the whole choice before it; lines do not move out of a branch', () => {
  const rs = rows(); insertChoice(rs, at(rs, 'Why?'));
  assert.match(toSrc(rs, 'ink').src, /DEC_T_002\n\* \[New question\]\n  GABE: New question\n\* \[Go\]/); assert.deepEqual(errors(rs), []);
  const i = at(rs, 'Because.'); assert.equal(moveRow(rs, i, -1), i); assert.equal(moveRow(rs, i, 1), i);
});

test('barks: change, add and remove lines, with names in the cell', () => {
  const row = '| Clear | Gabe / Wren | "A." # vo: G_1 / "B." # vo: G_2 (Gabe) · "C." # vo: W_1 (Wren) |';
  const b = () => barkVariants(row, 'x', true); const who = (r) => barkVariants(r, 'x', true).list.map((v) => [v.text, v.speaker, v.vo]);
  let x = b(); removeBark(x, 1); assert.deepEqual(who(barkText(x)), [['A.', 'Gabe', 'G_1'], ['C.', 'Wren', 'W_1']]);
  x = b(); x.list[addBark(x, 1)].text = 'say "hi" | now'; assert.deepEqual(who(barkText(x)), [['A.', 'Gabe', 'G_1'], ['B.', 'Gabe', 'G_2'], ["say 'hi' / now", 'Gabe', ''], ['C.', 'Wren', 'W_1']]);
  x = b(); removeBark(x, 0); removeBark(x, 0); assert.deepEqual(who(barkText(x)), [['C.', 'Wren', 'W_1']]);
  x = b(); removeBark(x, 2); assert.deepEqual(who(barkText(x)), [['A.', 'Gabe', 'G_1'], ['B.', 'Gabe', 'G_2']]);
});
