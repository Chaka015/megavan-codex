---
title: "Block 7 build"
type: "build"
canon: "Canon"
summary: "Pacific Crown Residences, Block 7: the Pac megablock (about 186 m to the plant, mast to 214 m) with pods, farm bands, a building-scale screen and a skytrain station hall. Modelled and in the level Dec 10."
aliases: ["Pac megablock build", "Megablock build"]
tags: ["production", "victoria", "skyline", "pac"]
fields: {"area": "[[Pacific Crown Residences, Block 7]]", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead; Art Director reviews", "updated": "2026-12-23"}
related: ["Victoria skyline build", "Pacific Crown Residences, Block 7", "Pacific Crown", "Harbour Line build"]
unreal: {"assets": ["/Game/Megavan/Environment/Victoria/Skyline/Block7"], "actors": ["HB_VSK_B7_*"], "location": {"x": -43000, "y": -48500, "z": 0}}
decisions: [{"date": "2026-12-23", "text": "Take the extruding pods off Block 7: a very modern design on a very classical building, and they take away from what could be a more magnificent one. The idea may suit another type of building.", "quote": "These extruding sections from this building are not working for me"}, {"date": "2026-12-23", "text": "Block 7 and the Dunsmore Exchange get the Fairfield's night light and window setup next: light and windows only, and Block 7 keeps its amber light; new models still get a mockup first. Picked on a decision card."}, {"date": "2026-12-10", "text": "Megablock: the AD's pick, A massing with B's building-scale screen, in Pac gunmetal and concrete."}]
---
## Now
Modelled and in the level since Dec 10 (bucket 4a), saved, not committed. Codex gallery filed. Night light and windows added Dec 23.

## Night light and windows (Dec 23)
- **Changing now:** the pods (HB_VSK_B7_Pods) get hidden, not deleted; the wall behind them is complete. One amber lamp stands in every bay between the fins at 100, 140 and 170 m, evenly spaced, and nothing at 52 m. Queued for Unreal, not in the level yet; the lines below describe what is there until it runs.
- Same method as the [[Fairfield build]]: amber light (2600 K) painted into the concrete and the pods (T_VSK_B7_Wash, T_VSK_B7_PodWash), M_VSK_WindowRooms for the windows, no real floods. The 18 old orange floods are at 0. Frame cost -0.07 ms (median of 6 alternating pairs), so none measurable.
- 15% of windows lit. The glow grows up to 2.1 times between 300 and 650 m, for the Otter deck. The lamps are one mesh, SM_VSK_B7_NightLamps. Pod metal is 1.8 times lighter so the pods read. Farm glass, shopfronts, station hall and the blank screen are untouched.
- To change it: skyline_light.py, paint_light.py, make_lamps.py and look.json in project files skyline-light/for-unreal/. Import with a **blank level open**. g.undo("B7") puts the old look back.
- The main mesh in the level is the `_v2` copy in Props/Vehicles/HarbourLineTrain/Stations, not the one in Skyline/Block7. Same windows and UVs; only the train openings differ.
- Art Director: lock with notes. Next round: roof plant light 0.6 to 0.35, top tier lamps up 10%, the 52 m row 0.7 to 0.55.

## Layout
Centre world (-430, -485) m, yaw -15. Tiers: 0-52 m 124 x 92; 52-100 m 108 x 82; 100-140 m 90 x 68; 140-170 m 64 x 52; plant 170-186; mast to 214. Farm bands at 44-50 and 100-106 m. Screen 26 x 40 m on tier 2 north, z 108-148. Station hall through the tier-1 west wing (z 52-74, portals north and south), platform 62 m, beam slot 69-72, the beam leaving north straight to Central. 28k triangles.

## Files
skyline-plan/centrepieces/megablock-r2/ (brief, AD reviews, bases, Gemini images, design sheet with modelling spec) and skyline-plan/block7-model/ (build_block7.py, preview_block7.py, build_report.json, AD reviews, in-level captures). Gemini chat a3a559da5f10cc91. Record Saved/HarbourBlockin/block7_model_touched.json.

## Open
Cap the S2 infill near Block 7 at about 150 m (a dark tower behind it steals dominance); warm-only shop signs; the screen picture (Lead Writer).
