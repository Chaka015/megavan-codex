---
title: "Docks last run: truck to boat"
type: "build"
canon: "Proposed"
summary: "How the last playable stretch of the docks could play, from Gabe pinned at the truck to the SEA SEC boat, and the grey test level for it. A proposal, playable in grey."
aliases: ["Boat getaway test", "The last run"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Docks, and a grey test level", "level": "LVL_MV_GB_LastRun", "status": "Playable in grey. Saved in the real docks, not played there by Jordan yet", "lead": "Gameplay Lead", "updated": "2027-01-01"}
related: ["The getaway", "Prologue story", "Docks stealth test build", "SEA SEC boat build", "Docks boss light build"]
decisions: [{"date": "2026-12-24", "text": "Leave the last 60 m of quay to the boat open. No container stacks as cover from the boss light.", "quote": "Keep the quay open"}]
unreal: {"assets": ["/Game/Megavan/Greybox/Getaway", "/Game/Megavan/Greybox/Mission"]}
gallery: [{"src": "/images/docks-last-run/plan.jpg", "caption": "Plan of the last run: the pinned moment, Wren's shot, and two ways to the boat.", "kind": "map", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/boat-getaway/last-run-plan.jpg"}, {"src": "/images/docks-last-run/grey-run.jpg", "caption": "The grey level in Play: Gabe pinned, Wren's view of the gunner, the climb at bay 3, the ladder.", "kind": "capture", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/boat-getaway/grey-run-first-pictures.jpg"}, {"src": "/images/docks-last-run/boss-light-states.jpg", "caption": "The boss light working in the grey level: shut and sweeping, noticing you, locked on, and what the red does on the ground.", "kind": "capture", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/boat-getaway/boss-look/boss-light-states.jpg"}]
---
The story settles three things: Gabe is pinned behind the cab, the player swaps to Wren to free him, and they run to the end of the quay with one case. On Dec 24 Jordan also chose to leave the quay open, with no new cover from the boss light. Everything else here is Claude's proposal, not answered yet.

## Play it
Open `/Game/Megavan/Greybox/Mission/LVL_MV_GB_LastRun` and press Play. This is the version on Tony's mission chart, with the boss light in. You are Gabe, pinned behind the cab. Tab swaps to Wren, Space climbs into bay 3. Hold L at the red box on the quay to kill the light. Hold Home to start again with the loud version. The green light is the ladder.

## First runs in Unreal, Dec 24
Scripted and with simulated keys, so nobody has judged the feel yet.

- Both ways complete, 8 of 8 checks each. The player reaches the ladder 43 to 55 seconds after the dock. Wren, Lu and Ray arrive too.
- Wren can hit the gunner from where she stands. She took 2 trigger pulls in one try and 17 in the other.
- **Too gentle.** A sprinting player reaches the boat unhurt on both ways, and the soldiers behind never came closer than about 20 m. That was before the boss light.
- **Left Ctrl is a trap while pinned.** One tap carried Gabe 2.8 m, out from behind the cab, and cost 60 of 100 health.
- After everybody goes down past the split, it starts again at the split.
- Reaching the ladder sets the fact `GB.Getaway.AtLadder`. The boat's films follow it ([[Docks rough films]]).

## On Tony's mission chart
**Ran in Unreal on Dec 25:** 29 of 29 checks, the older run test 8 of 8 on both ways, and it plays with simulated keys in 53 seconds. After a wipe past the split it starts again at the split with the light awake.

`MC_GB_LastRun`, 19 boxes since Dec 30, in a copy of the grey level, `/Game/Megavan/Greybox/Mission/LVL_MV_GB_LastRun`. The older level `LVL_MV_GB_Getaway` stays as it was.

| The chart decides | Our `BP_MV_GB_LastRun` keeps |
|---|---|
| Pinned, free, and when more soldiers come | How the gunner, soldiers and goblins behave |
| The two goals and the hint to swap to Wren | Holding the crew in place, then letting them follow |
| Checkpoints at the back steps and the split | Ray running ahead |
| When the boss light wakes, at the split | Reopening the level after a wipe |
| Quiet or loud, and the ending at the ladder | |

- **Facts the chart sets:** `GB.Getaway.Pinned`, `Released`, `MoreCalled`, `AtSteps`, `AtSplit`, `LeftLoud` or `LeftQuiet`, and last `AtLadder`, which the linked prologue waits for. Here too, only the chart sets `GB.Docks.WentLoud`.
- **Facts it waits for from us:** `LastRun.Ready`, `Unpinned`, `FromCheckpoint`, `StartLoud`.
- **Starting from a checkpoint:** the level option `cp` still says where. The chart then skips the truck, and the zones the player stands in set the rest. The general rule for charts waits for Tony's answer.
- **Joining the docks' chart:** the goal cards are now 21 and 22. With `WaitForDocks` on, our Blueprint sleeps until the docks' chart sets `LastRun.Cue`, and only then reads quiet or loud. It is off in the grey level. On Dec 25 the waiting passed 4 of 4 and a trial join from the docks' chart 20 of 20. The join was not saved.

**Goals on screen since Dec 30.** The level had no on-screen display, so the two goals never showed, only debug lines for 6 seconds. `BP_MV_GB_Display` is now in it. "Drop the gunner in the headlights" (21) and "Get to the boat" (22) stay up with a marker until they are done. Tests: goals 5 of 5, the last run 29 of 29. Undo: `LastRunGoals.zip` in `/mnt/project-files/mission-charts/ray-scene/`.

**"Swap to Wren" is a real prompt since Dec 30.** While you play Gabe in the empty bay and the gunner lives, the screen says PINNED DOWN and "Swap to Wren", with TAB or the pad's R1. It goes when you swap or the gunner dies, and comes back if you return to Gabe too early. While it is up, the swap button always goes to Wren, never to Lu. Tests: 6 of 6, then the last run 29 of 29. Undo: `LastRunSwapHint.zip`, same folder.

- It needs two things, in the docks too: a hidden box tagged `GB_Pinned` over the bay, and the gunner set as `LaneGuard` on the display.
- `MC_GB_LastRun` is changed in place. Don't rebuild it from an older `last_run_chart.py`, or the debug lines come back.

**Log warnings to ignore:** "Loud at the truck" has no wire on False. In a quiet run that way ends on purpose, and the timer calls the soldiers. And "flow 3 entered 'More soldiers', where flow 2 was", in a loud run. The soldiers are already called at the truck, and the timer sets the same fact again. `CallMore` in our Blueprint answers only the first time.

## What is playable
| Part | Playable or cutscene |
|---|---|
| The headlights, the cab hit, the tyre | Cutscene. It ends with Gabe crouched behind the cab |
| Gabe pinned, Wren's shot, the run to the ladder | Playable |
| The ladder, the boat, the canal | Cutscene. The canal is quick shots only |

## How it plays
1. **Pinned.** A gunner in the headlights keeps Gabe behind the cab. Stepping out gets him hit.
2. **Wren.** She stands in empty bay 3 with a rifle. The truck hides the other soldiers from her, so the gunner is the one she can hit.
3. **Out the back.** Gabe climbs into bay 3 and the crew go down the back steps. More soldiers come through the truck gate.
4. **Two ways.** The lit quay has a spotlight on the far crane. The dark rows have two goblins. If the light holds you, both goblins come.
5. **The ladder.** Reaching it starts the boat scene.

Checkpoints: the cab, the back steps, the split. Ray runs ahead, waits at corners, and is never shot at. A quiet player gets a free first shot as Wren; a loud one faces everybody at once.

## The boss light on the quay
Jordan approved the boss light's look and spot on Dec 24 (see its own page), then chose to leave the quay open. Three container stacks for cover were offered and turned down: don't add them. The rules below are still proposals. It will replace the plain spotlight.

- **The choice.** The quay is the risky way, in the light. The dark rows are the safe way from the light, with two goblins.
- **When.** It stays shut during the truck fight and wakes as the crew reach the split. Its shutters take a second to open, then it locks on and follows.
- **If it locks.** Both goblins are called at once. That is harsher than the approved rule for the normal lights, so it needs Jordan's yes.
- **Losing it.** Two seconds out of its sight. It turns amber and searches where it lost you, then goes back to sweeping.
- **The switch** at the crane's foot kills it for good. It is about halfway along the quay.
- **Turn limit.** Never more than 12 degrees inland of the quay line, so the dark rows stay dark. Without a limit it would see about half of them.
- **Lu's box** is left for later, until Jordan answers the camera hacking mockup.

### What it did in Unreal, Dec 25
- It locked on in 6 of 8 sprints along the quay, 2 at the corner and 4 in the last 2 seconds. The simulation below expected more.
- It never locked on in the dark rows, 0 of 4. The switch kills it for good.
- **On its own, the lock doesn't hurt.** The goblins came from 40 to 50 m away, and all ten quay runs ended at full health.

### Proposed: one goblin cuts you off (in the test level since Dec 25)
Goblin Two waits between the stacks by the quay, at (-11900, 1560). When the light locks on, he runs to (-12850, 760), beside the way to the ladder, and fires up the quay. Goblin One follows as today. No new goblin and no new cover. It is saved in `LVL_MV_GB_LastRun` as a trial, not decided. `GoblinCutoff.zip` holds the undo.

Its own test passes 5 of 5. Runs in Unreal with simulated keys, Gabe with the crew:

| Run | Locked on after | Health at the ladder |
|---|---|---|
| Sprint, caught early, 4 runs | 4.3 to 4.5 s | 70, 80, 90, 100 |
| Sprint, caught near the end, 4 runs | 11 to 12 s | 100 each |
| Jog, caught, 3 runs | 6 to 16 s | 100 each |
| Jog, never caught, 1 run | never | 100 |

- An early lock at a sprint costs 15 health on average. The simulation said 21, at most 40.
- The jog cost nothing, where the simulation said about 25. Three runs are too few to tell.
- A late lock still costs nothing.
- Two or three goblins at the ladder put an average player down in 33 to 45% of simulated runs, so that was left out.

**Chart zones stopped bullets.** A trigger volume blocks the project's Weapon channel by default, so shots ended at our invisible zones. Fixed here by setting Weapon to Ignore on both zones and on the chart's own volume. Until then, health numbers from `LVL_MV_GB_LastRun` were too kind. The dark rows haven't been run again since the fix. Check this on every level with chart zones.

### How hard it should hit
Jordan's answer for the docks on Dec 25 was "Mistakes hurt, rarely kill" (see [the docks difficulty page](/wiki/demo-plan-docks-difficulty-dec-25/)). The target here, set by Claude from that: ignoring the light costs about half your health and rarely puts you down from full.

**In the grey level since Dec 25:**
- The beam waits at the quay corner for up to 7 seconds as you arrive, once.
- While the light is red on you, the goblin by the ladder sees you from 40 m. Otherwise he sees 16 m. He starts at (-12750, 1500), hidden from the quay by a box.
- He fires 4 shots in a burst, with 1.0 to 1.8 seconds between bursts.

Measured in Unreal with simulated keys, health lost of 100, average (worst):

| Run | Before: 4 s wait, he sees 16 m | Now | A step harder, not saved |
|---|---|---|---|
| Sprint, ignores the light, 8 runs | 18 (30) | 26 (40) | 15 (40) |
| Jog, ignores the light, 8 runs | 1 (10) | 35 (50) | 39 (80) |
| Sprint, uses the switch, 4 runs | 8 (20) | 20 (40) | 18 (40) |
| Waits for the beam to leave, 4 runs | 0 | 0 | 0 |
| Dark rows, 4 runs | 5 (10) | 8 (10) | 3 (10) |

- Nobody went down in any run. Ignoring the light costs about 31 on average, a little under the target. Tuning with simulated keys stops here until Jordan has played it.
- The harder step is 5 shots with 0.8 to 1.4 seconds between bursts: `make_seen.fire(5, .8, 1.4)`. He fired 22% more rounds but hit less often, most likely by luck.
- Between 12 and 24 in 100 of his rounds hit a running player.
- The tracer shows where the first shot comes from. The goblin himself can't be made out at that range.
- Not tested on its own: that his sight drops back to 16 m when the light loses you. Outside Unreal it does.

### The real model
Jordan's approved boss light is on `BP_MV_GB_BossLight` since Dec 25, in the grey level. The fork turns, the head tilts, the eight shutters open outward and the switch handle comes down.

- White while it sweeps, amber when it notices you, red when it has you. After a search it closes in amber and turns white only once it is shut. When the switch is pulled the glow cuts out and the shutters slam in 0.3 s.
- The beam is 15,000 candela in red. It costs about 0.13 ms of GPU time.
- The beam in the air has its own orange, (1, .35, .03). It can't be seen in the air in the grey level, so judge that in the docks.
- Left as it is: a faint red stays on Gabe for about 2 seconds after the switch.

### Simulated before it ran
From 16 points in its sweep, at a sprint:

| Way | Locked on | Average time locked on |
|---|---|---|
| Quay, straight to the ladder | 14 of 16 | 4.9 s |
| Quay, pulling the switch on the way | 11 of 16 | 2.2 s |
| Dark rows | 0 of 16 | 0 s |

`BP_MV_GB_BossLight` is in the grey level and saved. It is separate from the docks' searchlight. If the quay turns out too harsh in play, change the light's numbers, not the quay.

## Checked on paper
Against the docks actor list of Dec 24, in yard centimetres (along the quay, inland):

- Gabe's cover is (-4950, 8215), tight against the trailer. At (-5080, 8130) the gunner can see him, so the cutscene ends at the first spot.
- Wren at (-6190, 7850), gunner at (-2350, 8520). 39 m, clear line past the cab.
- Both ways are about 155 m from the cab: 28 seconds flat out, 45 at a jog. How long the fight takes is unknown until it is played.

## Into the real docks
Jordan, Dec 31: "you can work on the docks level. zero reason why not." The package is `LastRunReal.zip`, step 6 of [[Moving the docks test work into the docks]]. It is saved in the real docks (reported by the Unreal thread, Jan 1): all 23 ways are complete, and the Gate 1 stairs test passed 7 of 7 after the navigation build. Its own test gave 20 of 22. Both misses were put down to the test: it stood Gabe outside the light's sweep, and it measured Wren and Lu too early.

- **Where:** everything sits in our own sublevel, `LVL_MV_Prologue_Docks_LastRun`. It is hidden, not solid and asleep until the chart sets `LastRun.Cue`.
- **At the cue:** the front's guards, cameras and searchlights stop, the story's own Ray and Duff go away, and the crew stand at the truck with the player as Gabe.
- **The boss light:** the working one takes the still one's place. The still one's power cable stays, because the working model has none.
- **Restarts:** everybody down while pinned starts at the truck again. Past the back steps it starts at the last checkpoint.
- **Turned axes:** the docks' quay lies 25 degrees off the grey level's. World place = (31744, 18231) + the grey level's place turned by 25 degrees. Outside Unreal, 18 pairs of runs gave the same times both ways.

**Three open questions are on switches,** so each can change without a new build:

| Switch | Set to | What it does |
|---|---|---|
| `CutsOff` | On | One goblin runs ahead and cuts you off |
| `LockCallsBoth` | On | The light's lock calls both goblins, not only that one |
| `Big` | Off | The bigger, slower light from bay 10: 24 degrees wide, a 24 s sweep, follows at 3 m/s, opens in 3 s |

With `Big` on, a sprinting player was held about 3 s instead of 9.5 s in runs outside Unreal. So those numbers would make the quay easier, not harder.

**The gap by the water (Jan 1).** Somebody who came round behind the last containers and kept to the water's edge was never seen by the boss light. It waited 3.5 m too far inland and left too early. The fix is saved in the real docks (Jan 1). In Play, Gabe standing on the quay was noticed after 4 s and locked on after 5; a whole run along the edge has not been played. It changes three numbers on `GB_Boss_light` in the docks: `SweepA` (3000, 180, -1339), `GreetPastY` 600 and `GreetSeconds` 9. In runs outside Unreal, 32 of 32 careless ways through the gap are caught, against 10 before. Waiting for the light to leave and then keeping to the edge still works, and the dark rows stay safe. The grey level keeps the old numbers.

In the docks' first pictures the light reads well: shut and dark before, a clear red disc when locked on, with a red edge on Gabe. Still to do: one close picture of its fork for dark speckle, and a look at the beam from the side.

## Files
`/mnt/project-files/boat-getaway/`: the plan, `BoatGetaway.zip`, `BossLight.zip`, `LastRunChart.zip`, `GoblinCutoff.zip` and the later changes with their READMEs, `results/`, and `source/`. Our own Blueprint drives unchanged copies of Tony's guard and Ray stand-in.
