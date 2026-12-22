---
title: "Harbour Line build"
type: "build"
canon: "Canon"
summary: "The hanging skytrain: a steel box beam on 47 columns from Block 7 through Central and the Fairfield to the Ogden terminus, with two trains placed. Modelled and in the level Dec 10."
aliases: ["Skytrain build", "Hanging skytrain build"]
tags: ["production", "victoria", "skyline", "pac"]
fields: {"area": "[[Harbour Line]]", "level": "LVL_MV_Prologue_Pier", "status": "In progress: stations and dark stretch, for the trailer", "lead": "Environment Art Lead, Props Lead; Art Director reviews", "updated": "2026-12-22"}
related: ["Victoria skyline build", "Harbour Line", "Ogden Towers build", "Block 7 build", "Fairfield build", "Dunsmore Exchange build"]
unreal: {"assets": ["/Game/Megavan/Environment/Victoria/Skyline/Skytrain", "/Game/Megavan/Props/Vehicles/HarbourLineTrain"], "actors": ["HB_VSK_ST_*"]}
decisions: [{"date": "2026-12-22", "text": "The skytrain gets finished after all: it is needed for the trailer. Replaces the same morning's call to park it.", "quote": "well finish the work... We need it for the trailer. Keep going."}, {"date": "2026-12-22", "superseded": true, "text": "The skytrain goes on the back burner at a logical stopping point. It is only needed for quick shots, not playable space; the focus is prologue gameplay and cinematics.", "quote": "let's wrap up these shots (train & alley) at a logical conclusion; put them on backburner; keep focused on prologue gameplay and cinematics"}, {"date": "2026-12-22", "text": "The station and dark stretch mockups are approved to build: one shared 4 m platform between the tracks in each station, Central open straight through, and an enclosed steel stretch of about 400 m."}, {"date": "2026-12-22", "text": "The two-track route and its night lighting are approved, from the preview pictures in Unreal."}, {"date": "2026-12-22", "text": "Stations and the dark stretch are shown as mockups before anything is built.", "quote": "i want to see mockups before we build them"}, {"date": "2026-12-21", "text": "Round 2 train look approved, with a larger bottom: the dark underside is 0.8 m deep.", "quote": "These are approved - tho the bottom of the train i fel should be a little larger."}, {"date": "2026-12-21", "text": "Don't push the red light in the train's windows and cabin pictures; keep it subtle.", "quote": "i love the train design sheet - we don't need to highlight the red lights on the interior in these photos tho. it seems a bit much"}, {"date": "2026-12-21", "text": "Five cars per train, all in the same colours with varied ads; a flat subway face with paired round headlights, a lit destination sign and ribbed metal sides."}, {"date": "2026-12-21", "text": "Add a dark tunnel stretch of about 400 m between Fairfield and Block 7. No plans yet to be on the train there.", "quote": "sure yeah - tho no current plans to be on the train there yet"}, {"date": "2026-12-21", "text": "Skytrain look: the cream, yellow and navy version, closest to the bus photos, with the interior tint of the city-light picture. Hang it closer to the rail, make it rectangular from the front and a bit wider than a subway car, and give it better subway-style doors.", "quote": "it hangs too low from the rail. And it's too bus shaped - I want these a bit wider than your normal subway. rectangular from the front"}, {"date": "2026-12-21", "text": "Two trains run in opposite directions, so the line needs two tracks.", "quote": "we need 2 - going both ways"}, {"date": "2026-12-10", "text": "Skytrain static for now: steel box beam and hangers along the route, one three-car train at the pod tower station and one on the line near the city."}, {"date": "2026-12-10", "text": "The Ogden train sitting nose-in at the portal is OK."}, {"date": "2026-12-09", "text": "The line ends at the pod towers (station at 78 m); the track towards the Gate is cut."}, {"date": "2026-12-09", "text": "The skytrain hangs from the rail (a suspended monorail), not on top of it; the beam is steel (slim box section with bogie hangers)."}]
---
## Now
**Being finished for the trailer (Jordan, Dec 22).**

- **Ready for a shot:** the train and both tracks with their night lighting, on the approved line. Nothing is placed in a level: `lay_tracks.py` with MODE = "preview" puts everything into LVL_MV_Prologue_Pier as temporary actors, and "clear" takes them out. The approved version of the script and route is kept in for-unreal/approved-route-n6/.
- **In progress:** the stations and the dark stretch. The pieces, their Unreal import script and cut copies of ten buildings are ready to import (for-unreal/README.md, first section). The Art Director passed the design with fixes, which are made.
- **Not started:** placing the line for good, trains moving, collision, ad art.

**Waiting on Jordan, with the Unreal pictures:** both tracks move 4 m sideways from the approved line to fit the station halls. Central's platform sticks out 12 m north and 18 m south of the tower, not the 3 m in the approved mockup, because the passage is 57 m deep and not 82. One infill tower (HB_VSK_CF_S3_Tower03) has to move about 5.5 m.

The older line below is what's in the level today. Modelled and in the level since Dec 10 (bucket 4d), locked by the Art Director, saved, not committed. Codex gallery filed on [[Harbour Line]].

## Spec
Stack: beam 2.2 m, air gap 3.2 m, car 3.3 m; beam top = platform + 8.7 m (Ogden 82.7, Fairfield 94.7, Block 7 70.7, Central 73.0). Route: about 3.1 km along the path, one track, clothoid-arc-clothoid curves, minimum radius 110 m, maximum grade 4.48%, no clashes, 47 columns 46-58 m apart. 48k triangles. Sodium lamp MIs at (1, 0.08, 0) x5 (higher clips white). Trains Train_T1 (Ogden, nose in the portal) and Train_T2 (leaving Block 7 north). Some infill towers moved to clear the line; the Central station box sits 4.5 m out of the tower face.

## New train and tracks
Two trains going both ways, so the line needs a second track. Cream, yellow and navy from Jordan's circa-1990 city bus photos. Rectangular from the front, a bit wider than a normal subway car, built for crowds, with proper subway-style side doors. It hangs closer to the rail than the current 3.2 m gap. Inside, a red glow that station and city light washes into; in dark tunnels it becomes an uncomfortable, oppressive red.

Five cars per train. A flat subway face with paired round headlights, a lit destination sign and ribbed metal sides. Every train has the same colours; the ads vary. About 400 m of the curve between Fairfield and Block 7 gets enclosed as a dark tunnel (roughly 25 seconds at 60 km/h); nothing is planned to happen on the train there yet. The final train, both tracks and the interior are built as AAA assets. The approved pictures and design sheet v5 are in the [[Harbour Line]] gallery.

**Final train model (in Unreal since Dec 21, not placed in any level):** `/Game/Megavan/Props/Vehicles/HarbourLineTrain`. Parts SM_HBL_Car_End, Car_Mid, Int_End, Int_Mid, Glass_End, Glass_Mid, DoorLeaf_L, DoorLeaf_R, DoorGlass, Bogie, Bellows and Beam6, each under 120k triangles. The Art Director has locked the outside, the signs and the tunnel cabin; the city-lit cabin needs one more look in the level's own light. Glass is separate because Nanite doesn't take see-through materials. Every car part pivots on the beam centreline at the beam's underside, so a car can ride a path along the beam. Stripes and the painted name are part of the Livery material, not floating decals. Files: skyline-plan/skytrain-final/ (harbour_train.py, for-unreal/README.md, signs/ with the lettering as SVG).

**Two tracks (route and night lighting approved Dec 22, not placed in the level yet):** tracks 8 m apart on T-shaped columns that stand between them. Checked against building positions exported from the level on Dec 21: nothing is within 3.7 m of either track in the open air, and the line only overlaps the stations it runs through (Ogden, Fairfield, Block 7, Central), which still have to be cut open. Beam top is platform + 6.15 m. Least gap between a moving train and a column: 0.94 m. All column feet reach the ground; the ground rise has no collision, so line traces pass through it. Column pieces: SM_HBL_ColHead, ColFlare, ColShaft6, ColBase, in the train's Unreal folder.

**Night lighting:** amber lamps on every column, a pale wash on the train's cream and yellow from lamps under its gutter, and simple glow cards standing in for column lamps more than 700 m away. 98 lights in the preview, none casting shadows, with GPU time close to normal variation. The lamps are proper fittings (ColLamp, GutterLamp, CabLamp), reviewed by the Art Director on Dec 22; the side and cab lamps have small close-up fixes left. Values are in for-unreal/import_harbour_train.py and lay_tracks.py.

**Stations and dark stretch:** mockups approved Dec 22 (skytrain-final/mockups/); build in progress, see Now. Files for the route: skytrain-final/route2/ and track-kit/.

**Train clearances:** the train is about 3.7 m wide over the doors and its floor sits 3.85 m under the beam's underside.

## Files
skyline-plan/skytrain-model/ (brief, AD reviews, import-log.md = the full record, skytrain_kit.py, route_skytrain.py and route/, build_skytrain.py, recut_central_station.py, skyline_bounds_dec10.json, in-level captures). Record Saved/HarbourBlockin/skytrain_model_touched.json.

## Gotchas
Train: each placed part needs its own Custom Primitive Data 0 (any number from 0 to 7), or every car shows the same dirt. The train FBX files are mirrored left to right for Unreal, so lettering that reads correctly in the Blender source is not proof that it will in Unreal; check it there. The glass material is expensive (about 1,990 pixel instructions). No collision yet, which riding will need.

The sodium lamp needs a lens hanging off the beam or the hanger links hide it. SceneCapture auto-exposure clips emissive over about 10 to white.

## Open
Tower05 at view 2's left edge OK? T2 is only seen 11-26 degrees off end-on (add a side-on train later?). Night values: lift beam and car values, window cells 0.3-0.5, the Central strip blows white, lower the T1 east plate sill to 83.6 m.

Before trains can move: the train is one rigid 53 m mesh, so it has to be split into cars to follow the 110 m curves; the Fairfield T1 opening clears the car by only 0.13 m; and with one track, two trains can't pass. The placed train is a placeholder; the new train above replaces it.
