---
title: "Demo plan: Docks size and pacing (Dec 26)"
type: "gdd"
canon: "Proposed"
summary: "Is the docks level too big? Measured stretch by stretch from plane to boat: about half the route has nothing on it, nearly all of it on two walks. Nothing gets shorter: Jordan kept the walk with Ray at its full length, so the walks get filled instead."
aliases: ["Docks size", "Docks pacing"]
tags: ["design", "gameplay", "prologue"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Prologue demo plan]]", "order": 351, "updated": "2026-12-27"}
related: ["Demo plan: Docks port layout (Dec 24)", "Demo plan: Docks stealth and hacking (Dec 23)", "The quiet walk", "Docks last run: truck to boat"]
source: "Proposal by Claude, Dec 26, 2026, after Jordan played the linked prologue"
decisions: [{"date": "2026-12-27", "text": "Wren goes high for her shot in the first yard, to show off verticality and strategy. A rough climb is fine as long as it works; Tony will polish it.", "quote": "no we want her to go high to show off vertacality/stratedgy. if it's crass right now, tony will fix it. just functional is all we need."}, {"date": "2026-12-26", "text": "Keep the walk with Ray after Gate 2 at its full length, about 150 m. Ray's scene does not end further along.", "quote": "Keep all 150 m (picked on a card)"}, {"date": "2026-12-27", "text": "Try Wren's rooftop shot in the docks test level, as a choice: sneaking past the guard still works. The real docks need another yes after Jordan has played it.", "quote": "Yes, as a choice (picked on a card)"}]
gallery: [{"src": "/images/demo-plan-docks-size-dec-26/docks-size.jpg", "caption": "The route today and as proposed, coloured by what happens on it.", "kind": "map", "status": "Working", "date": "2026-12-26", "source": "/mnt/project-files/docks-size/"}, {"src": "/images/demo-plan-docks-size-dec-26/wren-job.jpg", "caption": "Approved for the test level: Wren climbs the first yard's containers and shoots the standing guard.", "kind": "map", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-size/"}]
---
Jordan, Dec 26, after playing the whole linked prologue: "the docks could be too big right now - but the gameplay isn't there yet and we need to hone that in." This page answers the size question. **Jordan has decided two things: the walk with Ray keeps its full length (Dec 26), and Wren's rooftop shot gets tried in the test level (Dec 27).** The rest is a proposal, and nothing in the real docks changes until Jordan says yes.

## The answer
The port isn't too big where you play. It is empty on the walks between. The direct route is about 770 m, and nothing happens on about 380 m of it.

## Stretch by stretch
Seconds are for walking (1.7 m/s) and jogging (3.4 m/s) without stopping. They leave out hiding, hacking and scenes.

**Plan by the walking column.** On Dec 26 Jordan chose, in the thread "Fix the walk so it walks", that Gabe walks by default on the keyboard everywhere but the last run, with a key each for the jog and the sprint. It isn't built yet, and 1.7 m/s isn't measured in Unreal. At that speed everything before the last run is about 6 minutes of plain walking, so empty stretches will feel twice as long as they do at the jog.

| Stretch | Metres | Walk | Jog | Today | Proposal |
|---|---|---|---|---|---|
| Landing to the first guard | 90 | 53 s | 26 s | Nothing | Keep the length. The crew talks at a walking pace |
| Truck lot, first guard | 76 | 45 s | 22 s | One guard | Leave |
| Truck lot, through Gate 1, to the first patrol | 76 | 45 s | 22 s | Nothing. Gate 1 opens by itself | Fill: loud or quiet, chosen in play |
| First yard to Lu's gate | about 60, or 120 by the quay | 35 s | 18 s | A patrol, or the searchlight | Keep the size. Lu's full hack is the main job |
| Lu's gate to the last guard's reach | about 75 | 44 s | 22 s | Guards, cameras, a second light | Keep the size. Wren's shot becomes a job |
| Up to Gate 2 | 34 | 20 s | 10 s | Nothing | Talk: Gabe's line when the gate comes into view |
| Gate 2 to the back of the shed | 151 | 89 s | 44 s | Nothing | Keep the length (Jordan). Talk with Ray all the way |
| In and out of the truck | about 65 | | | A job, then the fight | Leave |
| Shed to the boat | about 132 | | 39 s | Soldiers behind you, the boss light or two goblins | Leave. The quay stays open |

## The walk with Ray
Jordan was offered a cut that would have started the player about halfway along, and chose to keep all 150 m.

- **It is about 89 seconds at a walk.** The draft in [[The quiet walk]] is about 23 lines, roughly 60 seconds, so it needs spacing out or a few more lines.
- **Ray has to stay ahead and wait.** Ray walks at 1.7 m/s, so a player who jogs passes within seconds.
- The truck lane can't be seen from the walk until the last steps by the shed, so "Not that way" has nothing to point at. The line may need to change.

## What the yards still need
- **Nothing between Gate 1 and Gate 2 needs Wren today.** The guard at yard (48, 54) can be avoided.
- **Her climb works.** It was tested in Unreal on Dec 27, and Jordan said yes to trying her shot in the test level. See below.

## Wren's job in the first yard (test level, Dec 27)
The player swaps to Wren, climbs two containers next to Lu's box and shoots the guard who stands watching the way in. It is a choice: sneaking past him still works. **Jordan said yes on Dec 27, for the test copy `LVL_MV_GB_DocksGoals` only. Four versions were tried in Unreal and none was kept. The fifth, without any container climbing, passed and is saved there since Dec 27. Jordan hasn't played it yet.** The real docks need another yes.

**What the first tests showed, with a 28 m roof walk** (Play in the docks with simulated keys, nothing saved, nobody has played it by hand):

| Part | Result |
|---|---|
| First climb | Walking at it and pressing Space worked 3 of 3. Pressing Space while standing still did nothing; cause unknown |
| Second climb | 4 of 4 |
| Roof walk and both drops | Work |
| Gaps past this row | 355 and 341 cm need a sprint with Space in the air; 146 and 51 cm also work at a jog |
| Shot from the first planned spot, yard (7800, 3988) | One shot, no kill |
| Shot from a second spot, (7800, 3915) | Four shots, no kill |
| Shot from (7800, 4060) | One shot, killed the guard. Later 19 of 25 hit, see below |
| Seen by Guard One | In two of three roof walks along d 3915, in none of three along d 4070 |

**What it needs**
- **Climb blocks.** The containers can only be climbed where Tony's `LevelBlock_Traversable` is placed on them. Any of the crew can then climb, so nothing makes the climb Wren's by itself.
- **The spot (7800, 4060), reached along d 4070.** This is the spot whose one shot hit. A single container at yard (5577, 4890), 2.4 m high, stands between her and the guard and hides him from the chest down. On paper the lowest point she can hit is about 83 cm above the ground from here, and about 105 cm from (7800, 3915), so a shot at the chest has more room. This spot needs repeat shots.
- **A lamp and a marker.** A trial lamp at 900 candela showed the guard's head and chest as a small spot of light. At 1800 he was no easier to find. So the lamp helps but isn't enough by itself, and a goal marker should point at him. The hiding place beside him stayed dark at every setting.
- **No new mast.** The trial mast stood 2.1 m from `Floodlight_03_Gate2_Guard` and the two looked like a mistake. A second lamp head on that mast lit the guard well in a trial and left the hiding place dark, but it hung 1.6 m above the mast, which is 6 m high, not 8. It is now set lower.
- **Wren held in place.** Left alone, she walks about 17 m back along the roof to follow the player.

**Why the shots missed**

Jordan, Dec 27: "Are the shots missing because our aim isn't tight enough?" and "The scope on firing is too wide at focused". Measured in Unreal the same day, with the pistol from (7800, 4060), 33 m from the guard:
- **The aim isn't the main reason.** Standing still it settles to 0.4° in 1.0 s, not the 2 s in our older notes, so the earlier tests did fire with settled aim. In ten runs the first shot hit in 9, and 19 of 25 shots hit in all.
- **The tests only counted kills.** A torso hit takes 50 of 100 health, so one shot to the chest never kills. That is probably why the earlier shots looked like misses.
- **The focused ring is about four times too wide.** At 0.4° it should be 6.7 pixels in radius, and the display never draws it smaller than 26. Jordan was right.
- **There was no zoom.** The view stayed at 90° while aiming. Full focus adds one in the test copy.
- **Jordan's rule since then (Dec 27):** fully zoomed in, every shot hits, for everyone and every gun. See [[Gameplay design: Shooting feel (decided Nov 25 to 26)]].
- **A wounded guard doesn't react** before the next shot, 4 to 6 seconds later. Open: he probably should.
- She fired the pistol. The rifle is a stand-in, 0.3° less accurate. There is no sharpshooter's rifle yet, though hers has a scope and a silencer ([[Gameplay design: Roles]]).

**Why the third and fourth versions failed**

The third passed every scripted test and failed both runs played with real keys, because the tests set Wren down on the roof and skipped the walk:
- Guard One saw her on the roof walk, both times. He searched round to Lu's box and pulled Lu off it, 26 to 30 s after the shot. In a model of his round, that walk gets her seen in about 9 of 10 starts.
- The pole of `Floodlight_WrenRoof` (Claude's own addition) stands in her line from part of the roof, and shots hit it.

The fourth was simpler:
- **No roof walk.** She climbs at the end by Lu's box, about yard (7950, 4290), from the south side. The two-high row hides her there.
- **Two barriers on the roof's north edge** hide her from Guard One all the way round. Concrete `SM_Cover_Barrier` is a stand-in and would look wrong on a container roof in the real docks.
- **The lamp pole is hidden**, only in Play and only in the test copy.
- **Aim and ring come from full focus**, saved in the test copy on Dec 27: 1.04 s to focus, view 90 to 65 degrees. Fired at guards, pistol and rifle hit 52 of 52 and the shotgun 63 of 64 pellets.
- **Quiet or loud is one setting.** It was built quiet: nobody hears the shot or finds the body. Jordan settled the sound on Dec 27: "wrens rifle has a silencer", so nobody hears it. A found body still follows the rules Jordan approved on Dec 24 ([[Demo plan: Docks stealth and hacking (Dec 23)]]): a guard found dead is called in at once, unless he fell in the dark. The fourth and fifth versions make one exception, which is Claude's choice for the test copy: nobody finds this one body. Without it, guards came to Lu's box during the hack, so the shot made the hack harder. Jordan hasn't been asked.
- While Wren is played, the goal's marker shows where to climb, then the guard. There is only ever one marker.
- She stays on the roof when the player swaps away. Once Lu's gate is open she is put on the ground while out of view, because she can't find her own way down.

It ran on Dec 27. The climb, one head shot and staying out of Guard One's sight all worked. It failed on the climbing itself:
- Lu followed Wren onto the low container in all three runs. The way from there to the gate is only partial, and in two runs the crew stayed behind.
- Space often did nothing at the second container, because the first climb lands Wren about 2 m to the side and at an angle to the wall.
- Left on the low container, Wren stays there after the gate opens.
- In one run the game fell to about 2 frames a second after Lu plugged in, with about 8,300 errors from Epic's GameplayCameras plug-in. Cause unknown.

**She goes high (Jordan, Dec 27).** Asked whether Wren could shoot from the ground after Lu's gate instead, Jordan said no: going high shows off verticality and strategy, a rough version is fine, Tony will polish it, and it only has to work.

**The fifth version (in the test copy, waiting for Jordan to play it).** Wren walks to a marker at the wall by Lu's box and holds E, or Square on a pad. The picture fades, and she stands on the roof facing the guard. Once he is down, the same key brings her down. Nobody else can go up, so Lu can't get stuck, and no press can miss. The fade is a stand-in for a real climb or ladder. It keeps the fourth version's barriers, quiet shots and lamp.

It ran in Unreal on Dec 27: 11 of 11 climbs, all four whole runs, the docks goals tests, and two runs with real key presses from the yard to Gate 2. Known faults, none of which stops a run:

- On a slow frame, a short press of E may not count. Holding E until the picture fades works. A shorter hold (0.1 s instead of 0.35 s) is written and rehearsed outside Unreal, not run in the game.
- On the roof, before the shot, the prompt also says "Lu can open this", because the gate box is right below and the display ignores height.
- A crew left far behind can end up on the first guard's side of the containers, where he may see Lu if the player swaps to Lu.
- The barriers on the roof were checked in Lu's Camera 1 only.

**What the guards do.** From the saved guard rules, not a full play-through:
- Guard One can see her on the roof. He did in the first test, and in two of the three walks nearer the water. He didn't in the three along d 4070, but three walks don't cover his whole round.
- Shots are heard within 25 m of the guard who is hit. Guard One is too far away, Guard Two is in range on most of his round, and the dwarf looks but stays at his post.
- Because she shoots from above, the guards go to the body, not to her.
- **Not known yet:** a found body calls every free guard, Guard One included, and he could pass Lu's box while Lu is hacking. The lane behind the gate may be busier, not emptier. Both need a test before this is saved anywhere.

In the loud way through Gate 1, Wren already shoots from a height a few minutes earlier. Watch whether this feels like practice or a repeat.

## How this was measured
- From the placing plan of Dec 24 and the guard, camera and light positions in the docks, outside Unreal. Along the direct way through each yard, one point every metre.
- "Danger" means a guard on his round could have you in view within 16 m, or a camera or searchlight can reach you. Gaps of up to 6 m between dangers count as danger.
- The last run counts as danger all the way, because the soldiers follow you. That part wasn't measured point by point.
- "Nothing" means no danger, no job and no talk in the game today. Drafted talk isn't in yet.
- Nobody has timed a real player along the route.

## Who does what after a yes
- "Make every docks goal clear" owns the talk, the goals and the Gate 1 choice.
- "Design docks stealth and hacking" owns Lu's hack. "Play the docks story moments" owns how Ray leads the walk.

On Miro: [Docks size: today and proposed](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694334221315). [Wren's job in the first yard](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694346861500). Files: `/mnt/project-files/docks-size/`, with the climb results in `wren-path/results/`.
