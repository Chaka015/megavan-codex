---
title: "Docks warp keys"
type: "build"
canon: "Proposed"
summary: "A test tool: keys 6 to 0 move all three crew to points in the docks, so a gate or Lu's hack can be tried without walking there."
aliases: ["Warp keys", "Debug teleport", "Test keys"]
tags: ["production", "gameplay", "docks", "debug"]
fields: {"area": "Docks, alone and in the linked prologue", "level": "LVL_MV_Prologue_Docks", "status": "Saved in the docks and working", "lead": "Gameplay Lead", "updated": "2026-12-27"}
related: ["Prologue link: pier to boat in one Play"]
unreal: {"assets": ["/Game/Megavan/Greybox/Tools"]}
---
Jordan asked for this on Dec 26, while testing Lu's hack: a few buttons that warp to points in the level, with a small note beside each. The choice of keys and points is Claude's.

| Key | Goes to |
|---|---|
| 6 | The landing |
| 7 | Just before Gate 1 |
| 8 | Lu's box, playing Lu |
| 9 | Just before Gate 2 |
| 0 | Restarts the level at the last of these |
| - | Hides or shows the list, bottom right |

- All three crew move. The gates, goals and checkpoints are set as if you had walked.
- Going back to a place you are already past opens the level again, about 10 seconds. That gives a clean hack each time.
- The keys do nothing during films, cards and Lu's camera view. While Lu is plugged in they say "Unplug Lu first".
- On the start card of the linked prologue, keys 1 to 6 still pick a piece. That is separate.

## How it's built
- `BP_MV_GB_Warps`, one actor called `GB_Warps` in our sublevel `LVL_MV_GB_DocksMission`. Nothing of Tony's is changed. It is set to editor-only, so a build for players should leave it out. No build has been made to prove that.
- On black, the player passes through the docks mission chart's own zones and waits for the chart to answer. The tool never sets the gates' open facts itself; for Gate 2 it sets `Docks.LuGate.Hacked`, as Lu's hack does.
- If the chart changes what opens a gate, the tool's data must follow (`HOPS` and the facts in `STOPS`, in `stops.py`). If that sublevel is rebuilt, run `make_warps.place()` again.
- **Gotcha:** Unreal takes one `elif` per `if` in Blueprint text. Put further ones inside the one before.

## State
Saved in the docks on Dec 26. It works there and in the linked prologue. Drawing the list every frame cost about 0.8 ms, so since Dec 27 it draws only when something changes. Its Play test passes, 45 of 45. In that run some simulated key taps didn't register; the key code hadn't changed, and the cause isn't proven.

Files: `docks-warps/` in the project's files, newest source in `docks-warps/source/`.
