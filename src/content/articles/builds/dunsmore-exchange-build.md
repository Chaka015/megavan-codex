---
title: "Dunsmore Exchange build"
type: "build"
canon: "Canon"
summary: "The 300 m Central station tower: Gothic stone body, copper setback cornices and a white digital clock at 237-253 m. Grey model built in Unreal Dec 9."
aliases: ["Central station tower", "Central tower build"]
tags: ["production", "victoria", "skyline"]
fields: {"area": "[[The Dunsmore Exchange]]", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead; Art Director reviews", "updated": "2026-12-09"}
related: ["Victoria skyline build", "The Dunsmore Exchange", "Harbour Line build"]
unreal: {"assets": ["/Game/Megavan/Environment/Victoria/Skyline/Central"], "actors": ["HB_VSK_S3_CentralTower*"], "location": {"x": -34000, "y": 2000, "z": 0}}
decisions: [{"date": "2026-12-08", "text": "Clock as drawn: stays on tier 3 at 237-253 m. Design sheet locked."}, {"date": "2026-12-08", "text": "Hybrid picked: option A's Gothic stone body, B's copper setback cornices and B's wide white digit clock panel on the top stage."}, {"date": "2026-12-08", "text": "Owner is old money, not the Pac; no elven hand; heritage copper crown; signature is a digital clock, \"Big Ben meets Empire State Building\"; photographic sheet."}, {"date": "2026-12-08", "text": "The Central station tower is the first centrepiece."}]
---
## Now
Grey model built in Unreal on Dec 9 with interim materials; part of the skyline materials work. Saved, not committed.

## Target
Locked sheet skyline-plan/central-concept/r2/central-design-sheet-r2.png. 4 m floors, lancet pairs on arched floors, one centred dormer per face, copper cornice at every setback, 14.5 m eave. Clock ring at z 237-253 with tungsten-white digits (not sodium amber, which is Pac light); status green #24D46B as a thin strip only. Roof at 300 m (a 24 m roof variant exists), mast to 312 m. Station portal 70.0-72.8 m. Avoid looking like a famous real Gothic skyscraper. Deco is dwarf-coded in canon, so Empire State's setbacks are done in Victorian stone and copper.

## Files
skyline-plan/central-concept/ (prompt pack, r1 options, r2 sheet, AD notes) and central-model/ (script, FBX, .blend, previews, check_meshes.py). FBX copies in C:\Unreal Projects\MEGAVAN_5.9\Saved\Imports\Skyline\Central\. New masters M_VSK_WindowCells (per-window hash on a UV1 tile) and M_VSK_ClockDigits. Gemini chat 93f4409033930fde.

## Gotchas
Don't fix slivers by flipping edges (it folds triangles); the build script has its own sliver-free ear clipper. The station face was re-cut for the skytrain (the stone sits 0.29 m behind the station face, so recessed parts must come forward).
