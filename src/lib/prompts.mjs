// Writing prompts for each article type: the sections worth having and the questions
// that fill them. New articles start with these headings (questions as hidden comments),
// and the editor shows them beside the text. Edit freely; nothing else depends on the wording.
const LOOK = ['What do you see first, in 1989 Mega Van light (sodium, neon, rain)?', 'What is worn, patched or bolted on?'];

export const PROMPTS = {
  character: [
    ['Overview', ['Who are they in one breath: job, people, where they stand?']],
    ['Wants and fears', ['What do they want right now?', 'What do they want underneath that?', 'What are they afraid of losing?']],
    ['Voice', ['How do they talk: pace, slang, what they never say?', 'Give one line only they would say.']],
    ['Look', ['Height, build, signature clothes or gear.', ...LOOK]],
    ['Ties', ['Who do they owe, trust, or hate, and why?', 'Which faction has a hold on them?']],
    ['History', ['Where were they when the glow was discovered (1987-89)?', 'What one event made them who they are?']],
    ['In the game', ['Where does the player meet them?', 'What do they do in a mission: give it, help, block, betray?']],
  ],
  house: [
    ['Overview', ['Who are they and what are they known for?']],
    ['Lineage', ['Who founded it, who leads it now, who is next?']],
    ['Holdings', ['What do they own: land, trade, people, secrets?']],
    ['Customs', ['What do members do that outsiders notice?']],
    ['Feuds and alliances', ['Who are they bound to, and who would see them fall?']],
  ],
  faction: [
    ['Overview', ['What do they do and what do they say they do?']],
    ['Power', ['Money, muscle, law or knowledge: where does their power come from?', 'What can they make happen in a day?']],
    ['Structure', ['Who leads, who enforces, who does the work?']],
    ['Look and brand', ['Colours, logo, uniforms, vehicles.', ...LOOK]],
    ['Goals', ['What do they want by the end of 1989?']],
    ['In the game', ['How do they get in the crew\'s way, or pay them?']],
  ],
  institution: [
    ['Overview', ['What is it for, and who answers to it?']],
    ['How it works', ['Who runs it day to day?', 'What does it look like from the street?']],
    ['Reach', ['Where does its jurisdiction end, and who exploits that?']],
  ],
  people: [
    ['Overview', ['Who are they, and how do others see them?']],
    ['Body and life', ['Height, lifespan, what the glow does to them.']],
    ['Culture', ['Names, food, faith, work, music.']],
    ['In the city', ['Where do they live in Mega Van, and what jobs do they end up in?']],
  ],
  place: [
    ['Overview', ['What is this place and who uses it?']],
    ['Look', ['Layout, landmarks, signs.', ...LOOK]],
    ['Sound and smell', ['What do you hear and smell standing here at night?']],
    ['Who controls it', ['Who owns it, who patrols it, who hides here?']],
    ['In the game', ['What happens here? Which level or actors build it?']],
  ],
  vehicle: [
    ['Overview', ['What is it and who flies or drives it?']],
    ['Build', ['Maker, era, engines, what has been bolted on.']],
    ['Look', ['Paint, markings, damage.', ...LOOK]],
    ['In the game', ['Is it driven, flown, ridden or just scenery?']],
  ],
  item: [
    ['Overview', ['What does it do?']],
    ['How it works', ['What powers it, and what does it cost to use?']],
    ['Look', ['Size, materials, wear.', ...LOOK]],
    ['Who has it', ['Who makes it, who sells it, who wants it?']],
  ],
  brand: [
    ['Overview', ['What does it sell and to whom?']],
    ['Look', ['Logo, colours, slogan, where its signs hang.']],
    ['Owner', ['Who owns it, and what is it a front for?']],
  ],
  concept: [
    ['Overview', ['Explain it in two sentences to a new player.']],
    ['Rules', ['What can it do, what can it never do, what does it cost?']],
    ['In the world', ['Who uses it, who fears it, how has it changed Mega Van?']],
  ],
  event: [
    ['Overview', ['What happened, in one sentence?']],
    ['When and where', ['Date or year, and the place.']],
    ['Who was involved', ['Who caused it, who paid for it, who profited?']],
    ['What changed', ['What is different in 1989 because of it?']],
  ],
  term: [['Meaning', ['What does it mean, and who says it?', 'Use it in a line of dialogue.']]],
  language: [
    ['Overview', ['Who speaks it, and where is it heard in the city?']],
    ['Sound', ['What does it sound like? Which sounds never appear?']],
    ['Names', ['How are personal and family names built?']],
  ],
  mission: [
    ['Overview', ['What does the crew have to do, in one sentence?', 'Who gives the job and what is the pay?']],
    ['Beats', ['1. Setup', '2. Approach', '3. Twist', '4. Escape or payoff']],
    ['Crew', ['Who goes? Who is the right swap for each part?']],
    ['Opposition', ['Who stands in the way: guards, rivals, the weather?']],
    ['Locations', ['Which places and Unreal levels does it use?']],
    ['Outcome', ['What changes in the world if it succeeds or fails?']],
    ['Production', ['Status (Idea, Written, Blockout, Playable, Final).', 'What is blocking it?']],
  ],
  scene: [
    ['Overview', ['What happens, and why does it matter to the mission?']],
    ['Script', ['Linear cutscene: a ```script block with NAME: line, (direction) and INT./EXT. headings, closed with ```.']],
    ['Dialogue tree', ['Branching talk: an ```ink block (Ink language). Lines as NAME: text, choices start with *, voice IDs (# vo:) are added when you save or # shot: SH010. The page plays it, and Unreal gets the .ink file.']],
    ['Staging', ['Where are people standing? What does the camera see first?']],
    ['Production', ['Status (Idea, Written, Blockout, Playable, Final).', 'Voice, animation or shots still needed.']],
  ],
  thread: [
    ['What the player sees', ['The planted moment, exactly as it plays. What would they notice the first time, and what only on a second visit?']],
    ['The truth', ['What is really going on, in a [!secret] block if the player must not know yet.']],
    ['How it could resolve', ['What does the core person have to do or face, and what changes with the other person? Mark ideas as proposed.']],
    ['Open', ['What has to be decided before this can pay off?']],
  ],
  build: [
    ['Now', ['Where it stands today, in two or three lines. Update this first; it is what people read.']],
    ['Target', ['What it should look like when done: the locked concept or sheet (in Pictures), quality zone, poly budget.']],
    ['Plan', ['The agreed steps, in order. Which lead plans, who reviews.']],
    ['Files', ['Where the work lives: Unreal paths (also in the In Unreal box), Blender and FBX files, project files, Miro frames, Drive docs.']],
    ['Gotchas', ['What bit us, and how to avoid it next time.']],
    ['Open', ['Questions waiting on Jordan, and what is blocked.']],
  ],
  gdd: [
    ['Design', ['How it plays, in plain words. What the player does, sees and decides.']],
    ['Decided', ['What Jordan has locked, with dates. Also add each call to Decisions.']],
    ['Open', ['Questions still waiting on Jordan.']],
  ],
  tdd: [
    ['How it works', ['How it is built: classes, Blueprints, assets, data flow.']],
    ['Recipe', ['The steps that are proven, in order, with the official docs they follow.']],
    ['Gotchas', ['What bit us, and how to avoid it next time.']],
    ['Open', ['What is untried or blocked.']],
  ],
  guide: [
    ['The rule', ['The rule or recipe in one or two sentences.']],
    ['Details', ['Steps in order, or the cases it covers.']],
    ['Why', ['What went wrong without it, and who decided (with the date).']],
  ],
};

// Markdown outline for a new article: each section heading, its questions as an HTML comment.
export function outline(type) {
  return (PROMPTS[type] || [['Overview', []]]).map(([h, qs]) => `## ${h}\n\n${qs.length ? `<!-- ${qs.join(' · ').replace(/--/g, '-')} -->\n` : ''}`).join('\n');
}
