---
title: "Walk first: why Gabe jogs, and the stand-in"
type: "build"
canon: "Proposed"
summary: "On the keyboard Gabe jogs unless you tap Left Alt, and the jog is the sprint's run clip played slower. What sets each pace, and our temporary piece that makes W a walk."
aliases: ["Walk speed", "Walk and jog", "Movement pace"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Whole prologue", "level": "LVL_MV_GB_Walk", "status": "Cause measured in Play; stand-in saved and working in the prologue link; lasting fix is Tony's", "lead": "Gameplay Lead", "updated": "2027-01-01"}
related: ["Gameplay systems: GASP integration and the Nov 28 movement decisions", "Gameplay systems: Controller schematic", "Prologue link: pier to boat in one Play"]
decisions: [{"date": "2026-12-26", "text": "On the keyboard Gabe walks by default everywhere but the last run, where W still jogs.", "quote": "Everywhere but the last run"}]
---
Jordan, Dec 26, after playing the whole prologue: "the walk isn't walking vs the run."

## The cause
Measured in Play on Dec 27 with simulated keys. The pier, the docks, Ray's scene and the last run, each opened directly, all gave the same speeds.

| What you press | Pace | Speed | Animation |
|---|---|---|---|
| W, or a full stick | Jog | 340 cm/s | Run clip made for 500, played about a third slow. Both feet leave the ground, as in the sprint |
| W with Left Shift, or L3 | Sprint | 550 cm/s | The same run clips, faster |
| W after a tap on Left Alt, or less than 0.7 of the stick | Walk | 170 cm/s | Real walk clips, a foot always down |

- **A key is always a full stick,** so the keyboard starts at the jog. Jordan's Nov 28 call was walk first, with the jog at full stick. That works on a controller only.
- **A sprint clears Left Alt.** After every sprint the keyboard is back at the jog.
- **Our how-to-play notes never mentioned Left Alt.**
- **It's the same in every level.** All use one player Blueprint.

## The stand-in
`BP_MV_GB_WalkFirst` is ours and temporary. It flips `WalkToggle` on the played character, the switch Left Alt flips, and edits nothing of Tony's.

- W walks. Left Alt changes between walk and jog. Shift sprints, then goes back to what you had.
- On a controller the stick still decides.
- A list of level names says where walking is the default. Jordan chose on Dec 26: everywhere but the last run.
- The prologue link (`BP_MV_PT_GameMode`, in `Step`) spawns it when play starts, so nothing is placed in a level. The pier or the docks opened directly still start at the jog.
- To undo it, take the spawn out of `Step` and delete the actor.

Saved in Unreal on Dec 27, not in Diversion. Tests, all with simulated keys:

| Where | Result |
|---|---|
| `LVL_MV_GB_Walk` | 11 of 11 |
| Pier and docks, through the link | W 170, after Left Alt 340, Shift 550 |
| Ray's scene, through the link | W 170, after Left Alt 340, Shift 550 |
| Last run, through the link | W 340, after Left Alt 170, as Jordan chose |
| The link's own test | 63 of 63 |

Nobody has judged the feel by hand yet. The lasting fix belongs in Tony's player Blueprint: a note is ready for Jordan to send.

**To try it:** open `/Game/Megavan/Greybox/PlayThrough/LVL_MV_PT_Start`, press Play, then 2 for the pier walk or 4 for the docks.

## A sprint that sticks after a swap
Swap to a crew member who is sprinting to catch up and they keep sprinting on W alone until Shift is tapped (3 of 3 swaps in `LVL_MV_GB_Buttons`, Dec 27). It's older than the stand-in, and it undoes the walk.

- **Cause, confirmed Dec 27:** `CompanionTick` writes the body's whole `CharacterInputState` every frame. When the player takes over, the last value stays, and only letting go of Shift clears WantsToSprint. `HandOff` in the crew manager and the player's unpossess event reset nothing.
- **Lasting fix:** Tony's, in the hand-over. Note: `note-for-tony-swap-sprint.md`.
- **Stand-in (Proposed, saved in Unreal Dec 27, not in Diversion):** `BP_MV_GB_WalkFirst` clears it on the swap unless Shift is held. It waits until Shift has been up for five frames, so a dropped frame can't stop a real sprint. Tests with simulated keys: 9 of 9 for swaps, 11 of 11 as before, and the link's own test 63 of 63. It only works where the stand-in is: the prologue link and `LVL_MV_GB_Walk`.
- **Testing it:** letting go of a simulated Tab makes a held simulated Shift read as up for a frame or two. Calling `SwapCrew` directly avoids that. A real keyboard hasn't been tried.
- **Maybe the same bug:** WantsToStrafe is left behind the same way. Not tested; it's in the note.

## The last run inside the docks
The stand-in picks walk or jog by the level's name, so in one docks level W would also walk in the last run. Since the night of Dec 31 it changes to the jog once, at the fact `LastRun.Cue`; Left Alt still changes it back. Saved in Unreal from `prologue-chain/DocksToBoat.zip`; its source is in `source-whole/walk/`. How it feels in the last run hasn't been judged by hand.

## Good to know
- A guard hears a walk from 320 cm and a jog from about 640.
- GASP sets the speed from the pace every frame, so changing `MaxWalkSpeed` does nothing. Change `WalkToggle`.
- `Input.+key LeftAlt` must last one frame. Held, it counts as pressed every frame.

## Files
`/mnt/project-files/walk-first/`: `WalkFirst.zip` with its README, `source/` with the logic and its rehearsal, `results/` from Unreal, and `note-for-tony.md`. The spawn is also in the link's source, `prologue-chain/source/GameMode.src`; `PrologueLink_v6.zip` is older and would remove it.
