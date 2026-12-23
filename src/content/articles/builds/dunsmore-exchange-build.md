---
title: "Dunsmore Exchange build"
type: "build"
canon: "Canon"
summary: "The 300 m Central station tower: Gothic stone body, copper setback cornices and a white digital clock at 237-253 m. Grey model built in Unreal Dec 9."
aliases: ["Central station tower", "Central tower build"]
tags: ["production", "victoria", "skyline"]
fields: {"area": "[[The Dunsmore Exchange]]", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead; Art Director reviews", "updated": "2026-12-23"}
related: ["Victoria skyline build", "The Dunsmore Exchange", "Harbour Line build"]
unreal: {"assets": ["/Game/Megavan/Environment/Victoria/Skyline/Central"], "actors": ["HB_VSK_S3_CentralTower*"], "location": {"x": -34000, "y": 2000, "z": 0}}
decisions: [{"date": "2026-12-23", "text": "Light the Dunsmore more like the Empire State Building at night, in columns of light that stress its height.", "quote": "columns of light that help accentuate the verticality of the building"}, {"date": "2026-12-23", "text": "Dunsmore Exchange and Block 7 get the Fairfield's night light and window setup next: light and windows only, tuned per building; new models still get a mockup first. Picked on a decision card."}, {"date": "2026-12-08", "text": "Clock as drawn: stays on tier 3 at 237-253 m. Design sheet locked."}, {"date": "2026-12-08", "text": "Hybrid picked: option A's Gothic stone body, B's copper setback cornices and B's wide white digit clock panel on the top stage."}, {"date": "2026-12-08", "text": "Owner is old money, not the Pac; no elven hand; heritage copper crown; signature is a digital clock, \"Big Ben meets Empire State Building\"; photographic sheet."}, {"date": "2026-12-08", "text": "The Central station tower is the first centrepiece."}]
---
## Now
Grey model built in Unreal on Dec 9 with interim materials; part of the skyline materials work. Night light and windows added Dec 23. Saved, not committed.

## Night light and windows (Dec 23)
- **Changing now:** Jordan asked for columns of light, like the Empire State Building. One narrow lamp stands at the foot of each strip of stone between the windows on every setback, the window bays stay dark, and each tier is brighter than the one below. Bare stone goes to 0.7 so moonlight doesn't flatten it. Drawn and queued for Unreal, not in the level yet; the lines below describe what is there until it runs.
- Same method as the [[Fairfield build]]: light painted into the stone (T_VSK_DX_Wash), M_VSK_WindowRooms for the windows, no real floods. The two old orange floods are at 0. Frame cost +0.06 ms (median of 6 alternating pairs).
- 3800 K; about 1.0 lux behind each cornice, which moonlit stone needs before painted light shows. 17% of windows lit. No distance boost. The lamps are one mesh, SM_VSK_DX_NightLamps, on the stone piers and clear of windows, the train opening and its sign.
- To change it: skyline_light.py, paint_light.py, make_lamps.py and look.json in project files skyline-light/for-unreal/. Import with a **blank level open**. g.undo("DX") puts the old look back.
- The main mesh in the level is the `_v2` copy in Props/Vehicles/HarbourLineTrain/Stations, not the one in Skyline/Central. Same windows and UVs; only the train openings differ.
- Art Director: lock with notes. Next round: base lamps 0.75 to 1.0, lit copper across the gap over the train opening, copper tint blue 1.24 to 1.05.

## Target
Locked sheet skyline-plan/central-concept/r2/central-design-sheet-r2.png. 4 m floors, lancet pairs on arched floors, one centred dormer per face, copper cornice at every setback, 14.5 m eave. Clock ring at z 237-253 with tungsten-white digits (not sodium amber, which is Pac light); status green #24D46B as a thin strip only. Roof at 300 m (a 24 m roof variant exists), mast to 312 m. Station portal 70.0-72.8 m. Avoid looking like a famous real Gothic skyscraper. Deco is dwarf-coded in canon, so Empire State's setbacks are done in Victorian stone and copper.

## Files
skyline-plan/central-concept/ (prompt pack, r1 options, r2 sheet, AD notes) and central-model/ (script, FBX, .blend, previews, check_meshes.py). FBX copies in C:\Unreal Projects\MEGAVAN_5.9\Saved\Imports\Skyline\Central\. New masters M_VSK_WindowCells (per-window hash on a UV1 tile) and M_VSK_ClockDigits. Gemini chat 93f4409033930fde.

## Gotchas
Don't fix slivers by flipping edges (it folds triangles); the build script has its own sliver-free ear clipper. The station face was re-cut for the skytrain (the stone sits 0.29 m behind the station face, so recessed parts must come forward).
