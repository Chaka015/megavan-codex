---
title: "Moving our missions onto Tony's architecture"
type: "build"
canon: "Proposed"
summary: "What runs each piece of the prologue today, Tony's mission charts or our own Blueprints, how each piece moves onto the charts, in what order, and what stays ours."
aliases: ["MissionCharts move-over", "Missions on MissionCharts", "Tony's architecture"]
tags: ["production", "gameplay", "missioncharts", "prologue", "unreal"]
fields: {"area": "Whole prologue", "level": "First test: LVL_MV_GB_YardMission", "status": "First move written, not run in Unreal yet", "lead": "Gameplay Lead", "updated": "2026-12-24"}
related: ["Gameplay systems: MissionCharts first", "Prologue link: pier to boat in one Play", "Conversation player build", "TDD: Where things live in the Unreal project"]
unreal: {"level": "LVL_MV_GB_YardMission", "assets": ["/Game/Megavan/Greybox/Mission"]}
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
| Docks gates and checkpoints | `BP_MV_GB_Logic` with trigger boxes | No, and it shares no facts |
| Docks stealth | Our camera, guard, light and caller Blueprints | They report alarms as facts. No chart listens |
| Ray's scene and the truck (test) | `BP_MV_GB_Moment`, a step list of ours | No. It does a chart's job |
| Last run (test) | `BP_MV_GB_Getaway` | No. It reads and sets facts |
| Linked playthrough (test) | `BP_MV_PT_GameMode`, a step list of ours | No. It does a level chart's job |
| Goals on screen | Nothing | Tony's Show Instructions box looks like the fit |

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

## What stays ours
Guards, cameras, searchlights, callers and workers; the gate doors and the paths through them; the boss light and the chasers; the on-screen display; the trucks and the boat. Each keeps its own behaviour and gets at most a fact or a use to report.

Not decided: whether our guards should become charts like Tony's stealth example, or keep driving Tony's guard brain directly.

## The first move
`MC_GB_DocksYard`, 15 boxes, in a copy of the yard with Lu's box. It waits for Gabe to reach the box, for Lu to clip on, opens the gate through a fact, and sets `Docks.Checkpoint.Yard`. Beside that it listens to the alarms our cameras, guards and light already raise, and sets `GB.Docks.WentLoud`. One node is added to our own `BP_MV_GB_Box`.

**Not run in Unreal yet.** The chart passed eight plays outside Unreal with stand-ins. The goals show as plain test text, and restarting at the checkpoint isn't built.

## What the owning builds flagged (Dec 24)
Read from our Blueprints and the plugin's manual, not tried in Unreal.

- **Restarts.** Our alarm and stage facts only ever turn on. A restart at a checkpoint has to clear or set them again, and start the chart from the right stage.
- **Docks yard.** Shooting a guard or a worker's phone call raises no alarm fact, so a chart calls it quiet until somebody is sure of the player. In the docks the alarm facts have other names, and the caller's own gate control has to be switched off.
- **The alarm clock** in [[Demo plan: More guards on the alarm (Dec 24)]] has to share one "went loud" with the chart.
- **Ray's scene.** Doors and the case must report a use. Swapping a shut door for an open one needs a small opener of ours, or visibility tracks. There is no order for a character to follow the player.
- **Last run.** Its stage facts (`GB.Getaway.*`) are written. More guards can arrive before the pinned moment ends, so a chart can't wait for the two in order.

## Rules while moving
- Never edit Tony's assets or the plugin. A gap goes in `MISSIONCHARTS_REQUESTS.md`.
- No new step lists or trigger logic in our own Blueprints. New story steps start as a chart.
- Each piece moves in a test level first. The old version stays until the chart version passes the same test.
- New charts go in the mission folder from [[TDD: Where things live in the Unreal project]] once they leave the test level.

## Questions for Tony
1. One level chart per map, joined with Open Level?
2. Facts end with the level. Will the plugin carry them over, or should we?
3. How should a restart at a checkpoint work, since a chart starts from the top?
4. Is Show Instructions meant for the player's goals?
5. Should our guards take their orders from charts?
6. What starts the pitch in the real pier level, and which fact says it's over?

## Files
`/mnt/project-files/mission-charts/docks-yard/`: `YardMission.zip` with its README, and `sim_yard.py`, which plays the chart outside Unreal.
