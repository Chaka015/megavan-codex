---
title: "Moving our missions onto Tony's architecture"
type: "build"
canon: "Proposed"
summary: "What runs each piece of the prologue today, Tony's mission charts or our own Blueprints, how each piece moves onto the charts, in what order, and what stays ours."
aliases: ["MissionCharts move-over", "Missions on MissionCharts", "Tony's architecture"]
tags: ["production", "gameplay", "missioncharts", "prologue", "unreal"]
fields: {"area": "Whole prologue", "level": "First test: LVL_MV_GB_YardMission", "status": "The real docks run on one chart from the landing to the boat since Jan 1. Jordan hasn't played it there yet", "lead": "Gameplay Lead", "updated": "2027-01-01"}
related: ["Gameplay systems: MissionCharts first", "Prologue link: pier to boat in one Play", "Conversation player build", "TDD: Where things live in the Unreal project"]
unreal: {"level": "LVL_MV_GB_YardMission", "assets": ["/Game/Megavan/Greybox/Mission"]}
decisions: [{"date": "2026-12-24", "text": "Switch Gate 1 and Gate 2 in the real docks over to Tony's mission chart. Lu's gate, the water respawn, the guards and cameras and the full restart stay on our own logic for now. Picked on a decision card."}, {"date": "2026-12-25", "text": "Let bullets pass through the invisible boxes in the docks (checkpoints, talk spots, gates, the water, our mission zones). Picked on a decision card."}, {"date": "2026-12-25", "text": "Move Lu's gate and the docks goals onto Tony's mission chart. Holding L stays as the stand-in for Lu's hack; guards, cameras and the full restart stay on our own logic. Picked on a decision card."}]
---
Jordan asked on Dec 24 that our mission work runs on Tony's architecture (the decision is on [[Gameplay systems: MissionCharts first]]). The order and the details below are Claude's proposal.

**The split:** a chart decides what happens and when: goals, story steps, conversations, checkpoints, the next level. Our Blueprints decide how a thing behaves, and tell the chart through a fact or a use.

## What runs each piece today
Read from the saved files on Jordan's PC and Tony's handoff notes on Dec 24, without opening the editor.

| Piece, in play order | What drives it | On Tony's system? |
|---|---|---|
| Opening films | Silent sequences, started by hand | No. The pitch film covers the same scene as Tony's finished one |
| Declan's pitch (Tony) | Charts, one sequence per beat, the choice wheel, 35 voiced lines | Yes, in Tony's test level. Not yet joined to our pier walk |
| Pier walk | Seven charts, facts and roles. Our subtitles plug into Tony's line system with their own look | Yes. Nothing follows `PW.Boarded` |
| Takeoff and flight | Two sequences, started by hand | No |
| Docks gates and checkpoints | `MC_GB_Docks`, a mission chart, since Dec 25. The water respawn is still ours, and the crew manager restarts the level when all three are down | Yes, for all three gates, the checkpoint number and the goals |
| Docks stealth | Our camera, guard, light and caller Blueprints | They report alarms as facts. The docks chart listens, and sets went loud |
| Ray's scene and the truck | `MC_GB_DocksRayGate2` and `MC_GB_DocksTruck`, run by the docks chart since Jan 1 | Yes |
| Last run | `MC_GB_LastRun`, run by the docks chart since Jan 1 | Yes |
| Linked playthrough (test) | `BP_MV_PT_GameMode`, a step list of ours | No. It does a level chart's job |
| Goals on screen | Tony's Show Instructions boxes, drawn by our `BP_MV_GB_Display` | Yes |

## The order
| # | Move | Why here |
|---|---|---|
| 1 | A chart runs one docks yard: goals, Lu's gate, went loud, a checkpoint, a quiet or loud ending | Proves the split on pieces that already pass, in a copy of the test yard |
| 2 | Goals on screen: our display draws Tony's instruction cards | Every later chart needs it |
| 3 | The docks mission chart: Gate 1, Gate 2, checkpoints, restart at the last gate | Replaces `BP_MV_GB_Logic`. Needs Tony's answer on restarts |
| 4 | Ray's scene and the truck, built like Declan's pitch: a chart, a sequence per beat, the wheel | Our staging and cameras carry over. Lines wait for script review |
| 5 | The last run's stages and ending | After its first test shows the run works |
| 6 | One level chart per map, joined with Open Level. Tony's pitch replaces our film | Replaces the step list. Needs Tony's answer on facts between levels |
| 7 | The pier walk's charts move to its mission folder, use the project's subtitles, and take their lines from a Dialogue Lines asset | It already works, so it can wait |

The queued tests of the older pieces still run. They check staging, distances and level loading, which the move keeps.

## The real docks, landing to boat (saved Jan 1)
Jordan asked on Dec 31 for all the docks work to be in the docks. What went in, in which order, is on [[Moving the docks test work into the docks]]. Nothing of it is in Diversion yet.

- `MC_GB_Docks` is the only chart that runs the docks: the front (goals, Gate 1 scene, quiet or loud), the generator, Ray's scene at Gate 2, the trucks, the rough headlights film and the last run.
- **Checked in Unreal:** a scripted Play that jumped to Gate 2 and skipped the films passed 13 of 13, and everybody is still cast after opening the docks again. With simulated keys, the way from Gate 2 without skipping works: Ray's scene, 133 m to the trucks, the tape and the cases, as far as the answer wheel.
- **Not checked:** a person playing it, and one unbroken run from the landing to the boat.
- Checkpoint 3 comes when Ray's scene opens Gate 2, not when the player arrives. Arriving sets `DocksGoals.AtGate2`, which ends the goals before it.
- The alarm clock stops as Ray's scene starts (`Docks.Gate2.Scene`), not when the gate opens.
- From the end of the truck scene until `LastRun.Cue` the player is held still for the film. If the film never reports its end, the chart goes on after 90 seconds.
- **Everybody down in the last run:** the level opens again with all three at the cab, checkpoint 4, in about 4 seconds. `BP_MV_GB_LastRun` keeps the picture black until they stand there. For up to half a second the old goal can still show on the black; the fix is written for the next edit of that Blueprint (`docks-story/restart-cover/NEXT.md`).
- **After that restart** the chart's box "The torch" waits again. It is harmless: its guard no longer walks, and its lines are skipped once the plan spot counts as reached.
- **What it costs:** about 1.1 ms a frame in the editor, measured with the front only, because every waiting branch is ticked each frame. A request for Tony is drafted, not sent: `mission-charts/request-for-tony-idle-branches.md`.
- **The newest chart source** is `docks-goals/generator/DocksGenGoals/full_chart.py`. Never refill the chart from an older folder.

## What stays ours
Guards, cameras, searchlights, callers and workers; the gate doors and the paths through them; the boss light and the chasers; the on-screen display; the trucks and the boat. Each keeps its own behaviour and gets at most a fact or a use to report.

Not decided: whether our guards should become charts like Tony's stealth example, or keep driving Tony's guard brain directly.

## The first move
`MC_GB_DocksYard`, 15 boxes, in a copy of the yard with Lu's box. It waits for Gabe to reach the box, for Lu to clip on, opens the gate through a fact, and sets `Docks.Checkpoint.Yard`. Beside that it listens to the alarms our cameras, guards and light already raise, and sets `GB.Docks.WentLoud`. One node is added to our own `BP_MV_GB_Box`.

**Passed in Unreal on Dec 24.** The quiet and loud runs passed every case, and it worked with simulated keys. Nobody has played it by hand yet.

- Gabe and Wren follow Lu through the opened gate, with the docks' own `BP_MV_GB_GateNav` markers (3 of 3, and the quiet run still passes).
- **For every gate in a chart level:** those markers only notice fixed, solid things. The gate needs the collision profile `BlockAll` and must not affect navigation itself, or it reads as open while it is shut.
- The goals show as plain test text. Our on-screen display can already draw Tony's instruction cards and point at an actor tagged `Goal.` plus the card's number; its test hasn't run in Unreal.
- Restarting at the checkpoint isn't built.

## The docks gates and checkpoints
`MC_GB_DocksGates`, 23 boxes, in `LVL_MV_GB_DocksGates`, a copy of the yard with a Gate 1 at the start and a Gate 2 past Lu's gate. **Passed in Unreal on Dec 24**, 14 of 14 quiet and 14 of 14 loud. One run with simulated keys took 56 seconds from Gate 1 to the way out and nobody got stuck; Lu was seen, so it ended loud. Nobody has played it by hand.

- It takes over what `BP_MV_GB_Logic` decides today: Gate 1 opens as the player arrives, Lu's gate 4 seconds after Lu clips on, Gate 2 falls as the player arrives. Reaching a later gate early does nothing.
- The last checkpoint is one number, `Docks.Checkpoint`: 1 at Gate 1, 2 past Lu's gate, 3 at Gate 2.
- `BP_MV_GB_GateOpener` opens a gate when its fact is set. It finds the pieces by the tags the docks already use, so the same openers should work there.
- Ray's scene has its place in the chart, between reaching Gate 2 and the gate falling.

### On the real docks gates
**In the docks from Dec 24 to Dec 25,** until the chart with Lu's gate took its place (next section). It went in after a trial that passed and Jordan's yes. In Diversion as commit 103.

- After the switch: the chart's test 12 of 12, docks 7 of 7, crew hide 7 of 7, first guard 9 of 9.
- With the W key it takes 36 seconds from the landing to the truck lot, up the steps and along the quay. Gate 1 then opened and set checkpoint 1. The straight walk that got stuck in the trial had hit the invisible edge that keeps the player on the landing float.
- Lu fell 80 m behind on that walk, because of how Lu picks a spot to follow to beside the quay edge: [[Docks greybox build]].
- The linked prologue passed 35 of 35 on the switched gates, past Gate 2 and through the restart after all three go down.
- To undo it: `docks_switch.back()` in `DocksGatesSwitch`, but undo Lu's gate first. Copies of both levels are in `Saved/Backups/DocksGatesSwitch_20261224_205431`.

**The trial:**

- The scripted walk passed 6 of 6 on the docks as they are and 12 of 12 with the chart. With the chart in, the docks' own tests still passed: docks 7 of 7, crew hide 7 of 7, first guard 9 of 9.
- With simulated keys it worked from the truck lot to past Gate 2, and the crew stopped 3 m behind Lu.
- After all three went down, the level restarted, both gates were shut and Gate 1 opened again.
- **Not tested:** a person playing it.
- Its goals show as plain test text until our on-screen display is in the docks.

`MC_GB_DocksTrial`, 17 boxes, in a small sublevel of ours, `LVL_MV_GB_DocksTrial`. The docks no longer load it. It stays on disk for the undo.

- Each gate has a flow of its own, so Gate 1 and Gate 2 open where they do today, in whatever order the player gets there.
- `BP_MV_GB_Logic` stays for one thing, falling in the water and coming back at the last checkpoint. Its two gate triggers lose their tags, so it no longer opens gates.
- In this version Lu's gate was still opened by `BP_MV_GB_Caller`.
- **Restarts today:** when all three are down, the whole level starts again, and the chart starts with it. Starting again at the last gate is approved but exists only in the in-game screens test level. With a chart, that restart also has to put the chart at the right step, which waits for Tony's answer.

### Lu's gate and the goals
**In the docks and saved since Dec 25,** after a trial that passed and Jordan's yes. Not in Diversion yet. `MC_GB_Docks`, 21 boxes, in `LVL_MV_GB_DocksMission`, does everything `MC_GB_DocksTrial` did and took its place.

- When Lu has held L for 4 seconds, `BP_MV_GB_Caller` sets the fact `Docks.LuGate.Hacked` and the chart opens the gate. The Caller got one Name for this, `HackedFact`; left empty, it works as before.
- Five goals, one at a time: get to Gate 1, get Lu to the box, swap to Lu and open the gate, go through, get to Gate 2. They show as plain test text.
- On the saved docks the scripted walk passed 17 of 17, and docks 7, crew hide 7, first guard 9, yard 5 and Lu's box 7 all still passed. The linked prologue passed 63 of 63.
- With simulated keys: Gabe holding L does nothing, Lu letting go after 2 seconds leaves it shut, and it opens at 3.9 seconds. Wren and Gabe follow through.
- After all three go down, both gates are shut, the first goal is back and Lu can open the gate again.
- The gate's slide sound plays. **Not tested:** a person playing it.
- To undo it: `lugate_switch.back()` in `DocksLuGateSwitch`. Copies are in `Saved/Backups/DocksLuGateSwitch_20261225_085905`.
- When restarting at a checkpoint exists, the chart also has to set the Caller's `GateOpen`, or the box still acts as if the gate were shut.

## Joining Ray's scene and the truck
**Both passed in Unreal on Dec 25, by themselves and with simulated keys.** Nobody has played them by hand. They run inside `LVL_MV_GB_RayScene`, in memory only, because the scenes' shots are bound to the people in that level.

- `MC_GB_DocksRay`: reaching Gate 2 plays `MC_GB_RayGate2` as a subgraph. The gate opens and checkpoint 3 is set at the kick. If the scene ends any other way, the docks' chart opens the gate.
- `MC_GB_DocksTruck` adds the trucks: a goal to find them, then `MC_GB_Truck`. After it the docks' chart still listens for alarms.
- Results: Ray's join 26 of 26, and 20 of 20 with skipping. With the truck, every case in three runs, both answers and skipping.
- Going back to the gate doesn't start Ray's scene again. Wren and Lu follow after it.
- **Ray doesn't lead yet.** Ray walks at about 1.7 m a second and a jogging Gabe passes within seconds, reaching the trucks in about 40 seconds when Ray is halfway. The scene then puts Ray on the mark behind the cut, so nobody sees the jump. The pace is for Jordan to judge.
- Putting either in the real docks waits for Jordan's yes to [[Docks story moments: Ray's gate and the truck]]. Ray and Duff have to be placed there and the sequences made again for the docks' own people.
- Any scene with the crew in it needs one `BP_MV_GB_SceneQuiet` in the level. Without it the companion logic turns Wren and Lu during the scene.

## Joining the last run
**Passed in Unreal on Dec 25:** 20 of 20 for the last run started from the docks' chart, 5 of 5 for the handover from the truck, and once with simulated keys. Nobody has played it by hand. `MC_GB_DocksStory`, 41 boxes since its second version, runs the docks from Gate 1 to the boat. Outside Unreal it passed 1,179 plays with the last run's chart inside it. The test uses two of our test levels, in memory only, because no level holds the whole story yet.

- When the truck's scene is over, `Docks.Checkpoint` becomes 4 and `MC_GB_LastRun` plays as a subgraph. An alarm raised earlier in the docks makes it the loud version.
- **Starting late.** After a restart in the last run, the chart skips Ray and the truck. `LastRun.FromCheckpoint` or `Docks.StartAt.LastRun` tells it to. It then sets what must already be true (gates open, the truck over) and goes on. The same way could serve the other checkpoints, unless Tony suggests a better one.
- Walking back to Gate 1 or Gate 2 can no longer lower the checkpoint or start Ray's scene again.
- **Second version, passed on Dec 25** (20 of 20 and 5 of 5): a late start no longer flashes the docks' earlier goals, and the chart sets `LastRun.Cue` after checkpoint 4. `BP_MV_GB_LastRun` waits for that when its `WaitForDocks` is on. The last run's goal cards are now 21 and 22.
- With the stand-in acting in, two checks of the older scene test fail and should: "every body faces the way the board has it" and "nobody crouches or floats". Ray turns about 62 degrees to hang up the phone in GT2_060, Ray sits and Wren kneels. That is the acting, not the chart.
- **Who restarts the level:** the crew manager does when everybody is down, not `BP_MV_GB_Logic` (corrected Dec 31). In the last run `BP_MV_GB_LastRun` hears it and reopens the level first, so the player starts at the cab or the last checkpoint. Its test in the real docks checks that it is first.

## What the owning builds flagged (Dec 24)
Read from our Blueprints and the plugin's manual, not tried in Unreal.

- **Restarts.** Our alarm and stage facts only ever turn on. A restart at a checkpoint has to clear or set them again, and start the chart from the right stage.
- **Docks yard.** Shooting a guard or a worker's phone call raises no alarm fact, so a chart calls it quiet until somebody is sure of the player. In the docks the alarm facts have other names, and the caller's own gate control has to be switched off.
- **The alarm clock** in [[Demo plan: More guards on the alarm (Dec 24)]] has to share one "went loud" with the chart. Agreed between the two builds: only the chart sets `GB.Docks.WentLoud`. Since the extra guards were saved in the docks (Dec 25), the chart listens to one reported alarm, `GB.Docks.AlarmReported`, instead of each guard's own alarm, so taking him down in time stays quiet. The extra guards arriving sets `GB.Docks.MoreGuardsCame`. A full restart clears both.
- **Ray's scene.** Doors and the case must report a use. Swapping a shut door for an open one needs a small opener of ours, or visibility tracks. There is no order for a character to follow the player.
- **Last run.** Its chart, `MC_GB_LastRun`, passed in Unreal on Dec 25, 29 of 29: [[Docks last run: truck to boat]]. More guards can arrive before the pinned moment ends, so the chart runs the two side by side.

## What Tony's video shows
Tony's walkthrough of Dec 23, "MegaVan Coversation system and cinematic prototype", read from its transcript, with the pitch's chart files and `CONVERSATIONS.md` in the Unreal project. It backs up the split above. For Ray's scene and any later conversation:

- **One chart, one sequence per beat.** The replies loop back to the wheel, and the chart marks the questions already asked.
- **The wheel** sits over a 45-frame idle loop. The loop plays to its end before the answer starts, so a longer loop means dead air.
- **Layers.** Faces, voices and subtitles stay on the beat's top sequence, so a line can run over a cut. Body animation and cameras stay inside each shot. Shots that share a camera change together.
- **Changed lines** go back into the timeline where the old ones were. A person fixes any overlaps, not a script.
- **Background people** run on a side chart, as Carrick does with his stand points, until a fact calls them into the scene. Dock workers can work the same way.
- **If a speaker dies,** the scene ends.
- **When the pitch ends,** `Conversation.Active` goes false. `Story.took_declans_job` says the job was taken.

## Rules while moving
- Never edit Tony's assets or the plugin. A gap goes in `MISSIONCHARTS_REQUESTS.md`.
- No new step lists or trigger logic in our own Blueprints. New story steps start as a chart.
- Each piece moves in a test level first. The old version stays until the chart version passes the same test.
- **Hold E clashes with the crew command wheel.** The wheel opens on the same key and slows time to a fifth. If a scene takes the controls away before E comes up, the game stays slow (found in the story moments test, Dec 24). A spot the player uses with E has to shut the wheel while E is held there: call `CloseCmd` with false on the player's `BPC_Megavan_CrewCommand`, which gives no order. Tests should press the real key and check that time runs at normal speed when the scene starts and ends. The docks yard, docks gates and docks trial charts don't use E.
- **Invisible zones must let bullets through.** A new trigger volume, and the chart's own volume, blocks the project's Weapon channel, so every shot stops there. Found on Dec 25 in the last run's test level, where a goblin fired 20 rounds and hit nothing, and fixed there by setting Weapon to Ignore. The zones still notice the player. `chart_tools.py` now does this for every zone it casts. **The real docks had the same fault, older than the charts, and it is fixed since Dec 25** on Jordan's yes: 17 boxes, saved in `LVL_MV_Prologue_Docks_Gameplay` and `LVL_MV_GB_DocksTrial`. Through `GB_CP2_Trigger`, a slanted strip about 4 m thick and 92 m long across the yard, 0 of 5 pistol shots landed before and 5 of 5 after. The docks' tests still pass, falling in the water included. Copies are in `Saved/Backups/DocksBullets_20261225_084359`. In Unreal's Python the channel is called `ECC_WEAPON`. The one small box in Ray's test level is fixed too.
- New charts go in the mission folder from [[TDD: Where things live in the Unreal project]] once they leave the test level.

## Questions for Tony
1. Facts end when Open Level changes maps. Will the plugin carry them over, or should we? (We'll use a level chart per map, as Tony's pitch test does.)
2. How should a restart at a checkpoint work, since a chart starts from the top?
3. Is Show Instructions meant for the player's goals?
4. Carrick's routine is a subgraph. Should guard patrols work that way too, or keep driving the guard brain directly?
5. In the real pier level, should the pitch start as soon as the game opens, or on a cue?

## Files
`/mnt/project-files/mission-charts/docks-yard/`: `YardMission.zip` with its README, `results/`, `YardGate.zip` (the way through the gate), and `sim_yard.py`, which plays the chart outside Unreal. `/mnt/project-files/mission-charts/docks-gates/`: `DocksGatesChart.zip`, its results and `sim_docks.py`. `/mnt/project-files/mission-charts/docks-trial/`: `DocksChartTrial.zip`, its results and `sim_trial.py`. `/mnt/project-files/mission-charts/docks-switch/`: `DocksGatesSwitch.zip`, which makes the trial permanent and can undo it. `docks-lugate/` and `docks-lugate-switch/`: Lu's gate, its results, and the package that made it permanent. `docks-ray-join/`, `docks-truck-join/` and `docks-lastrun-join/`: the joins, each with a script that plays the chart outside Unreal. `chart_tools.py` turns a chart written as plain data into a mission chart, for any later chart.
