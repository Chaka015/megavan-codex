---
title: "Docks frame time"
type: "build"
canon: "Draft"
summary: "Why the docks level runs slowly, measured Dec 24: people cost the most, a third of the time is the editor itself, and lights and shadows hardly matter."
aliases: ["Docks performance", "Docks frame rate"]
tags: ["production", "docks", "performance"]
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "Measured, first fix written", "lead": "Gameplay Lead, Environment Art Lead", "updated": "2026-12-24"}
related: ["Docks greybox build", "Docks stealth test build"]
---
## Now
The docks take 18 to 20 ms a frame in the editor at Medium, standing still. 60 frames a second needs 16.7. The graphics card needs only 4.4 to 4.7 ms, so the limit is the processor.

| Switched off in Play | Saves |
|---|---|
| Everyone but the crew, frozen | 5 to 6 ms |
| Only people nobody can see, frozen | 4.4 to 5.1 ms |
| People over 60 m from the route, frozen | 0.5 to 1.5 ms |
| Our searchlights, cameras and patrols | under 0.5 ms |
| Hair, lamp shadows, all shadows, half resolution, each | 1 ms or less |

Measured at three places: the truck lot, the yard from Gate 1 and the long leg past Gate 2. The frame time drifts by up to 1 ms on its own.

## What costs the time
- **Seven hidden cutscene doubles.** `Shot05_Gabe`, `_Wren`, `_Lu` and `Shot08_Gabe`, `_Wren`, `_Lu`, `_Ray` can't be seen in Play, but hiding a person doesn't stop them: they animate and move as if they were playing. By the profiler they take 2.5 to 3 ms (an estimate; job 2 measures it).
- **Eight live guards and workers**, about 4 ms together with the profiler running, whether you see them or not.
- **The editor itself, about 6 ms** in the yard: 4.5 drawing its windows and 1.9 on a Mass Entity editor tool. The game on its own should be that much faster. Not checked yet by running it without the editor.
- **One long stutter about once a minute**, 80 to 85 ms, is Unreal clearing unused memory. 14 ms of that is the editor's Python. These are the 75 ms frames the second level review found.

## The fix (Proposed, not in Unreal yet)
The seven doubles move to a sublevel, `LVL_MV_Prologue_Docks_ShotCast`, that Play doesn't load. In the editor they stay where they are, for Jordan to restage. A cutscene that needs them has to load that sublevel first.

Next, if the numbers are worth it: let the bodies of guards out of view rest while their brain, senses and walking stay on.

## Gotchas
- Hidden in game doesn't mean free. A hidden character still animates, moves and thinks.
- Don't set "only animate when seen" on Tony's characters. The visible MetaHuman copies its pose from a hidden mesh, `RetargetProxy`, which is never seen, so it would stop for good.
- In Python, `set_editor_property` on a person in Play rebuilds them, and guards lose their brain. Pass `PropertyAccessChangeNotifyMode.NEVER`.
- Old searchlights that are hidden keep turning.

## Files
Project files `docks-perf/`: `DocksPerf_job1.zip` (measuring), `results1/`, `DocksPerf_job2.zip` (the fix and the next measurements). The recordings are on Jordan's PC in `Saved/DocksPerf`.
