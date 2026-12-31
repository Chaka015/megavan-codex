---
title: "Moving the docks test work into the docks"
type: "build"
canon: "Proposed"
summary: "What still exists only in docks test levels, what is ready for the real docks, and the order it goes in. Jordan opened the real docks for this on Dec 31."
aliases: ["Docks merge", "Docks move-in order", "Docks side levels"]
tags: ["production", "gameplay", "docks", "prologue"]
fields: {"area": "Docks", "level": "LVL_MV_Prologue_Docks", "status": "Everything up to step 6 is packed. Nothing has run in the real docks yet", "lead": "Gameplay Lead", "updated": "2026-12-31"}
related: ["Docks goals test: the walk and Gate 1", "Docks security test area", "Docks story moments: Ray's gate and the truck", "Docks last run: truck to boat", "TDD: Two people in one level"]
decisions: [{"date": "2026-12-31", "text": "All the docks work goes into the real docks level, if and when it makes sense for each piece. Claude can work in the docks level.", "quote": "i'd like all the docks work to be in the docks.", "by": "Jordan"}]
---
Jordan, Dec 31: "i'd like all the docks work to be in the docks", "you can work on the docks level. zero reason why not", and "if and when it makes sense". This replaces the older notes on other pages that a piece needs its own yes before it goes in the real docks. The order below is Claude's. Diversion commits still need a yes each time.

Read from the Codex pages and the working notes, not from a fresh look in the editor.

## The order

| Step | What goes in | Where it is now | State |
|---|---|---|---|
| 1 | Truck entrance: road, truck places, paving, parked cars, lit sign | `LVL_MV_GB_DocksGoals` | Tests passed there; being packed. Jordan hasn't walked it |
| 2 | Security: guards who shout first, last-seen shadow, takedown on the worker, intercom, the new sound cues | `LVL_MV_GB_Security` | Tests passed, Jordan has played the level. The 45-second calm clock follows once it has passed there |
| 3 | The front: goals from the landing to Lu's gate, the Gate 1 cutscene, the working orcs, the loud way through Gate 1 | `LVL_MV_GB_DocksGoals` | Tests passed. Jordan played it before the cutscene was in |
| 4 | Wren's rooftop shot and full focus when aiming | `LVL_MV_GB_DocksGoals` | Tests passed. Jordan hasn't said how it plays |
| 5 | Footsteps and cloth | `LVL_MV_GB_Footsteps` | Tests passed with placeholder sounds nobody has judged by ear |
| 6 | The back half: Ray at Gate 2, the truck, the boss light at work, the last run to the boat | `LVL_MV_GB_RayScene`, `LVL_MV_GB_LastRun` | Plays in its own levels. The scenes must be rebuilt for the docks' people and places first |
| 7 | Guards that shoot | `LVL_MV_GB_GuardFire`, bay 9 | Works. Waits for a limit on sprint, which is Jordan's to choose |

Steps 1 and 2 don't touch the mission chart, so they go first. Step 1 comes before step 3 because the walk's goals and markers have to line up with the new road. Step 6 is the biggest.

## Stays out for now
- **The camera freeze and the generator:** Jordan plays them on the browser page first ([[Demo plan: The generator before Gate 2]]). Lu's access box is planned for the docks separately.
- **Room for subtitles in the hack, with the higher tuning bar:** waits for Jordan's answer on bay 8.
- **Test tools and replaced versions:** the boards and keys of the security test area, the older single-device levels, the first camera freeze in `LVL_MV_GB_LuBox`, and `BP_MV_GB_MoreSounds`, which the new sound cues replace.

## Rules for every step
1. Look for newer work from Tony first, and stop if Tony has a docks file. Never overwrite Tony's work.
2. Keep a copy of every level and Blueprint the step changes, and have an undo.
3. Change the real sublevels piece by piece. Never copy a test level's sublevel over a real one: the test copy's stealth sublevel is older than the docks'.
4. New things go in a sublevel for their job, so the main level changes as little as possible.
5. New trigger and chart zones must ignore the Weapon channel, or bullets stop in them.
6. The Gate 1 stairs fix lives in the navigation of `LVL_MV_Prologue_Docks_Gameplay`. Any step that rebuilds navigation runs the stairs test before it saves, and saves that level too. Steps 1 to 5 plan no rebuild; the last run in step 6 needs one.
7. One chart runs the docks. The front goes into `MC_GB_Docks` at step 3, and the back half joins it at step 6.
8. The warp and skip keys change in the same Unreal turn as steps 3 and 6. At step 6 the linked prologue also stops playing its own headlights film and opening the two separate levels, or those parts play twice.
9. Run the docks tests and take one frame reading after each step, before the next starts. The last reading was about 18.5 ms; 60 frames a second needs 16.7.
10. Reload and check that the change is still there.
11. Undo the newest step first. Step 3's undo puts whole files back, so it would also remove what later steps saved in them.
12. From step 3 on, use the docks tests that come with it. The older ones expect Gate 1 to open when you walk up to it.

## The packages
All in `/mnt/project-files/`, tested outside Unreal only.

| Step | Package | Its own sublevel |
|---|---|---|
| 1 | `docks-kit/entrance-layout/DocksEntranceReal_for_Unreal.zip` | `LVL_MV_Prologue_Docks_Entrance` |
| 2 | `docks-sound/security/docks/GBSoundCuesDocks.zip`, then `docks-stealth/DocksSecurity.zip` | None |
| 3 | `docks-goals/front/DocksFront.zip`, then `docks-warps/DocksKeys.zip` | `LVL_MV_GB_DocksGoals_Orcs`, shared with the test copy, so don't delete it with the copy |
| 4 | `docks-size/docks-real/DocksWren.zip` | None |
| 5 | `footsteps/FootstepsDocks.zip`, at any point | `LVL_MV_Prologue_Docks_Footsteps` |
| 6 | `mission-charts/docks-story/scenes/DocksStoryScenes.zip`, `boat-getaway/LastRunReal.zip`, then `mission-charts/docks-story/DocksBackHalf.zip` with `prologue-chain/DocksToBoat.zip` | A story sublevel and `LVL_MV_Prologue_Docks_LastRun` |

## Known before it goes in
- If all three go down, the docks start again from the landing, and the Gate 1 cutscene plays again (X skips it). Restarting partway waits for Tony's answer.
- In the last run, the goblin who cuts you off and the boss light calling both goblins are on, each with a switch. Both are Claude's proposals.
- The bigger, slower boss light Jordan asked for is in the package but off: outside Unreal it held a sprinting player about a third as long as today's, which makes the quay easier.

One file per actor ([[TDD: Two people in one level]]) is being tried on a copy. If it works and Jordan says yes, the switch happens between two steps, never during one.
