---
title: "Wharf Street local buildings"
type: "build"
canon: "Canon"
summary: "Replacing the pier's ordinary city buildings, which were stretched cubes, with modelled ones made from one shared set of parts. The first four are in the level."
aliases: ["Local buildings", "Wharf St row", "City row rebuild", "Cormorant Diner building", "Kingston building", "Beacon Hill Savings building", "Harbour Video building"]
tags: ["production", "pier", "buildings", "environment"]
fields: {"area": "Wharf St city row", "level": "LVL_MV_Prologue_Pier", "status": "First four in engine", "lead": "Environment Art Lead", "updated": "2026-12-23"}
related: ["Dekogon street props pass", "Hero zone and poly budgets", "Signs and names register"]
source: "Thread \"Upgrade the pier's local buildings\" (Dec 23)"
unreal: {"level": "LVL_MV_Prologue_Pier", "assets": ["/Game/Megavan/Environment/Victoria/Street/LocalBuildings"], "actors": ["HB_LB_*"], "notes": "The 44 old pieces are hidden on DL_Pier_OldLayout, not deleted. Record: Saved/HarbourBlockin/localbuildings_first4.json. place_local_buildings.undo() brings them back."}
decisions: [{"date": "2026-12-23", "text": "Build the first four Wharf St buildings (Cormorant, Kingston, Beacon Hill, Harbour Video) from the approved mockup and show them in Unreal before the other ten.", "quote": "Build four first"}, {"date": "2026-12-23", "text": "Upgrade the pier's local buildings; each should be somewhat unique through clever asset reuse.", "quote": "They look too much like Minecraft. Each should be somewhat unique with clever asset reuse"}]
gallery:
  - src: /images/wharf-street-local-buildings/mockup-before-and-after.jpg
    caption: The approved mockup of the first four, under the old fronts
    kind: concept
    status: Approved
    date: 2026-12-23
    source: /mnt/project-files/local-buildings/mockup/1-before-and-after.jpg
  - src: /images/wharf-street-local-buildings/first-four-in-engine.jpg
    caption: The first four in the pier level, before and after
    kind: capture
    status: Working
    date: 2026-12-23
    source: /mnt/project-files/local-buildings/show/finished-four-before-and-after.jpg
---
## Now
Cormorant Diner, Kingston Radio & TV, Beacon Hill Savings and Harbour Video are in the pier level and saved. The other ten Wharf St fronts wait until Jordan has seen these four. After them come the heritage lane, the back row and Belleville. Not committed to Diversion.

## Why the old ones looked blocky
302 of the 356 building pieces surveyed on Dec 23 are stretched engine cubes with the windows painted on by M_DKD_Facade.

## How it's built
- One kit of parts and one recipe per building. Real footprints, heights, shop names and approved signs are kept.
- Each building is three meshes: Shell (Nanite), Rooms (Nanite, lit rooms with the light painted into one texture) and Glass (not Nanite, because Nanite can't draw see-through materials).
- All buildings share five surface sets (brick, stone, slate, worn paint, big stains) and one colour palette. A new wall colour is a material setting, not a new texture.
- Each building has its own stain picture, seen square on from the street: contact shade, rain grime and worn edges.
- The approved Brunhold and Lookalong roof signs and the HARBOUR 11 television window are separate actors (HB_Ad_*) and never move. The buildings are shaped around them.

## Brightness
The Flying Otter stays the brightest warm mass, then this row, then the lots. Check with the otter_both camera, before against after.

Measured Dec 23 in that view (average linear brightness): Otter 0.089, row 0.072. Keep the row at or below about 0.072.

## Open
- Shadow edges under Beacon Hill's sills and window hoods look torn. In a test on Dec 23, `r.Shadow.Virtual.ResolutionLodBiasDirectional` at -1.5 (was 0) and `ResolutionLodBiasLocal` at -0.5 (was 1) mostly fixed it, with no measurable cost from the bank camera. Nothing was saved. It would change the whole level, so it needs timing in a wide view first.
- The two diner customers are simple up close.

## Files
/mnt/project-files/local-buildings/: mockup/, survey/ (real sizes of every building), tools/ (kit.py and recipes.py for the mockup, game/ for the models and Unreal scripts), for-unreal/ (packages), captures/, and the Art Director reviews.

## Gotchas
- Several old actors share a label (two Cormorant signs, doubled awnings). Match them by name and place, never by name alone.
- Smooth shading across bevelled edges makes flat trim look like shiny tubes. Weight the normals by face area.
- Small painted parts that share a tileable texture can load a blurred copy. T_LB_Worn never streams for that reason.
- In UE 5.9 the number of UV channels comes from StaticMeshEditorSubsystem, not from the mesh.
