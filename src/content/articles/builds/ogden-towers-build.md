---
title: "Ogden Towers build"
type: "build"
canon: "Canon"
summary: "The twin pod towers, Ogden Towers and HARBOUR 11: octagonal ribbed concrete shafts with big top pods, a slung pod, the HARBOUR 11 screen and the Harbour Line terminus. Rev 2 in the level Dec 10."
aliases: ["Pod towers build"]
tags: ["production", "victoria", "skyline"]
fields: {"area": "[[Ogden Towers]]", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead; Art Director reviews", "updated": "2026-12-23"}
related: ["Victoria skyline build", "Ogden Towers", "HARBOUR 11", "Harbour Line build"]
unreal: {"assets": ["/Game/Megavan/Environment/Victoria/Skyline/PodTowers"], "actors": ["HB_VSK_PT_*"], "location": {"x": 78000, "y": -83000, "z": 0}}
decisions: [{"date": "2026-12-23", "text": "Target painting approved as the look for the new model: look only, today's sizes stay. The model is shown to Jordan before it goes in the level. Picked on a decision card."}, {"date": "2026-12-23", "text": "Gets the same night light and window setup as the Fairfield, Dunsmore Exchange and Block 7: light and windows only. Picked on a decision card."}, {"date": "2026-12-10", "text": "Import rev 2."}, {"date": "2026-12-10", "text": "Bigger top pods, prominent."}, {"date": "2026-12-10", "text": "Pod tower layout locked: get modelling. Free but light downloads are fine; check what we own first.", "quote": "free but light downloads are fine - check what we already own as well."}]
---
## Target painting (Dec 23)
Approved; it is in the gallery of [[Ogden Towers]] and at project files skyline-light/target-art/ogden-hero-r2.png. It sets the look, not the sizes. Not to copy: the painted window grid, the bridge brackets, the plinth stairs.

## Now
Rev 2 imported and saved on Dec 10 (about 7 PM PT), not committed. The Outliner folder package was not saved, so the actors keep their Harbour_Skyline/PodTowers folder only once the level is saved.

## Night light and windows (Dec 23)
In the pier level, saved, shown to Jordan, waiting on a look. Art Director: lock with notes. The lamps modelled under each pod now light the shafts: the port tower amber (2700 K), the TV tower white (4800 K), so the two look different. More pod windows are lit since the evening of Dec 23 (LitFraction 2.6 on MI_VSK_OG_PodRooms). The rust-brown louvres stay dim. Same method as the [[Fairfield build]]; no measurable frame cost. The HARBOUR 11 screen is untouched.
- To change it: skyline_light.py, paint_light.py, make_lamps.py and look.json in project files skyline-light/for-unreal/. Import with a **blank level open**. `g.undo("OG")` puts the old look back.

## Spec (rev 2)
Origin world (780, -830, 0) m, mirrored Y. Tall tower T1 (165 m) at (766, -856); short T2 (130 m) at (796, -802). Octagonal ribbed concrete shafts, 45 and 35 floors at 3.6 m. Tall: top pod R27 at z 126-146, crown drum R20 to 165. Short: full top pod R23 at z 112-130; a slung pod at z 92-106 with no dish. Granite plinth 100 x 62 m aligned to the track. Station hall 16 m wide at z 72-87 (platform 74.0, portal 73.5-85.5). HARBOUR 11 screen 24 x 18 m (4:3) on T2's yaw-135 facet, z 40-58. About 37k triangles. No owned rooftop kit reads at 1.2 km, so nothing was downloaded.

## Files
skyline-plan/podtower-model/ (brief with AD changes and fixes, AD reviews, build_podtowers.py, preview_podtowers.py, fbx/, previews r1 and r2, in-level captures). Record Saved/HarbourBlockin/podtowers_model_touched.json.

## Open
Materials: sodium lamps barely read at night. The tall port tower (a Pac concession) may get gunmetal trim and a Pac plate; the HARBOUR 11 tower stays grey steel and rust-brown; its screen cool white on navy, dim. The terminus plate reads Ogden.
