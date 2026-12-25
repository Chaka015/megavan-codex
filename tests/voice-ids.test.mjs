import test from 'node:test';
import assert from 'node:assert/strict';
import { stampVoiceIds, voiceSlots, sceneCode } from '../src/lib/voice-ids.mjs';
import { compileInk } from '../src/lib/ink.mjs';
import { gameStory, parseBarks, scriptHash } from '../src/lib/dialogue.mjs';

const script = (...l) => '## Script\n\n```script\n' + l.join('\n') + '\n```\n';
const ink = (...l) => '```ink\n' + l.join('\n') + '\n```\n';
const start = (body) => stampVoiceIds(body, { voice: { code: 'TT', used: {} } });
const edit = (was, body) => stampVoiceIds(body, { voice: was.voice, old: was.body });
const ids = (body) => Object.fromEntries(voiceSlots(body).map((s) => [s.text, s.id]));
const noTags = (s) => s.replace(/ # vo: \w+/g, '');

test('adds IDs without touching a word', () => {
  const body = script('EXT. PIER - NIGHT', 'Rain.', 'LU (dry): Gabriel.', 'GABE: Lu.', '(A beat: long.)', 'GABE and LU (together): No.');
  const r = start(body);
  assert.deepEqual(ids(r.body), { 'Gabriel.': 'LU_TT_001', 'Lu.': 'GAB_TT_001', 'No.': 'CRW_TT_001' });
  assert.equal(noTags(r.body), body);
  assert.equal(edit(r, r.body).body, r.body);
});

test('a rewritten line keeps its ID, with or without its tag', () => {
  const r = start(script('GABE: One.', 'GABE: Two for the road.', 'LU: Three.'));
  const kept = edit(r, r.body.replace('Two for the road.', 'Completely different.'));
  assert.equal(ids(kept.body)['Completely different.'], 'GAB_TT_002');
  const retyped = edit(r, script('GABE: One. # vo: GAB_TT_001', 'GABE: Nothing alike.', 'LU: Three. # vo: LU_TT_001'));
  assert.equal(ids(retyped.body)['Nothing alike.'], 'GAB_TT_002');
  const all = edit(r, script('GABE: One.', 'LU: Three.', 'GABE: Two for the long road.'));
  assert.deepEqual(ids(all.body), { 'One.': 'GAB_TT_001', 'Three.': 'LU_TT_001', 'Two for the long road.': 'GAB_TT_002' });
});

test('a cut line\'s ID is never handed out again', () => {
  const r = start(script('GABE: One.', 'GABE: Two.'));
  const cut = edit(r, script('GABE: One. # vo: GAB_TT_001'));
  const more = edit(cut, cut.body.replace('```\n', '```\n').replace('GAB_TT_001', 'GAB_TT_001\nGABE: Brand new.'));
  assert.equal(ids(more.body)['Brand new.'], 'GAB_TT_003');
  const typed = edit(cut, cut.body.replace('GAB_TT_001', 'GAB_TT_001\nGABE: Hand typed. # vo: GAB_TT_002'));
  assert.equal(ids(typed.body)['Hand typed.'], 'GAB_TT_003');
  const empty = edit(cut, '## Script\n');
  assert.equal(empty.voice.used.GAB, 2);
});

test('a copied line gets its own ID and the original keeps its recording', () => {
  const r = start(script('GABE: One.'));
  const two = edit(r, script('GABE: One, again. # vo: GAB_TT_001', 'GABE: One. # vo: GAB_TT_001'));
  assert.deepEqual(ids(two.body), { 'One, again.': 'GAB_TT_002', 'One.': 'GAB_TT_001' });
});

test('Ink: tags sit before jumps and comments, and still compile', () => {
  const body = ink('-> a', '== a ==', 'GABE: Hi. // note', '* [Go]', '  LU: Bye. -> b', '* GABE: Said aloud.', '  -> b', '== b ==', '{a:', '  LU: Again. # shot: X_1', '- else:', '  LU: First.', '}', '-> END');
  const r = start(body);
  assert.match(r.body, /GABE: Hi\. # vo: GAB_TT_001 \/\/ note/);
  assert.match(r.body, /LU: Bye\. # vo: LU_TT_001 -> b/);
  assert.match(r.body, /# shot: X_1 # vo: LU_TT_002/);
  assert.equal(Object.keys(ids(r.body)).length, 5);
  assert.deepEqual(compileInk(r.body.replace(/```(ink)?\n/g, '')).errors, []);
});

test('barks: every quoted line, with the right speaker', () => {
  const body = '## Guards (all types)\n\n| Trigger | Variants |\n|---|---|\n| Idle | "Hm." / (a sigh) / "Wet." |\n\n## Crew\n\n| Trigger | Speaker | Variants |\n|---|---|---|\n| Move | Wren / Lu | "Moving." / "Going." (Wren) · "If I must." (Lu) |\n| Hit | Gabe | (no line, a breath) / "Done." |\n';
  const r = start(body);
  assert.deepEqual(ids(r.body), { 'Hm.': 'GRD_TT_001', 'Wet.': 'GRD_TT_002', 'Moving.': 'WRN_TT_001', 'Going.': 'WRN_TT_002', 'If I must.': 'LU_TT_001', 'Done.': 'GAB_TT_001' });
  assert.equal(noTags(r.body), body);
  assert.deepEqual(parseBarks(r.body)[1].lines.map((l) => l.speaker), ['Wren', 'Wren', 'Lu']);
  assert.equal(edit(r, r.body).body, r.body);
});

test('adding IDs does not undo a review; changing a word does', () => {
  const body = script('GABE: One.') + ink('LU: Two.', '-> END'); const r = start(body);
  assert.equal(scriptHash(body), scriptHash(r.body));
  assert.notEqual(scriptHash(body), scriptHash(r.body.replace('Two', 'Too')));
});

test('cutscenes go into the game story with their tags, and odd characters survive', () => {
  const src = 'EXT. PIER - NIGHT\nGABE: From {island}, 50/50 // [ok] -> go. [trim] # vo: GAB_TT_001\n- A dash.\n(The end.)';
  const g = gameStory([{ slug: 'the-pier', title: 'Pier', blocks: [], scripts: [src] }]);
  assert.equal(g.entries[0].knot, 'scene_the_pier');
  const c = compileInk(g.ink); assert.deepEqual(c.errors, []);
  assert.match(c.json, /From \{island\}, 50\/50 \/\/ \[ok\] -> go\./);
  assert.match(c.json, /vo: GAB_TT_001/); assert.match(c.json, /optional/);
});

test('scene codes avoid the ones in use', () => {
  assert.equal(sceneCode('the-getaway'), 'GET');
  assert.equal(sceneCode('the-getaway', ['GET']), 'GETA');
  assert.equal(sceneCode('the-getaway', ['GET', 'GETA']), 'GET2');
});

test('a line that moved to another scene keeps its ID when it comes back', () => {
  const v = { code: 'TT', used: { GAB: 2 } }; const old = script('GABE: One. # vo: GAB_TT_001'); const now = script('GABE: One. # vo: GAB_TT_001', 'GABE: Two. # vo: GAB_TT_002');
  assert.equal(stampVoiceIds(now, { voice: v, old, moved: new Set(['GAB_TT_002']) }).body, now);
  assert.equal(stampVoiceIds(now, { voice: v, old }).replaced.length, 1);
});
