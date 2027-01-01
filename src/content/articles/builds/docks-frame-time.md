---
title: "Docks frame time"
type: "build"
canon: "Draft"
summary: "How fast the docks run. Started as a game, without the editor, standing still takes 13 to 16 ms a frame, so 60 frames a second or better at Medium on Jordan's PC. With guards after you it is 17 to 18, partly our own test labels. The editor shows about 9 ms more. Five fixes saved, Dec 24 to Jan 1."
aliases: ["Docks performance", "Docks frame rate"]
tags: ["production", "docks", "performance"]
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "Five fixes saved. As a game 13 to 16 ms standing still, 17 to 18 with guards alerted; 60 frames a second needs 16.7", "lead": "Gameplay Lead, Environment Art Lead", "updated": "2027-01-01"}
related: ["Docks greybox build", "Docks stealth test build"]
decisions: [{"date": "2026-12-26", "text": "Save the resting guards in the docks: people nobody can see, or who are far off, stop animating.", "quote": "Yes, save it"}]
---
## Now
**Standing still, the docks reach 60 frames a second as a game. With guards after you they fall just short.** 60 needs 16.7 ms. Measured Jan 1 with the level started as a game (`-game`, not packaged), Medium, on Jordan's PC, one run, with the screen locked and our test tools still on:

| Place | Middle frame | Slowest 1 in 20 |
|---|---|---|
| The landing | 13.3 ms | 15.6 ms |
| The top of Gate 1's stairs | 15.6 ms | 18.3 ms |
| The truck lot | 15.2 ms | 18.6 ms |
| The yard from Gate 1 | 15.9 ms | 20.4 ms |
| The long leg past Gate 2 | 13.1 ms | 15.6 ms |
| A guard raises the alarm, first 10 seconds | 16.8 ms | 20.1 ms |
| The next 15 seconds, six guards busy | 18.3 ms | 21.3 ms |

In the editor the landing took 22.3 ms in the same hour, so about 9 ms of what the editor shows is the editor itself.

**What grows when guards come.** Against the truck lot the game's part of the frame is 2.1 ms longer. Most of it is on the screen: drawing words and markers 1.25 ms, the display working them out 0.6, and the test labels over the guards 0.6. The labels are editor-only and also take part of the drawing. All test tools together cost 0.8 ms at the stairs with nobody alerted, so a fight without them is probably near 16.7. That isn't measured.

**The long single frames.**
- **About once a minute, one frame of 42 to 49 ms.** Unreal clears unused memory every 61 seconds. In the one we recorded (48 ms) that took 34 ms: 18 checking what is still in use, 10.5 the editor's Python, which players don't have, and the rest smaller steps. The long frames at the stairs, in the yard and at the alarm fall on the same 61 second beat. They weren't recorded themselves.
- **The 64 ms frame at the alarm was almost certainly our own test.** It took a screenshot at that moment, and a recorded screenshot in the truck lot cost 109 ms. Eight seconds of recording with guards still alerted had nothing over 32 ms.
- **No safe fix for the first one now.** Unreal can spread the work over many frames, but [Epic calls that experimental](https://dev.epicgames.com/documentation/en-us/unreal-engine/incremental-garbage-collection-in-unreal-engine) and not fully thread-safe, and advises against it outside single-threaded builds. Measure it in a packaged build first: that has no Python and fewer objects to check.

**The coats move.** Gabe's coat swings and trails as he runs, in the game's pictures, and the recording shows both coats' cloth worked out every frame. The game's log still says 38 times that setup nodes are missing for the coats and the hair (`Missing registered node type`). Epic's pages don't explain the message; our reading is that those nodes only build the coat. Check a packaged build too.

### In the editor
**About 24 to 27 ms a frame, with Play inside the level view.** It was about 18.5 on Dec 27; the rest came with the docks work moved in on Dec 31. Measured Jan 1, standing still at Medium, middle frame, before the fourth fix:

| Place | Frame | The fourth fix saves |
|---|---|---|
| The top of Gate 1's stairs | about 25 ms | 0.6 ms |
| The truck lot, looking to Gate 1 | 26.4 ms | 0.7 ms |
| The yard from Gate 1 | 26.9 ms | 1.2 ms |
| The long leg past Gate 2 | 24.1 ms | 0.4 ms |

The readings jump by up to 1 ms, so the savings are rough. The third level review read 32 to 36 ms on the walk in, in the truck lot and at the bronze. Those places aren't slower: standing still they take 24.5 to 29 ms. Everybody but the crew costs 4.3 to 5.0 ms there, the crew 2.2 to 3.1, all shadows up to 1.6, the display 0.1 to 1.7, and half resolution saves nothing.

**What it goes on, at the top of the stairs** (each piece frozen for a moment, Jan 1):

| Frozen | Saves |
|---|---|
| The stealth level: guards, workers, cameras | 5.0 ms |
| Everybody but the crew | 4.7 ms |
| The crew | 2.8 ms |
| The docks mission level: charts, display, labels | 1.3 ms |
| The docks map itself | 1.0 ms |
| The story level | 0.8 ms |
| Drawing the on-screen display | 0.4 ms |
| The orcs at the container, and the sound level | 0.3 and 0.2 ms |

These overlap, so they don't add up. A detailed recording of the same spot also shows one mission chart at about 1.2 ms a frame, and each search of the whole level for a tag at about 0.5 ms. The test labels over the guards cost about 0.5 ms while they are on. They are editor-only, and the = key turns them off.

## Dec 27, before everything moved in
About 18.5 ms a frame, with Play inside the level view. The graphics card needs only 4.4 to 4.7 ms, so the limit is the processor. Measured Dec 27, standing still in the editor at Medium, middle frame:

| Place | Own window (two runs) | Inside the level view (two runs) | Level view, third fix in (one run) |
|---|---|---|---|
| The truck lot | 22.0, 22.5 ms | 19.4, 19.7 ms | 18.5 ms |
| The yard from Gate 1 | 23.1, 21.9 ms | 19.2, 19.8 ms | 18.4 ms |
| The long leg past Gate 2 | 21.9, 21.4 ms | 18.7, 19.2 ms | 18.2 ms |

**The kind of Play changes the reading by about 3 ms.** Jordan's Play menu is set to New Editor Window, so the docks run about that much slower in the editor for Jordan than in our level view readings. The level view was also smaller, 1058 x 654 against 1920 x 1082. Half resolution saved nothing in an earlier test, so size is unlikely to be the reason, but the two weren't compared at the same size.

**The game is still a little slower than early on Dec 26.** With the resting on, the same level view gave 18.8, 16.5 and 15.7 ms then. So the yard and the long leg are about 2 to 2.5 ms slower now. HeadLook, the display and the dwarf explain part of it, and readings drift by up to 1 ms. The rest isn't known.

## The slowdown measured late on Dec 26
The last column was taken with Play in its own window, the others probably inside the level view, so it looked worse than it was:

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

Playing the same level both ways on Dec 27 bore out the first row: 2.7 to 3.0 ms.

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

## Third fix: no work for nothing (saved Dec 27)
The warp keys redraw their list only when it changes. The on-screen display no longer searches the level every frame for a pinned spot when there is no lane guard. Together 0.8 to 1.1 ms less than the average of the two runs before, from one run after. Warp keys 45 of 45, display in the docks 8 of 8, display test level 5 of 5, and being pinned still works there. Only `BP_MV_GB_Warps` and `BP_MV_GB_Display` were saved. The warp keys are a test tool, so their share doesn't reach players.

## Fourth fix: slower where nobody can tell (saved Jan 1)
Three small ones, each with its own switch. No test suites were run; Jordan plays it.
- **`PaceFar`** (`BP_MV_GB_Rest`): a calm guard in view but over 20 m away has the MetaHuman he wears moved 15 times a second while he stands, and 20 while he walks beyond 40 m. Full speed when he notices something, when you aim, and in films and through cameras. Saves 0.5 ms at the stairs, 0.3 in the lot, 0.6 in the yard. On the long leg nothing measurable: the first four rounds said 0.3 ms worse, twelve more said 0.1 better.
- **`WithExtras`** (`BP_MV_GB_Rest`): the story's people with no patrol, Ray and Duff, rest like the guards, out of view and over 20 m away, never during a film. Saves 0.1 to 0.35 ms.
- **`Keep`** (`WBP_MV_GB_Screen`): the display works out each text's width once. A call takes 0.02 ms instead of 0.05, with the same widths.

The two gate guards have the same slower pace from `BP_MV_GB_GateGuards`, about 0.5 ms at the stairs.

## Fifth fix: noisy and dark places remembered (saved Jan 1)
`InLoud` and `InDark` in `BP_MV_GB_Patrol` searched the whole level for a tag on every call, and the generator asks one of them every frame. They now keep the list for 2 seconds (`BoxEvery`; 0 is the old way). Same answers both ways at 94 places. Saves 0.3 to 0.7 ms.

Tried and dropped: moving the own bodies of resting guards ten times a second saved nothing.

Left alone: the docks mission chart, `MC_GB_Docks`, costs about 1.1 ms in the editor. Updating it ten times a second would bring goals up to 0.4 s late and could hold the last picture where two films join. The lasting fix is in Tony's plugin.

## Still open
- A packaged build: the once-a-minute long frame, the coats, and a fight without the test tools.
- Slower PCs, and a real fight played by a person.
- What else made the yard and the long leg about 2 ms slower since early Dec 26.
- The slow patch seen once on the long leg after the first fix, one frame in twenty at 85 ms, didn't come back in a three-minute recording on Dec 26. The only two frames over 40 ms were single ones of about 74 ms; the recording has the memory clearing for one of them. The cause of the first patch was never found.

## Gotchas
- Judge the docks' speed as a game, not in the editor: start `UnrealEditor.exe` with the project, the map and `-game`. Python works there with `-ExecCmds="py C:/path/script.py"` (no spaces in the path), but the editor's subsystems don't.
- A screenshot costs a frame of 60 to 110 ms. Never take one inside a measurement.
- Take every frame reading with Play inside the level view (Selected Viewport) and the same editor windows open. Python's `editor_request_begin_play()` plays there; the editor's MCP tool can be told either. Python can't read which one the Play menu has.
- A guard knocked out near the dwarf gets woken by him within two seconds, as he should in the game. A test that knocks someone out has to keep the others busy first.
- Hidden in game doesn't mean free. A hidden character still animates, moves and thinks.
- Don't set "only animate when seen" on Tony's characters. The visible MetaHuman copies its pose from a hidden mesh, `RetargetProxy`, which is never seen, so it would stop for good.
- A Blueprint function's local value can't share its name with one of the Blueprint's variables.
- Never search the level by tag or class every frame. One search of the docks takes about 0.5 ms.
- In Python, `set_editor_property` on a person in Play rebuilds them, and guards lose their brain. Pass `PropertyAccessChangeNotifyMode.NEVER`.
- A trace that starts before Play also shows frames of 80 to 260 ms. That is the editor opening the Play window, not the game.
- Old searchlights that are hidden keep turning, but resting them saved nothing we could measure.
- When actors move between maps, a camera's editor helper parts (`BillboardComponent`, `CameraProxyMeshComponent`, `DrawFrustumComponent`) get new numbers. That is harmless.

## Files
Project files `docks-perf/`: `DocksPerf_job1.zip` (measuring), `DocksPerf_job2b.zip` (the first fix), `DocksPerf_job4.zip` (the trial of the second), `DocksPerf_job5.zip` (saved the second), `DocksPerf_job6.zip` (measured the new slowdown), `DocksPerf_job7.zip` (the Play window, and the third fix), `DocksPerf_job8.zip` (the fourth fix), `DocksPerf_job9.zip` (measures the walk in and the lot), `DocksPerf_job10.zip` (the fifth fix), `DocksPerf_job11.zip` (the docks as a game), `DocksPerf_job12.zip` (heavier spots and the alarm as a game), and `results1/`, `results2/`, `results4/`, `results5/`, `results6/`, `results7/`, `results8/`, `results9/`, `results10/`, `results11/`, `results12/`. The two Blueprints from before the third fix are in `Saved/Backups/DocksPerf7`. The docks map from before the first fix is on Jordan's PC in `Saved/Backups/DocksDoubles_20261224_181914`, and from before the second in `Saved/Backups/DocksRest_20261226_231120`.
