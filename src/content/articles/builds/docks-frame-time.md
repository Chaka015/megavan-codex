---
title: "Docks frame time"
type: "build"
canon: "Draft"
summary: "Why the docks level runs slowly: people cost the most, about a third of the time is the editor itself, and lights hardly matter. Two fixes saved, Dec 24 and Dec 26. Most of the late Dec 26 slowdown looks like the editor's own windows, not the game."
aliases: ["Docks performance", "Docks frame rate"]
tags: ["production", "docks", "performance"]
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "Both fixes saved; the late Dec 26 slowdown looks like the Play window, one check to go", "lead": "Gameplay Lead, Environment Art Lead", "updated": "2026-12-27"}
related: ["Docks greybox build", "Docks stealth test build"]
decisions: [{"date": "2026-12-26", "text": "Save the resting guards in the docks: people nobody can see, or who are far off, stop animating.", "quote": "Yes, save it"}]
---
## Now
**Measured slower since Dec 26, and most of that looks like the editor, not the game.** Both fixes are in the docks. Standing still in the editor at Medium, middle frame:

| Place | Dec 24, after the first fix | Dec 26 just after midnight, second fix on trial | Dec 26 late evening, both saved |
|---|---|---|---|
| The truck lot | 18.1 ms | 18.8 ms | 23.2 ms |
| The yard from Gate 1 | 18.1 ms | 16.5 ms | 22.0 ms |
| The long leg past Gate 2 | 18.5 ms | 15.7 ms | 21.6 ms |

Comparing two recordings of the long leg, from just after midnight on Dec 26 and from late that evening, the frame grew by 4.9 ms:

| What grew | By about | Why |
|---|---|---|
| The editor's own windows | 3.2 ms | In the first recording Play ran inside the level view. In the second it ran in a window of its own, so the editor drew three windows a frame instead of two. |
| The game | 1.3 ms | The warp keys redrawing their list every frame (0.5), Tony's HeadLook (0.3), and small amounts elsewhere |
| Unreal's core | 0.4 ms | Not known |

That the Play window causes the first row is a reading of the recordings, not yet tested. `DocksPerf_job7.zip` tests it by playing the same level both ways.

Switching pieces off by turns in the same Play (Dec 26, two places) agrees with the rest:

| Switched off | Saves |
|---|---|
| Warp keys (a test tool, not in the game) | 0.8 ms |
| Our on-screen display | 0.7 to 1.0 ms |
| HeadLook's parts | 0.3 ms |
| The dwarf's additions | 0.1 to 0.4 ms |
| Lu's hack | nothing measurable |
| Everything of ours | 1.9 to 2.0 ms |

A fresh editor start changed it by 1 ms at most, half resolution by nothing, and the quality settings are the same as on Dec 24.

60 frames a second needs 16.7. The graphics card needs only 4.4 to 4.7 ms, so the limit is the processor.

## What each thing costs
Measured Dec 24, before the fix:

| Switched off in Play | Saves |
|---|---|
| Everyone but the crew, frozen | 5 to 6 ms |
| Only people nobody can see, frozen | 4.4 to 5.1 ms |
| People over 60 m from the route, frozen | 0.5 to 1.5 ms |
| Our searchlights, cameras and patrols | under 0.5 ms |
| Hair, lamp shadows, all shadows, half resolution, each | 1 ms or less |

The frame time drifts by up to 1 ms on its own.

## What costs the time
- **Seven hidden cutscene doubles.** `Shot05_Gabe`, `_Wren`, `_Lu` and `Shot08_Gabe`, `_Wren`, `_Lu`, `_Ray` can't be seen in Play, but hiding a person doesn't stop them: they animate and move as if they were playing. Moving them out of Play saved 1.7 to 2.5 ms.
- **Eight live guards and workers**, about 4 ms together with the profiler running, whether you see them or not.
- **The editor itself, about 6 ms** in the yard: 4.5 drawing its windows and 1.9 on a Mass Entity editor tool. The game on its own should be that much faster. Not checked yet by running it without the editor.
- **One long stutter about once a minute**, 80 to 85 ms, is Unreal clearing unused memory. 14 ms of that is the editor's Python. These are the 75 ms frames the second level review found.

## First fix: the doubles (saved Dec 24)
The seven doubles moved to a sublevel, `LVL_MV_Prologue_Docks_ShotCast`, that Play doesn't load. In the editor they stay where they were, for Jordan to restage. A cutscene that needs them has to load that sublevel first. All docks tests and the linked prologue passed afterwards.

## Second fix: people rest while nobody can tell (saved Dec 26)
`BP_MV_GB_Rest`, one in the docks, turns updates off and on in Play. Nothing of Tony's is edited. Jordan said "Yes, save it" on Dec 26, and it is saved in the docks as `GB_Rest`.

In the trial, switched off and on by turns, five times each, middle frame in the editor:

| Place | Off | On | Saves |
|---|---|---|---|
| The truck lot | 21.3 ms | 18.8 ms | 2.5 ms, but this spot was noisy |
| The yard from Gate 1 | 17.7 ms | 16.5 ms | 1.2 ms |
| The long leg past Gate 2 | 17.3 ms | 15.7 ms | 1.6 ms |

With it on, 26 to 30 people were resting. The resting test passed 14 of 14, docks 7 of 7, crew hide 7 of 7, first guard 9 of 9 and alarm guards 15 of 15. The dwarf and Guard Shot noticed Gabe in 0.9 seconds with it on or off. A resting guard out of view, 23 m from the camera, woke at once and came when the dwarf was shot. A placed guard at 45 m and the dwarf at 5 m look the same in both states. Guard Two's pictures don't show it, because he was awake in both.

After saving, the same measurement gave 1.4 ms in the lot, 1.8 in the yard and 1.9 on the long leg. All docks tests and the linked prologue passed.

What rests, with savings from the Dec 24 trial of the separate parts:

| What rests | When | Saved on Dec 24 |
|---|---|---|
| The body meshes of about 22 placed guards nobody drives | over 40 m away, or out of view beyond 20 m | 0.5 to 0.9 ms |
| The cameras inside our eight guards and workers | while the man is calm | 0.4 to 0.6 ms |
| The MetaHuman those eight wear | out of view beyond 20 m | 0.3 to 0.5 ms, 1.8 on the long leg |
| The hidden men under the dwarf and the three orc workers | whenever they are calm, near or far | not measured separately |

The dwarf's and the workers' finished bodies never rest. The two alarm guards are left out, because `BP_MV_GB_MoreGuards` puts them to sleep and wakes them itself.

A guard's own mesh, brain, senses, walking and sounds never rest. One who notices something, is down, or has a gun in hand has everything on. Freezing all eight completely would save about 3.3 ms, so that is the most there is to win from them.

## Still open
- Whether playing inside the level view brings back the 3 ms.
- Cheaper warp keys and display: the list redraws only when it changes, and the display stops searching the level for a pinned spot when there is no lane guard. Written and checked outside Unreal, not in the project yet.
- The slow patch seen once on the long leg after the first fix, one frame in twenty at 85 ms, didn't come back in a three-minute recording on Dec 26. The only two frames over 40 ms were single ones of about 74 ms; the recording has the memory clearing for one of them. The cause of the first patch was never found.
- How fast the game runs without the editor around it.

## Gotchas
- Take every frame reading with the same kind of Play and the same editor windows open. Readings from different days may not compare otherwise.
- A guard knocked out near the dwarf gets woken by him within two seconds, as he should in the game. A test that knocks someone out has to keep the others busy first.
- Hidden in game doesn't mean free. A hidden character still animates, moves and thinks.
- Don't set "only animate when seen" on Tony's characters. The visible MetaHuman copies its pose from a hidden mesh, `RetargetProxy`, which is never seen, so it would stop for good.
- In Python, `set_editor_property` on a person in Play rebuilds them, and guards lose their brain. Pass `PropertyAccessChangeNotifyMode.NEVER`.
- A trace that starts before Play also shows frames of 80 to 260 ms. That is the editor opening the Play window, not the game.
- Old searchlights that are hidden keep turning, but resting them saved nothing we could measure.
- When actors move between maps, a camera's editor helper parts (`BillboardComponent`, `CameraProxyMeshComponent`, `DrawFrustumComponent`) get new numbers. That is harmless.

## Files
Project files `docks-perf/`: `DocksPerf_job1.zip` (measuring), `DocksPerf_job2b.zip` (the first fix), `DocksPerf_job4.zip` (the trial of the second), `DocksPerf_job5.zip` (saved the second), `DocksPerf_job6.zip` (measured the new slowdown), `DocksPerf_job7.zip` (the Play window, and two small savings), and `results1/`, `results2/`, `results4/`, `results5/`, `results6/`. The docks map from before the first fix is on Jordan's PC in `Saved/Backups/DocksDoubles_20261224_181914`, and from before the second in `Saved/Backups/DocksRest_20261226_231120`.
