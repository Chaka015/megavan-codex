---
title: "Bluff park build"
type: "build"
canon: "Canon"
summary: "The park between the lot, the forecourt and the Pac checkpoint, redesigned on Jordan's red-line spine with the Gorfnab statue at its rond-point. Greybox and statue done; AAA pass waits on a concept round."
aliases: ["Park green", "Gorfnab park", "Park greenspace"]
tags: ["production", "pier", "park", "victoria"]
fields: {"area": "[[Victoria harbourfront]]", "level": "LVL_MV_Prologue_Pier", "status": "Blockout", "lead": "Environment Art Lead; Art Director reviews", "updated": "2026-12-10"}
related: ["Gorfnab", "Otter forecourt build", "Pac checkpoint build", "Hero zone and poly budgets"]
unreal: {"level": "/Game/Megavan/Levels/LVL_MV_Prologue_Pier", "assets": ["/Game/Nanite_Plants_Sample_Collection"], "actors": ["HB_WF_PG_*", "HB_WF_PG_B_GorfnabStatue_*"], "location": {"x": -9100, "y": 16700, "z": 67}, "notes": "Outliner Harbour_Waterfront/ParkGreen. Location is the statue."}
decisions: [{"date": "2026-12-10", "text": "Gorfnab statue figure approved, then the stone pass.", "quote": "it's great"}, {"date": "2026-12-10", "text": "Statue figure made from a new non-cast MetaHuman as the sculpt base."}, {"date": "2026-12-10", "text": "Statue and park concept sheet locked (stone statue; service lane stays asphalt).", "quote": "Perfect"}, {"date": "2026-12-10", "text": "The statue hero is Gorfnab, a beloved jester, new canon.", "quote": "He's new Canon. He was a great Human. He played guitar, told jokes, made good trouble. He was a good hero."}, {"date": "2026-12-10", "text": "A 10 ft stone hero statue at the rond-point, celebrating human heroes."}, {"date": "2026-12-10", "text": "All park paths in grey stone setts, not asphalt."}, {"date": "2026-12-10", "text": "Keep the grading as built: locked, no ramp, no step-free route from the lot to the forecourt."}, {"date": "2026-12-10", "text": "Option A: greybox plus the free 3DGardenPlants pack."}, {"date": "2026-12-10", "text": "The paths have to line up: spine on the service-lane axis X -9100.", "quote": "these paths need to line up"}, {"date": "2026-12-10", "text": "Redesign the jumbled park: greener, AAA, neighbours considered, a new path linking the lot's quay walk to the forecourt."}]
---
## Now
Greybox built and saved (not committed); the Gorfnab statue is modelled, approved and stone-shaded. Next, after Jordan's viewport OK: a Gemini concept round (spine south, rond-point, aerial), an AD lock and the Codex filing, then the AAA pass.

## Area
X -10300 (Wharf St wall) to -6830 (basin), Y 13500 (forecourt balustrade) to 18450 (lot south margin). Land falls from z 0 south of Y 14950 to z -200 north of Y 18200 (about 6%). The land mesh HB_Land_JamesBay_Cut4 can't be cut, so grading is fill only; its basin edge is ragged.

## As built
- Spine on X -9100 rising about 4% to rond-point B on a fill berm (about z -38); an 8-riser stair north of B down to the oak; a 5-riser stair east to the lookout (built 4.5 m against a planned 8 x 5).
- Grey stone setts on every path (MI_HBW_G_CobbleWalk_Wet).
- Cheek walls, 11 lamps respaced, clean tree rows, neutral maple tint, area A closed off from the lot, walkers re-pathed.
- Gorfnab statue at B: 2.00 m figure on a 1.05 m plinth, reliefs (west Legislature steps, north broadsheet, east hotel doors), blank plaque on the south. Figure v5 in three parts (2M tris total), stone material M_HBG_PG_StatueStone with vertex-painted luck spots and north-facing moss, a 5600 K uplight.

## Files
- Project files: park-greenspace/ (plan-v3.md, park-layout-v3.png, ad reviews, survey/, greybox/ with build notes, unreal/ pg.py and pg_build.py, concept-r1/ with the locked sheet park-gorfnab-sheet-r2.jpg, statue/ briefs, Blender scripts gorfnab_figure_v3/v4.py and figure outputs, lot-posts/).
- On Jordan's PC: Saved/HarbourBlockin (park_green_touched/retired/moves.json, lot_posts_before_dec10.json).

## Gotchas
- unreal59 execute_python takes script={'content': ..., 'language': 'Python'}.
- GeometryScript append_simple_extrude_polygon drops faces on long thin polygons; build paths from short chunks.
- Device copies fail while Jordan's PC sleeps; FBX parts must stay under the 25 MB copy limit.
- Gemini: 4-bit posterised bases make mosaic dabs (use a blur or 5-6 bit); a colour-only follow-up in the same chat fixes warm casts.

## Open
- Viewport OK, then the concept round and AAA pass.
- Simulate walker check; maple species and season; the oak as a Garry oak; prop models; glow check in rain.
- Move the 3DGardenPlants pack under /Game/Fab/Kept with the keep tool.
- Delete the temporary MHC_Tmp_* MetaHuman assets once the statue is final.
- The plaque stays blank; the drafted plaque copy was not approved.
