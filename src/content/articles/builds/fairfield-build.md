---
title: "Fairfield build"
type: "build"
canon: "Canon"
summary: "The Fairfield sky-bridge cluster: four towers (168-242 m) joined by a curved bridge, low copper lantern crowns and a mirrored pair of big screens. Modelled and in the level Dec 10."
aliases: ["Sky-bridge cluster build", "Glass Walk build"]
tags: ["production", "victoria", "skyline"]
fields: {"area": "[[The Fairfield]]", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead; Art Director reviews", "updated": "2026-12-23"}
related: ["Victoria skyline build", "The Fairfield", "Harbour Line build"]
unreal: {"assets": ["/Game/Megavan/Environment/Victoria/Skyline/SkyBridge"], "actors": ["HB_VSK_SB_*"], "location": {"x": 41400, "y": -98000, "z": 0}}
decisions: [{"date": "2026-12-23", "text": "Put the new Fairfield model in the pier level. Picked on a decision card."}, {"date": "2026-12-23", "text": "Target painting approved as the look for the new model: look only, today's sizes stay. The model is shown to Jordan before it goes in the level. Picked on a decision card."}, {"date": "2026-12-23", "text": "Make the Fairfield brighter from the Otter deck before moving to the other buildings. Picked on a decision card."}, {"date": "2026-12-23", "text": "Fairfield first: a night light and window test on this building before the other signature buildings, with before and after pictures. New models still get a mockup first. Picked on a decision card."}, {"date": "2026-12-10", "text": "Sky-bridge: round-1 option A with B's low copper lantern crowns and the screen pair below the bridge; one AD-locked sheet first to fix the screen centring."}, {"date": "2026-12-09", "text": "Screen pair approved: below the bridge on the tallest inner tower, with a matching screen on the other inner tower, same side, for symmetry.", "quote": "Love them both"}]
---
## New model (Dec 23)
Built in Blender from the approved painting, in the pier level and saved since Dec 23, not committed to Diversion. Jordan has the before and after pictures. Clearly better up close, a modest step up from the Otter deck.
- Eight meshes, 139,088 triangles: SM_VSK_SB_Podium_v2, Tower1_v3 to Tower4_v3, Bridge_v3, Crowns_v3, Station_v4. Same sizes and train openings; both screens stay as they are.
- Frame time: +0.1 ms (middle of six old and new pairs), inside the 0.2 ms limit. The adverts read correctly and the train line runs through the station.
- **Second round, in the level and saved Dec 23** (Art Director: lock): Bridge_v3, Crowns_v3 and Station_v4. The station had lost its glow because its new glass stood 26 cm behind the train hall's own wall (the hall's outer face is 7.96 m from the line's centre), so the front moved 55 cm out. The masts have a solid core so they don't break up at a distance, the glazing bars are fewer and thicker, and 25% of windows are lit instead of 18%. Package: project files skyline-light/models/signature-models-dec23-v7.zip; `g.refit("FF", back=True)` goes back.
- Checked in Play from the Otter deck, walking and panning: the glass flickers no more than the older buildings beside it. If anything is softened later, start with the pale roof edge of the right-hand arch.
- The old model is hidden, with six lamp boxes above the screens. lay_tracks.py and place_line.py put the old `_v2` meshes back if they are run again.
- Files: project files skyline-light/models/fairfield/ (build_ff.py, paint_ff.py, fairfield-model.jpg).

## Target painting (Dec 23)
Approved; it is in the gallery of [[The Fairfield]] and at project files skyline-light/target-art/fairfield-hero-r1.png. It sets the look, not the sizes. Not to copy: painted window counts, the ironwork under the skytrain beam (keep the existing beam and its clearances).

## The Dec 10 model
Hidden in the level since the new model went in; kept as the fallback. Built, imported and saved on Dec 10 (bucket 2 of the overnight buildup), not committed. The night light and window test is in the level since Dec 23, and Jordan has moved on to the next buildings with it.

## Night light and windows (Dec 23)
- **Painted light, not lamps.** Lighting it with 101 real floods cost 2.3 ms a frame, so they were taken out. The light is painted into a copy of the stone material (M_VSK_WallWash) from one 1024 x 512 picture (T_VSK_SB_Wash). Frame time at the Otter deck view: 6.20 ms before, 6.22 after. The four old orange floods (HB_VSK_NL_Fairfield_0 to 3) are at 0, and plain iron boxes (HB_VSK_NL_FF_*) stand in for the lamp troughs.
- **Shared window.** M_VSK_WindowRooms shows a room with depth, blinds, curtains and mixed bulbs behind each window. It needs one UV1 tile per window. No measurable cost.
- Assets are in Skyline/Shared. The [[Dunsmore Exchange build|Dunsmore Exchange]] and [[Block 7 build|Block 7]] use the same two masters, so never edit those for one building; M_HB_WorldAligned_Wet and the old instances are unchanged.
- **Stronger with distance.** From the deck the haze hid it, so the glow grows between 600 m and 1100 m from the camera (FarGlow, FarStart and FarEnd on the material instances: stone 2.8, copper 2.0, windows and bridge 1.8). Nearer than 600 m it adds nothing. Set these per building and distance; don't copy them.
- To repaint: make_lights.py, then g.repaint() in fairfield_test.py with a **blank level open** (importing with the pier open has crashed the editor). g.undo() puts the old look back. Files, pictures and plan: project files fairfield-test/.
- Known weakness: the lowest part of the towers is still faint from the deck, where the haze is thickest.

## Screen adverts (Dec 23)
Approved, placed and saved in the pier level, not committed to Diversion. Checked in Play on Dec 23: both screens change every 20 seconds, row by row from the top, and the pictures load sharp. Each screen (HB_VSK_SB_Screen_T3 on the left from the pier, _T2 on the right) gets its own material in slot 1: MI_AdPair_Fairfield_T3 and _T2 in Props/AdScreens. Both screens share MI_VSK_SB_Screen, so never edit that one. Its picture coordinates run right to left, so the two advert materials have Flip on; a new screen mesh may need it off. The new Fairfield model kept both screens as they are, so the adverts stayed put. Their textures are set to never stream, because Unreal loaded small blurry copies at first. The boards are 110 x 250 lamps, one every 20 cm, and swap adverts every 20 seconds. Files: project files fairfield-ads/ and ad-screens/for-unreal-r2/ (place_ads_fairfield.py).

## Layout
Unreal-local origin at world (414, -980, 0) m, mirrored Y. Towers along the line (yaw 204) at s 0, 72, 140 and 214 with heights 168, 242, 206 and 182 m and 30 m faces. Bridge soffit 162 - 0.00133(s-106)^2, a 9.6 m section, spans in the gaps only. Screens 22 x 50 m, z 104-154, centred on the fronts of T2 and T3 and mirrored about s 106. Podium 258 x 60 x 34 m. Station hall s 76-136, z 84-99.

Skytrain contract: beam z 93-96 through portals; car and hanger 6.5 m at most; platform at 86 m. Viewport check camera (cm): (-5400, 7100, 3100), yaw -66, pitch 7.5, hFOV 22.

## Files
skyline-plan/skybridge-model/ (brief with AD changes, material intent, import log, build_skybridge.py, preview_skybridge.py, sheet-elevation.png, AD reviews, in-level captures); skyline-plan/centrepieces/skybridge-r2/ (screen-pair-b.png, ad-note-screens.md). Record Saved/HarbourBlockin/skybridge_model_touched.json.

## Open
An optional peaked crown cap (+13.5 m).
