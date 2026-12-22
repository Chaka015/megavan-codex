---
title: "Harbour Line build"
type: "build"
canon: "Canon"
summary: "The hanging Pacific Crown Transit skytrain: a steel box beam on 47 columns from Block 7 through Central and the Fairfield to the Ogden terminus, with two trains placed. Modelled and in the level Dec 10."
aliases: ["Skytrain build", "Hanging skytrain build"]
tags: ["production", "victoria", "skyline", "pac"]
fields: {"area": "[[Harbour Line]]", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead, Props Lead; Art Director reviews", "updated": "2026-12-10"}
related: ["Victoria skyline build", "Harbour Line", "Ogden Towers build", "Block 7 build", "Fairfield build", "Dunsmore Exchange build"]
unreal: {"assets": ["/Game/Megavan/Environment/Victoria/Skyline/Skytrain"], "actors": ["HB_VSK_ST_*"]}
decisions: [{"date": "2026-12-10", "text": "Skytrain static for now: steel box beam and hangers along the route, one three-car train at the pod tower station and one on the line near the city."}, {"date": "2026-12-10", "text": "The Ogden train sitting nose-in at the portal is OK."}, {"date": "2026-12-09", "text": "The line ends at the pod towers (station at 78 m); the track towards the Gate is cut."}, {"date": "2026-12-09", "text": "The skytrain hangs from the rail (a suspended monorail), not on top of it; the beam is steel (slim box section with bogie hangers)."}]
---
## Now
Modelled and in the level since Dec 10 (bucket 4d), locked by the Art Director, saved, not committed. Codex gallery filed on [[Harbour Line]].

## Spec
Stack: beam 2.2 m, air gap 3.2 m, car 3.3 m; beam top = platform + 8.7 m (Ogden 82.7, Fairfield 94.7, Block 7 70.7, Central 73.0). Route: about 3.1 km along the path, one track, clothoid-arc-clothoid curves, minimum radius 110 m, maximum grade 4.48%, no clashes, 47 columns 46-58 m apart. 48k triangles. Sodium lamp MIs at (1, 0.08, 0) x5 (higher clips white). Trains Train_T1 (Ogden, nose in the portal) and Train_T2 (leaving Block 7 north). Some infill towers moved to clear the line; the Central station box sits 4.5 m out of the tower face.

## Files
skyline-plan/skytrain-model/ (brief, AD reviews, import-log.md = the full record, skytrain_kit.py, route_skytrain.py and route/, build_skytrain.py, recut_central_station.py, skyline_bounds_dec10.json, in-level captures). Record Saved/HarbourBlockin/skytrain_model_touched.json.

## Gotchas
The sodium lamp needs a lens hanging off the beam or the hanger links hide it. SceneCapture auto-exposure clips emissive over about 10 to white.

## Open
Tower05 at view 2's left edge OK? T2 is only seen 11-26 degrees off end-on (add a side-on train later?). Night values: lift beam and car values, window cells 0.3-0.5, the Central strip blows white, lower the T1 east plate sill to 83.6 m.

Before trains can move: the train is one rigid 53 m mesh, so it has to be split into cars to follow the 110 m curves; the Fairfield T1 opening clears the car by only 0.13 m; and with one track, two trains can't pass. Jordan has not picked a train look: the placed train follows the Art Director's pick from round 1 (C).
