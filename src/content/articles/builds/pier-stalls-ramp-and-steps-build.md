---
title: "Pier stalls, ramp and steps build"
type: "build"
canon: "Canon"
summary: "Three finished market stalls (tapes and paperbacks, luck and charms, fresh fish), the ramp and rail down to the seaplane float, and the steps from the promenade to the boardwalk, plus five small fixes along the pier walk."
aliases: ["Pier walk art pass", "Tapes and paperbacks stall", "Luck and charms stall", "Fresh fish stall", "Seaplane ramp", "Promenade steps"]
tags: ["production", "prologue", "pier", "props"]
fields: {"area": "The market lane, the promenade edge and the seaplane float", "level": "LVL_MV_Prologue_Pier", "status": "In the level, tuned and saved; not in Diversion", "lead": "Environment Art Lead, Props and Vehicles Lead", "updated": "2026-12-24"}
related: ["Pier walk build", "Booth and cart upgrade", "Otter forecourt build", "Pac checkpoint build", "Prologue vehicles build"]
source: "Thread \"Bring the pier walk to AAA\" (Dec 23)"
unreal: {"level": "LVL_MV_Prologue_Pier", "assets": ["/Game/Megavan/Environment/Harbour/Waterfront/PierWalk"], "actors": ["HB_PierWalk_*"], "notes": "On the same data layer as the forecourt hedges, DL_HB_Waterfront. Not in Diversion."}
decisions: [{"date": "2026-12-23", "text": "Build all six pieces from the mockup sheet and apply the five small fixes along the walk.", "quote": "Build all and apply fixes"}, {"date": "2026-12-24", "text": "Second round approved: build the seaplane float and the security room as drawn, and make the four small changes. The yes covers the look, not the wording on the signs.", "quote": "Build both, make small changes"}, {"date": "2026-12-24", "text": "Before making a new prop, check Fab for one that is already available.", "quote": "Use fab to see what we can use that's available there before we create new items"}]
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
  - src: /images/pier-stalls-ramp-and-steps-build/level-tapes.jpg
    caption: Tapes and paperbacks stall in the level, before tuning
    kind: capture
    status: Working
    date: 2026-12-24
    source: /mnt/project-files/pier-walk-aaa/pieces/results/
  - src: /images/pier-stalls-ramp-and-steps-build/level-charms.jpg
    caption: Luck and charms stall in the level, before tuning
    kind: capture
    status: Working
    date: 2026-12-24
    source: /mnt/project-files/pier-walk-aaa/pieces/results/
  - src: /images/pier-stalls-ramp-and-steps-build/level-ramp.jpg
    caption: Ramp to the seaplane float in the level
    kind: capture
    status: Working
    date: 2026-12-24
    source: /mnt/project-files/pier-walk-aaa/pieces/results/
  - src: /images/pier-stalls-ramp-and-steps-build/level-steps.jpg
    caption: Promenade steps in the level, before the lamps were lowered
    kind: capture
    status: Working
    date: 2026-12-24
    source: /mnt/project-files/pier-walk-aaa/pieces/results/
  - src: /images/pier-stalls-ramp-and-steps-build/level-float-room.jpg
    caption: Seaplane float and security room in the level, before and after
    kind: capture
    status: Working
    date: 2026-12-24
    source: /mnt/project-files/pier-walk-aaa/pieces/float-and-room-before-after.jpg
  - src: /images/pier-stalls-ramp-and-steps-build/mockup-sheet-2.jpg
    caption: Second round. The seaplane float, the security room and four small changes
    kind: sheet
    status: Approved
    date: 2026-12-24
    source: /mnt/project-files/pier-walk-aaa/mockups/pier-walk-mockup-2.jpg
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

## State in the level

The three stalls, the ramp and the steps went into the pier level on Dec 24 and are saved there, not in Diversion. The automatic play still walks through to boarding, and nothing catches on the ramp or steps.

A tuning pass on Dec 24 calmed the stall lamps, lit the name signs, lowered the lamps on the steps, matched the ramp boards to the wet deck and set smaller texture limits. A second light trim the same day made the Otter the brightest warm thing from the lane farther south. Right beside the stalls, Luck & Charms still outshines it, and the lights stay there for now.

Textures near the stalls want 545 of the 600 MB limit (Dec 24), down from 589 before our sign textures were trimmed: see [[Environment tech: Harbour signs (Dec 5-6)]]. Keep new pieces there small.

## Second round

Approved by Jordan on Dec 24. The words on the signs are placeholders.

- **Small changes, in the level and saved:** the coffee cart faces the player, the bench grain runs along the slats, one lamp pole stands 2 m aside at (-8520, 8610), and the Salish Star van is 1 m further north. The bench wood was darkened twice.
- **Seaplane float, in the level and saved Dec 24:** a lamp mast by the plane at (-3430, 16310), low edge lamps every 8 m, timber kerbs with a gap where people board, a timber-piled harbour wall in place of the flat concrete, berth boards 1 to 3, crates, a drum and a life ring.
- **Security room, in the level and saved Dec 24:** instruction and forbidden-items boards, a shelf of confiscated things, a wall phone, working ceiling screens, trays, two hanging lamps and a wider scanner arch (120 cm clear, was 97).
- **Second pass, saved Dec 24:** the harbour wall lamps are dimmer and point down, so they no longer light the security room from below or outshine the Otter from the deck. The mast, life ring and south wall cast no shadow, because the moon printed their shapes on the plane's tail.
- **Last fixes, saved Dec 24:** the mooring lines end on the plane's cleats, and the bench that stood in a lamp post is now at (-6955, 8482).

The automatic play still passes the arch and boards the plane. Textures want at most 331 MB at the float and 215 MB in the room, of 600 (Dec 24).

Seven props are free Fab downloads: life ring, rope coil, clock, step stool, extinguisher, cash box and hanging lamp. They sit in `/Game/Fab`, outside Diversion, with textures limited to 1024. The extinguisher and the cash box need a credit: see [[Asset credits]]. The other pieces are ours.

## Still to do

- Check from the walk that no stall hides or outshines the Otter.
- Sign and price card words need a yes.

## Gotchas

- Lamps without shadows shine through floors and walls. Check what is above and behind each one within its reach.
- Benches and some other props have a separate hidden block for the player, named `PW_*` (see [[Pier walk build]]). Move the block with the prop.
- Fab props come at any scale, so fit them by measured size, never by scale 1.
- Only six data layers start with Play: `DL_HB_Roads`, `Buildings`, `Marinas`, `Waterfront`, `Skyline` and `SkylineNightRig`. Things only on `DL_Pier_OldLayout` or `DL_Pier_PackStage` show in the editor but not in the game, such as the blocky pickup and the red ROCKET signs.
- The grey ramp and steps are turned off, not deleted. `PW_FootRailN` and `PW_FootRailS` stay solid but unseen, because they stop the player walking round the orc.
- Pier lamps mostly cast no shadows, so each stall has a baked contact shadow on the ground.

Files: `/mnt/project-files/pier-walk-aaa/` (`mockups/`, `pieces/` for the models and tools, `fixes-1/` for the fixes).
