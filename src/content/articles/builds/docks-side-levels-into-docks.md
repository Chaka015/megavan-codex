---
title: "Moving the docks test work into the docks"
type: "build"
canon: "Proposed"
summary: "All the planned docks work is in the real docks since Jan 1: what went in, which test levels are now only copies, what is still out, and the rules for changing the docks."
aliases: ["Docks merge", "Docks move-in order", "Docks side levels"]
tags: ["production", "gameplay", "docks", "prologue"]
fields: {"area": "Docks", "level": "LVL_MV_Prologue_Docks", "status": "Everything planned is in and saved on Jordan's PC, except guards that shoot. In Diversion since commit 134 (Jan 2)", "lead": "Gameplay Lead", "updated": "2027-01-01"}
related: ["Docks play guide", "Docks goals test: the walk and Gate 1", "Docks security test area", "Docks story moments: Ray's gate and the truck", "Docks last run: truck to boat", "TDD: Two people in one level"]
decisions: [{"date": "2026-12-31", "text": "All the docks work goes into the real docks level, if and when it makes sense for each piece. Claude can work in the docks level.", "quote": "i'd like all the docks work to be in the docks.", "by": "Jordan"}]
---
Jordan, Dec 31: "i'd like all the docks work to be in the docks", "you can work on the docks level. zero reason why not", and "if and when it makes sense". A piece no longer needs its own yes before it goes in the real docks. Diversion commits still need a yes each time.

**To play it, use the [[Docks play guide]].** The docks now run from the landing to the boat in one level, also inside the linked prologue. Jordan wants to check by playing instead of our automatic tests, so most pieces had safety checks and one short Play. Since then the Gate 1 cutscene, both ways through Gate 1, going down behind the cab, Wren's roof, and the walk from Gate 2 through the cases into the last run have been played in Unreal and work. The answer at the cases was set by the test, not chosen by hand. What is left is at the top of the guide. Nobody has played the whole way in one go.

From the packages' results and the Codex pages, not from a fresh look in the editor.

## What went in

| What | From | Saved | In Diversion |
|---|---|---|---|
| Truck entrance and lit sign | `LVL_MV_GB_DocksGoals` | Dec 31 | Commit 130 |
| Sound cues; guards who shout first, last-seen shadow, takedown on the worker, intercom; the 45-second clock | `LVL_MV_GB_Security` | Dec 31 | Commit 130 |
| The generator scene | New, from the browser page | Dec 31 | Commit 130, later fixes and its film in 134 |
| Three cargo props: stone head, spider tank, dwarf bronze | New | Dec 31 | Commit 134 |
| The front: goals, Gate 1 cutscene, working orcs, both ways through Gate 1; the warp and skip keys | `LVL_MV_GB_DocksGoals` | Dec 31 | Commit 134 |
| Wren's rooftop shot and full focus | `LVL_MV_GB_DocksGoals` | Dec 31 | Commit 134 |
| Footsteps and cloth | `LVL_MV_GB_Footsteps` | Dec 31 | Commit 134 |
| Ray at Gate 2 and the truck | `LVL_MV_GB_RayScene` | Dec 31 | Commit 134 |
| The last run, with the working boss light | `LVL_MV_GB_LastRun` | Jan 1 | Commit 134 |
| One chart to the boat, the linked prologue on one docks level, the generator's goals | New | Jan 1 | Commit 134 |
| Small fixes: boss light covers the water's edge, goblin shoes, cheaper gate guards, the goal on the camera picture, held number keys, fourth frame time fix | New | Jan 1 | Commit 134 |

"In Diversion" means the docks' own part. Test levels and sound files went up earlier.

## Test levels that are now only copies
Nothing has been deleted. Change these things in the real docks from now on, not here.

| Level | Now |
|---|---|
| `LVL_MV_GB_DocksGoals`, with its `_Stealth` and `_Entrance` sublevels | Copy. Its stealth sublevel is older than the docks' |
| `LVL_MV_GB_RayScene` | Copy. Keep it: the linked prologue's older route can still open it |
| `LVL_MV_GB_LastRun` | Copy, with the boss light's old numbers. Keep it for the same reason |
| `LVL_MV_GB_Footsteps` | Copy. Still handy for hearing one kind of ground at a time |

Some were replaced before the move: `LVL_MV_GB_Moments` by `LVL_MV_GB_RayScene`, `LVL_MV_GB_Getaway` by `LVL_MV_GB_LastRun`, and the hack in `LVL_MV_GB_Catch` by the one in the docks.

**These look like test levels but are part of the real docks. Never delete them:**
- `LVL_MV_GB_DocksMission`: the docks' chart and test keys
- `LVL_MV_GB_DocksStory`: Ray's scene and the truck
- `LVL_MV_GB_DocksGoals_Orcs`: the working orcs, shared with the test copy

**Still worth their own level:**
- `LVL_MV_GB_Security`: where each device is explained and tuned. Only here: guards that shoot (bay 9) and the bigger, slower boss light as its own bay (bay 10)
- `LVL_MV_GB_GuardFire`: guards that shoot

## Still out
- **Guards that shoot:** wait for a limit on sprint, which is Jordan's to choose.
- **The bigger, slower boss light:** in the docks, switched off. Outside Unreal it held a sprinting player about a third as long, which makes the quay easier.
- **Lu's board at the gate box:** the generator's access box has it. The box at Lu's own gate still goes straight to the first camera.
- **The generator's short film and lines:** drafts ([[Generator reveal storyboards]], [[The generator]]).
- **One file per actor** ([[TDD: Two people in one level]]): the test on a copy is on hold. The real docks need Jordan's yes.

## Proposals that are in, for Jordan to judge
- In the last run one goblin runs ahead to cut you off, and the boss light's lock calls both goblins. Each has a switch.
- Nobody finds the guard Wren shoots from the roof.
- The two extra guards come only when you are seen again during the alert, or still seen as the high alert ends.
- If all three go down in the front, the docks start again at the landing and the Gate 1 cutscene plays again. X skips it. Restarting partway waits for Tony's answer.

## Rules for changing the docks
1. Look for newer work from Tony first, and stop if Tony has a docks file. Never overwrite Tony's work.
2. Keep a copy of every level and Blueprint you change, and have an undo. Undo the newest change first: several undos put whole files back.
3. Never copy a test level's sublevel over a real one.
4. New things go in a sublevel for their job.
5. New trigger and chart zones must ignore the Weapon channel, or bullets stop in them.
6. The Gate 1 stairs fix lives in the navigation of `LVL_MV_Prologue_Docks_Gameplay`. After any navigation rebuild, run the stairs test before saving, and save that level too.
7. One chart, `MC_GB_Docks`, runs the docks. When its boxes, goals or facts change, the skip and warp keys change in the same Unreal turn.
8. Reload and check that the change is still there.
9. Tell the thread that owns a piece before you move what it stands on: the roof guard, Guard One's round, the mast `Floodlight_03_Gate2_Guard` and the containers by Lu's box (Wren's roof), or Gate 1's stairs (footsteps and navigation).

## The packages
All in `/mnt/project-files/`, each with a README and an undo.

| Piece | Package | Its own sublevel |
|---|---|---|
| Entrance | `docks-kit/entrance-layout/DocksEntranceReal_for_Unreal.zip` | `LVL_MV_Prologue_Docks_Entrance` |
| Security | `docks-sound/security/docks/GBSoundCuesDocks.zip`, `docks-stealth/DocksSecurity.zip`, `docks-sound/security/calm/GBCalmSounds.zip`, `docks-stealth/DocksCalmClock_v2.zip` | None |
| Generator | `docks-stealth/DocksGenerator_v4.zip`, `GeneratorFix.zip`, `GeneratorFix2.zip`, `docks-goals/generator/DocksGenGoals.zip`, `docks-warps/DocksGenKeys.zip` | None |
| Cargo props | `docks-kit/docks-cargo/DocksCargo_v2_for_Unreal.zip`, `DocksCargoFix1_for_Unreal.zip` | `LVL_MV_Prologue_Docks_Cargo` |
| Front | `docks-goals/front/DocksFront.zip`, `docks-warps/DocksKeys.zip` | `LVL_MV_GB_DocksGoals_Orcs` |
| Wren's roof | `docks-size/docks-real/DocksWren.zip` | None |
| Footsteps | `footsteps/FootstepsDocks.zip` | `LVL_MV_Prologue_Docks_Footsteps` |
| Back half | `mission-charts/docks-story/scenes/DocksStoryScenes.zip`, `boat-getaway/LastRunReal.zip`, `mission-charts/docks-story/DocksBackHalf.zip`, `prologue-chain/DocksToBoat.zip` | `LVL_MV_GB_DocksStory`, `LVL_MV_Prologue_Docks_LastRun` |
