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
decisions: [{"date": "2026-12-23", "text": "The new Block 7 goes in the pier level. The old one is hidden, not deleted. Picked on a decision card."}, {"date": "2026-12-23", "text": "Target painting approved as the look for the new model: look only, today's sizes stay. The model is shown to Jordan before it goes in the level. Picked on a decision card."}, {"date": "2026-12-23", "text": "Take the extruding pods off Block 7: a very modern design on a very classical building, and they take away from what could be a more magnificent one. The idea may suit another type of building.", "quote": "These extruding sections from this building are not working for me"}, {"date": "2026-12-23", "text": "Block 7 and the Dunsmore Exchange get the Fairfield's night light and window setup next: light and windows only, and Block 7 keeps its amber light; new models still get a mockup first. Picked on a decision card."}, {"date": "2026-12-10", "text": "Megablock: the AD's pick, A massing with B's building-scale screen, in Pac gunmetal and concrete."}]
---
## New model (Dec 23)
Built in Blender from the approved painting. Jordan said to put it in on Dec 23 (decision card), and it is in the pier level.
- In the level: SM_VSK_B7_Shell_v5 (about 69,500 triangles), SM_VSK_B7_Crown_v2 and SM_VSK_B7_Lamps_v2. Same tiers, train opening, farm bands, screen place and mast. Every bay is 7.2 m with four windows between stone piers; cornice and stone railing at each setback; roof colonnade; no boxes on the walls.
- Painted light: one amber pool at the foot of each pier, stone left grey above.
- To swap it: hide the old shell, crown, lamps and SM_VSK_B7_NightLamps, leave the screen and its HOME advert alone.
- HOME reads the right way round on the new model. Known gap: seen from right beside the screen, its left and right brackets stop about 95 cm short of the wall. It can wait.
- No measurable frame cost, in alternating old and new pairs. The skytrain runs through the opening.
- Second round, in the level and saved Dec 23 (Art Director: lock): SM_VSK_B7_Shell_v5 and light picture T_VSK_B75_Wash. The pier-facing side has amber light, the front is less brown, and the empty name plate over each train opening is gone.
- From the Otter deck, the new Harbour Regent hotel covers most of the HOME advert.
- Gotcha: the pier sees the short faces so flat that only the sides of their stone piers show, and those read the wrong part of the light picture. `lean()` in build_b7.py tips their normals towards the face, so each is lit by its own pier's lamp.
- Files: project files skyline-light/models/block7/ (build_b7.py, paint_b7.py, holes.py, which finds faces that would vanish in Unreal, block7-model.jpg).

## Target painting (Dec 23)
Approved; it is in the gallery of [[Pacific Crown Residences, Block 7]] and at project files skyline-light/target-art/block7-hero-r3.png. It sets the look, not the sizes. No raised corner pylons, no boxes on the walls. Not to copy: uneven bays, lower lamps that start mid-wall, the one cyan window. The screen shows the approved HOME advert for Pacific Crown Residences, in the pier level since Dec 23.

## Now
Modelled and in the level since Dec 10 (bucket 4a), saved, not committed. Codex gallery filed. Night light and windows added Dec 23.

## Night light on the old model (Dec 23)
Hidden in the level since the new model went in; kept as the fallback.
- **Pods hidden**, not deleted (HB_VSK_B7_Pods), from Jordan's note. The level now uses SM_VSK_B7_Shell_v3 (Skyline/Block7): the `_v2` mesh without its bolted metal plates, which read as missing windows once the pods were gone.
- The skytrain scripts lay_tracks.py and place_line.py still name `_v2`; running them again brings the plates back.
- One amber lamp (2600 K) in every bay between the fins at 100, 140 and 170 m, nothing at 52 m. Same method as the [[Fairfield build]]: painted light (T_VSK_B7_Wash), M_VSK_WindowRooms, no real floods. The 18 old orange floods are at 0. No measurable frame cost.
- 15% of windows lit. The glow grows up to 2.1 times between 300 and 650 m, for the Otter deck. Farm glass, shopfronts, station hall and the screen are untouched.
- To change it: skyline_light.py, paint_light.py, make_lamps.py and look.json in project files skyline-light/for-unreal/. Import with a **blank level open**. `g.undo("B7")` puts the old look back.

## Layout
Centre world (-430, -485) m, yaw -15. Tiers: 0-52 m 124 x 92; 52-100 m 108 x 82; 100-140 m 90 x 68; 140-170 m 64 x 52; plant 170-186; mast to 214. Farm bands at 44-50 and 100-106 m. Screen 26 x 40 m on tier 2 north, z 108-148. Station hall through the tier-1 west wing (z 52-74, portals north and south), platform 62 m, beam slot 69-72, the beam leaving north straight to Central. 28k triangles.

## Files
skyline-plan/centrepieces/megablock-r2/ (brief, AD reviews, bases, Gemini images, design sheet with modelling spec) and skyline-plan/block7-model/ (build_block7.py, preview_block7.py, build_report.json, AD reviews, in-level captures). Gemini chat a3a559da5f10cc91. Record Saved/HarbourBlockin/block7_model_touched.json.

## Open
Cap the S2 infill near Block 7 at about 150 m (a dark tower behind it steals dominance); warm-only shop signs.
