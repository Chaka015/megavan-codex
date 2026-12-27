---
title: "Docks goals test: the walk and Gate 1"
type: "build"
canon: "Proposed"
summary: "A test copy of the docks where the walk from the plane and the quiet way through Gate 1 have goals, markers and draft talk. It runs in Unreal; Jordan hasn't played it yet."
aliases: ["Docks goals test level", "LVL_MV_GB_DocksGoals"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Docks, test copy", "level": "LVL_MV_GB_DocksGoals", "status": "Passed in Unreal with simulated keys, Dec 27; waiting for Jordan to play it", "lead": "Gameplay Lead", "updated": "2026-12-27"}
related: ["Demo plan: Docks goals (Dec 26)", "The walk in", "The first gate", "Docks greybox build"]
unreal: {"assets": ["/Game/Megavan/Greybox/Mission/LVL_MV_GB_DocksGoals", "/Game/Megavan/Greybox/Mission/LVL_MV_GB_DocksGoals_Stealth", "/Game/Megavan/Greybox/Mission/MC_GB_DocksGoals"]}
gallery: [{"src": "/images/docks-goals-test/landing.jpg", "caption": "The landing: the goal, its marker and the first talk.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results/pictures/"}, {"src": "/images/docks-goals-test/plan.jpg", "caption": "Gabe's plan with Gate 1 in view. The amber arc over the subtitle is a known fault.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results/pictures/"}, {"src": "/images/docks-goals-test/green-light.jpg", "caption": "Lu at the green light, with the prompt.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results/pictures/"}, {"src": "/images/docks-goals-test/gate-open.jpg", "caption": "Through the gate: get past the two guards.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/docks-goals/results/pictures/"}]
---
A test copy of the docks for the first half of [[Demo plan: Docks goals (Dec 26)]]. The real docks are unchanged, and change only after Jordan has played this and said yes. The lines are the unreviewed drafts on [[The walk in]] and [[The first gate]], as subtitles with no voices.

## Try it
Open `LVL_MV_GB_DocksGoals` and press Play. W walks, Left Alt jogs, Shift sprints. At the green light, Tab swaps to Lu and holding L opens the gate. Slip past the two goblins on the water side, or knock them out with F.

## How it works
- The mission chart `MC_GB_DocksGoals` runs the goals and the talk. Tony's assets and our shared Blueprints aren't changed.
- The level has its own copy of the stealth sublevel, so nothing here reaches the docks.
- Goals and markers stay up until they are done. The docks' approved rule is 6 seconds.
- Gate 1's lock is the same `BP_MV_GB_Caller` as at Lu's own gate.
- When a draft line changes here, run `make_lines.py` and then `sim_goals.py`, and rebuild the chart.

## What the run showed (Dec 27)
Simulated keys only: the test passes 15 of 15, and 11 of 11 at a fast pace. Five playthroughs reached the end.

| Measured | Result |
|---|---|
| Landing to the lot | 57 to 58 s walking, 30 s jogging |
| Passing the goblins on the water side | Not noticed, at 5.3 and 7.6 m |
| Knocking out the goblins at a walk | The right one hears at 3 m, but F still works. The left one then hears it and wakes him about 4 s later |
| Jogging up to the goblins | Both notice from 6 m |

Nobody has tried the knockout crouched.

## Known faults
- **Gap at the green light:** from about 3.3 to 5 m away, neither the marker nor the prompt shows. Fix packed, not run in Unreal.
- **Meter on the subtitles:** the arc for a guard behind the player covers the words. Asked for in the display.
- **Crew late on the stairs:** Wren and Lu start up late, so Lu is about 21 m behind at the green light when walking. Not fixed, cause not measured.
- **Sprint after a swap:** a crew member who was sprinting to catch up keeps sprinting until Shift is pressed and let go. It also happens in `LVL_MV_GB_Buttons`, so this test didn't cause it.
- The view from the stairs is dark, and Wren's lines there describe goblins the player can't make out.

## Not in yet
The loud way: Wren shooting from the stairs, and a guard opening the gate to come at you.

## Files
`/mnt/project-files/docks-goals/`: `DocksGoals.zip` (as run), `DocksGoals_fix1.zip` (the fixes), `results/` (film, pictures, readings).
