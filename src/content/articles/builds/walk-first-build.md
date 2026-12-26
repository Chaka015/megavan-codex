---
title: "Walk first: why Gabe jogs, and the stand-in"
type: "build"
canon: "Proposed"
summary: "On the keyboard Gabe jogs unless you tap Left Alt, and the jog is the sprint's run clip played slower. What sets each pace, and our temporary piece that makes W a walk."
aliases: ["Walk speed", "Walk and jog", "Movement pace"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Whole prologue", "level": "LVL_MV_GB_Walk (not made yet)", "status": "Cause found in the files, not yet measured in Unreal; stand-in ready, not built", "lead": "Gameplay Lead", "updated": "2026-12-26"}
related: ["Gameplay systems: GASP integration and the Nov 28 movement decisions", "Gameplay systems: Controller schematic", "Prologue link: pier to boat in one Play"]
decisions: [{"date": "2026-12-26", "text": "On the keyboard Gabe walks by default everywhere but the last run, where W still jogs.", "quote": "Everywhere but the last run"}]
---
Jordan, Dec 26, after playing the whole prologue: "the walk isn't walking vs the run."

## The likely cause
From Tony's handoff note and the saved Blueprint. Nobody has measured it in Play yet.

| What you press | Pace | Speed | Animation |
|---|---|---|---|
| W, or a full stick | Jog | 340 cm/s | Run clip made for 500, played about a third slow |
| W with Left Shift, or L3 | Sprint | 550 cm/s | The same run clips, faster |
| W after a tap on Left Alt, or less than 0.7 of the stick | Walk | 170 cm/s | Real walk clips |

- **A key is always a full stick,** so the keyboard starts at the jog. Jordan's Nov 28 call was walk first, with the jog at full stick. That works on a controller only.
- **A sprint clears Left Alt.** After every sprint the keyboard is back at the jog.
- **Our how-to-play notes never mentioned Left Alt.**
- **It should be the same in every level.** All use one player Blueprint, and the docks, Ray's scene and the last run don't change its speeds. The pier's own copy wasn't checked.

## The stand-in
`BP_MV_GB_WalkFirst` is ours and temporary. It flips `WalkToggle` on the played character, the switch Left Alt flips, and edits nothing of Tony's.

- W walks. Left Alt changes between walk and jog. Shift sprints, then goes back to what you had.
- On a controller the stick still decides.
- A list of level names says where walking is the default. Jordan chose on Dec 26: everywhere but the last run.
- The prologue link spawns it when play starts, so nothing is placed in a level. A level played on its own still starts at the jog.
- To undo it, delete the actor.

It passes its rehearsal outside Unreal and hasn't run in Unreal. The lasting fix belongs in Tony's player Blueprint.

## Good to know
- A guard hears a walk from 320 cm and a jog from about 640.
- GASP sets the speed from the pace every frame, so changing `MaxWalkSpeed` does nothing. Change `WalkToggle`.
- `Input.+key LeftAlt` must last one frame. Held, it counts as pressed every frame.

## Files
`/mnt/project-files/walk-first/`: `WalkFirst.zip` with its README, `source/` with the logic and its rehearsal, and `results/` when Unreal has run it.
