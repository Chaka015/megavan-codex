---
title: "Dunsmore Exchange build"
type: "build"
canon: "Canon"
summary: "The 300 m Central station tower: Gothic stone body, copper setback cornices and a white digital clock at 237-253 m. New model in the level Dec 23."
aliases: ["Central station tower", "Central tower build"]
tags: ["production", "victoria", "skyline"]
fields: {"area": "[[The Dunsmore Exchange]]", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead; Art Director reviews", "updated": "2026-12-23"}
related: ["Victoria skyline build", "The Dunsmore Exchange", "Harbour Line build"]
unreal: {"assets": ["/Game/Megavan/Environment/Victoria/Skyline/Central"], "actors": ["HB_VSK_SIG_*", "HB_VSK_S3_CentralTower*"], "location": {"x": -34000, "y": 2000, "z": 0}}
decisions: [{"date": "2026-12-23", "text": "Target painting approved as the look for the new model: look only, today's sizes stay. The model is shown to Jordan before it goes in the level. Picked on a decision card."}, {"date": "2026-12-23", "text": "Light the Dunsmore more like the Empire State Building at night, in columns of light that stress its height.", "quote": "columns of light that help accentuate the verticality of the building"}, {"date": "2026-12-23", "text": "Dunsmore Exchange and Block 7 get the Fairfield's night light and window setup next: light and windows only, tuned per building; new models still get a mockup first. Picked on a decision card."}, {"date": "2026-12-08", "text": "Clock as drawn: stays on tier 3 at 237-253 m. Design sheet locked."}, {"date": "2026-12-08", "text": "Hybrid picked: option A's Gothic stone body, B's copper setback cornices and B's wide white digit clock panel on the top stage."}, {"date": "2026-12-08", "text": "Owner is old money, not the Pac; no elven hand; heritage copper crown; signature is a digital clock, \"Big Ben meets Empire State Building\"; photographic sheet."}, {"date": "2026-12-08", "text": "The Central station tower is the first centrepiece."}]
---
## New model (Dec 23)
In the pier level and saved, not committed; built from the approved painting. No measurable frame cost (+0.04 ms). The old body and roof are hidden, not deleted: `g.undo("DX")` in signature_models.py switches back.
- **Passed by the Art Director** after a second round the same evening: the copper cornices are now blue-green like the roof. Can wait: a little more fade up the main shaft, light at the crown, and streaks on the cornice if a trailer shot goes close.
- SM_VSK_Central_Body_v3 (78,532 triangles) and SM_VSK_Central_Roof24_v3 (1,020). Same tiers, floors, clock, mast and train opening as the `_v2` body, with deeper stone piers, pointed arches, round windows and copper cornices. New slot: Gunmetal.
- Painted light (T_VSK_DX3_Wash): hot at the foot of each pier, fading up; nothing on the clock frame or inside the train opening.
- Check with the station kit in: the two filled arches above the train opening may look like leftovers.
- Files: project files skyline-light/models/dunsmore/ (build_dunsmore.py, paint_light.py, dunsmore-model.jpg) and models/for-unreal/ (the import and swap script). Before and after: models/dunsmore-before-after.jpg.

## Target painting (Dec 23)
Approved; it is in the gallery of [[The Dunsmore Exchange]] and at project files skyline-light/target-art/dunsmore-hero-r2.png. It sets the look, not the sizes. No corner pinnacles. Not to copy: painted window counts, the green glow on the roof, the neighbouring towers.

## The old model (hidden)
Grey model built in Unreal on Dec 9 with interim materials; part of the skyline materials work. Night light and windows added Dec 23. Saved, not committed.

## Night light and windows on the old model (Dec 23)
In the pier level, saved, shown to Jordan, waiting on a look. Art Director: lock with notes.
- **Columns of light**, from Jordan's Empire State Building note: a narrow lamp at the foot of each strip of stone between the windows on every setback, dark window bays between, each tier brighter than the one below, 4200 K. The columns can be counted from the Otter deck.
- What made them read was darker bare stone (tint 0.45) under a stronger light (level 2.6). Brighter light alone drowned in the moonlight.
- Same method as the [[Fairfield build]]: light painted into the stone (T_VSK_DX_Wash), M_VSK_WindowRooms for the windows, no real floods. The two old orange floods are at 0. No measurable frame cost.
- 17% of windows lit. The lamps are one mesh, SM_VSK_DX_NightLamps, on the stone piers and clear of windows, the train opening and its sign.
- The main mesh in the level is the `_v2` copy in Props/Vehicles/HarbourLineTrain/Stations, not the one in Skyline/Central. Same windows and UVs; only the train openings differ.
- To change it: skyline_light.py, paint_light.py, make_lamps.py and look.json in project files skyline-light/for-unreal/. Import with a **blank level open**. `g.undo("DX")` puts the old look back.

## Target
Locked sheet skyline-plan/central-concept/r2/central-design-sheet-r2.png. 4 m floors, lancet pairs on arched floors, one centred dormer per face, copper cornice at every setback, 14.5 m eave. Clock ring at z 237-253 with tungsten-white digits (not sodium amber, which is Pac light); status green #24D46B as a thin strip only. Roof at 300 m (a 24 m roof variant exists), mast to 312 m. Station portal 70.0-72.8 m. Avoid looking like a famous real Gothic skyscraper. Deco is dwarf-coded in canon, so Empire State's setbacks are done in Victorian stone and copper.

## Files
skyline-plan/central-concept/ (prompt pack, r1 options, r2 sheet, AD notes) and central-model/ (script, FBX, .blend, previews, check_meshes.py). FBX copies in C:\Unreal Projects\MEGAVAN_5.9\Saved\Imports\Skyline\Central\. New masters M_VSK_WindowCells (per-window hash on a UV1 tile) and M_VSK_ClockDigits. Gemini chat 93f4409033930fde.

## Gotchas
Don't fix slivers by flipping edges (it folds triangles); the build script has its own sliver-free ear clipper. The station face was re-cut for the skytrain (the stone sits 0.29 m behind the station face, so recessed parts must come forward).
