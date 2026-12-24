---
title: "Pier stalls, ramp and steps build"
type: "build"
canon: "Canon"
summary: "Three finished market stalls (tapes and paperbacks, luck and charms, fresh fish), the ramp and rail down to the seaplane float, and the steps from the promenade to the boardwalk, plus five small fixes along the pier walk."
aliases: ["Pier walk art pass", "Tapes and paperbacks stall", "Luck and charms stall", "Fresh fish stall", "Seaplane ramp", "Promenade steps"]
tags: ["production", "prologue", "pier", "props"]
fields: {"area": "The market lane, the promenade edge and the seaplane float", "level": "LVL_MV_Prologue_Pier", "status": "Models built and packed for the level, not in it yet", "lead": "Environment Art Lead, Props and Vehicles Lead", "updated": "2026-12-24"}
related: ["Pier walk build", "Booth and cart upgrade", "Otter forecourt build", "Pac checkpoint build", "Prologue vehicles build"]
source: "Thread \"Bring the pier walk to AAA\" (Dec 23)"
unreal: {"level": "LVL_MV_Prologue_Pier", "assets": ["/Game/Megavan/Environment/Harbour/Waterfront/PierWalk"], "actors": ["HB_PierWalk_*"], "notes": "On the same data layer as the forecourt hedges, DL_HB_Waterfront. Not in Diversion."}
decisions: [{"date": "2026-12-23", "text": "Build all six pieces from the mockup sheet and apply the five small fixes along the walk.", "quote": "Build all and apply fixes"}]
gallery:
  - src: /images/pier-stalls-ramp-and-steps-build/mockup-sheet.jpg
    caption: The approved mockup sheet, with a map of where each piece goes
    kind: sheet
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/pier-walk-aaa/mockups/pier-walk-mockup-1.jpg
  - src: /images/pier-stalls-ramp-and-steps-build/mockup-tapes.jpg
    caption: Tapes and paperbacks stall
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/pier-walk-aaa/mockups/pictures/
  - src: /images/pier-stalls-ramp-and-steps-build/mockup-charms.jpg
    caption: Luck and charms stall
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/pier-walk-aaa/mockups/pictures/
  - src: /images/pier-stalls-ramp-and-steps-build/mockup-fish.jpg
    caption: Fresh fish stall
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/pier-walk-aaa/mockups/pictures/
  - src: /images/pier-stalls-ramp-and-steps-build/mockup-ramp.jpg
    caption: Ramp from the pier deck to the seaplane float
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/pier-walk-aaa/mockups/pictures/
  - src: /images/pier-stalls-ramp-and-steps-build/mockup-steps.jpg
    caption: Steps from the promenade to the boardwalk
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/pier-walk-aaa/mockups/pictures/
---
These fill the walk from the Otter to the seaplane with things worth stopping at, and replace the grey ramp and steps in [[Pier walk build]]. Jordan approved the look and the build on Dec 23. The words on the signs and price cards are placeholders by Claude.

## Pieces

| Piece | Where (cm) | Size to allow |
|---|---|---|
| Tapes and paperbacks | (-8950, 11190), facing the market lane | 3.4 m wide, plus a crate to the north |
| Luck and charms | (-8950, 11620), facing the lane | 3.7 m wide with its awning |
| Fresh fish | (-8950, 12405), facing the lane | 4.8 m wide with its tubs |
| Landing, ramp and foot lamp | from the deck edge at (-5940, 15760) to the float at X -4696 | 1.8 m clear, 12 m long, about 16 degrees |
| Deck rail | along the deck edge, beside the landing | 1.1 m high |
| Steps | promenade to boardwalk, (-6905, 11000) | 3 m wide, five risers of 17.6 cm |

The charms stall is the heaviest, close to the hero limit of 120,000 triangles. See [[Hero zone and poly budgets]].

## Five small fixes, in the level since Dec 23

The gap in the checkpoint ceiling is closed, three dark globe lamps are lit, the coffee cart's hatch is lit, the market string lights are brighter, and 33 green benches are now brown timber.

## Still to do

- Put the models in the level, and check that no stall outshines the Otter.
- Bench timber: the grain runs across the slats in short tiles. It should run along them.
- The market is still dark at head height. Look again once the new stalls' lamps are in.
- Sign and price card words need a yes.

## Gotchas

- Only six data layers start with Play: `DL_HB_Roads`, `Buildings`, `Marinas`, `Waterfront`, `Skyline` and `SkylineNightRig`. Things only on `DL_Pier_OldLayout` or `DL_Pier_PackStage` show in the editor but not in the game, such as the blocky pickup and the red ROCKET signs.
- The grey ramp and steps are turned off, not deleted. `PW_FootRailN` and `PW_FootRailS` stay solid but unseen, because they stop the player walking round the orc.
- Pier lamps mostly cast no shadows, so each stall has a baked contact shadow on the ground.
- The nav mesh needs a rebuild after the stalls go in.

Files: `/mnt/project-files/pier-walk-aaa/` (`mockups/`, `pieces/` for the models and tools, `fixes-1/` for the fixes).
