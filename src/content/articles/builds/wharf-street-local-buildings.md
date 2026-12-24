---
title: "Wharf Street local buildings"
type: "build"
canon: "Canon"
summary: "Replacing the pier's ordinary city buildings, which were stretched cubes, with modelled ones made from one shared set of parts. All fourteen Wharf St fronts are in the level."
aliases: ["Local buildings", "Wharf St row", "City row rebuild", "Cormorant Diner building", "Kingston building", "Beacon Hill Savings building", "Harbour Video building"]
tags: ["production", "pier", "buildings", "environment"]
fields: {"area": "Wharf St city row", "level": "LVL_MV_Prologue_Pier", "status": "All fourteen in engine", "lead": "Environment Art Lead", "updated": "2026-12-23"}
related: ["Heritage lane buildings", "Dekogon street props pass", "Hero zone and poly budgets", "Signs and names register"]
source: "Thread \"Upgrade the pier's local buildings\" (Dec 23)"
unreal: {"level": "LVL_MV_Prologue_Pier", "assets": ["/Game/Megavan/Environment/Victoria/Street/LocalBuildings"], "actors": ["HB_LB_*"], "notes": "The 133 old pieces are hidden on DL_Pier_OldLayout, not deleted. Records: Saved/HarbourBlockin/localbuildings_first4.json (undo with place_local_buildings.undo()) and localbuildings_next10.json (undo with place_next_ten.undo())."}
decisions: [{"date": "2026-12-23", "text": "Move and dim HB_WF_SW_Fill_5, the fill light that washed out the View St Drugs front.", "quote": "Move and dim it"}, {"date": "2026-12-23", "text": "Build the other ten Wharf St buildings the same way as the first four.", "quote": "Build the other ten"}, {"date": "2026-12-23", "text": "Build the first four Wharf St buildings (Cormorant, Kingston, Beacon Hill, Harbour Video) from the approved mockup and show them in Unreal before the other ten.", "quote": "Build four first"}, {"date": "2026-12-23", "text": "Upgrade the pier's local buildings; each should be somewhat unique through clever asset reuse.", "quote": "They look too much like Minecraft. Each should be somewhat unique with clever asset reuse"}]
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
  - src: /images/wharf-street-local-buildings/other-ten-in-engine.jpg
    caption: The other ten in the pier level, before and after
    kind: capture
    status: Working
    date: 2026-12-23
    source: /mnt/project-files/local-buildings/show/other-ten-before-and-after.jpg
  - src: /images/wharf-street-local-buildings/view-st-drugs-light.jpg
    caption: View St Drugs before and after its fill light was moved and dimmed
    kind: capture
    status: Working
    date: 2026-12-23
    source: /mnt/project-files/local-buildings/show/view-st-drugs-light-before-and-after.jpg
---
## Now
All fourteen Wharf St buildings are in the pier level and saved: Broughton, Pandora, To Let, Yates, Cormorant, Kingston, Beacon Hill, Harbour Video, Wharf St Pawn, View St Drugs, Langley, Trounce Alley, Oak Harbour and Broad St. The last tidy-up (Langley's hanging sign redrawn, overlapping posters separated, newer shop doors on Cormorant, Kingston and Harbour Video) was imported and checked in the pier on Dec 23. The row is finished apart from the open points below. Not committed to Diversion.

The [heritage lane](/wiki/heritage-lane-buildings/), the back row and Belleville are parked until after the demo (Jordan, Dec 23), because their detail can't be seen from the playable area.

## The View St Drugs light
`HB_WF_SW_Fill_5`, one of six fill lights along the south lawn and street, bleached this front (the old one too). Switching it off made the white spot disappear. On Dec 23 it moved from (-15000, 1800, 1400) at 380 candela to (-14690, 1467, 1400) at 130. The upper front dropped from 0.39 to 0.17 average linear brightness, and the front no longer stands out against the Otter from the raised lawn view. The lawn and car park beside it are slightly darker. The other five fills are still at 380. To put it back, run `drugs_light.undo()`; the script is in `tools/game/`.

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

Measured Dec 23 in that view (average linear brightness), with all fourteen in: Otter 0.089, row 0.074.

The row costs about 0.3 ms of GPU time more than the old fronts, from the two across-the-street cameras.

## Open
- Shadow edges under Beacon Hill's sills and window hoods look torn. In a test on Dec 23, `r.Shadow.Virtual.ResolutionLodBiasDirectional` at -1.5 (was 0) and `ResolutionLodBiasLocal` at -0.5 (was 1) mostly fixed it, with no measurable cost from the bank camera. Nothing was saved. It would change the whole level, so it needs Jordan's yes. From the two across-the-street cameras it cost 0.02 to 0.03 ms, within the noise, and on To Let it looked only slightly crisper.
- Small things that can wait: the two diner customers are simple up close, one poster at Kingston's hi-fi shop is partly hidden by the door frame, and Harbour Video's posters sit behind the tape shelves.

## Files
/mnt/project-files/local-buildings/: mockup/, survey/ (real sizes of every building), tools/ (kit.py and recipes.py for the mockup, game/ for the models and Unreal scripts), for-unreal/ (packages), captures/, and the Art Director reviews.

## Gotchas
- Unreal draws one side of a face. Five hanging signs came in blank because their lettering faced inward, and a preview that draws both sides hid it. Previews now hide back faces.
- Noise for worn paint has to be smooth. Blocky noise shows up as grey squares on pale paint.
- Scaffold poles and fire escape bars go in the Glass mesh, which casts no shadow, because thin shadows break up.
- The two script folders each have a `settings.py`. Use a fresh editor session when switching between them.
- Several old actors share a label (two Cormorant signs, doubled awnings). Match them by name and place, never by name alone.
- Smooth shading across bevelled edges makes flat trim look like shiny tubes. Weight the normals by face area.
- Small painted parts that share a tileable texture can load a blurred copy. T_LB_Worn never streams for that reason.
- In UE 5.9 the number of UV channels comes from StaticMeshEditorSubsystem, not from the mesh.
