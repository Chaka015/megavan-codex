---
title: "Dekogon street props pass"
type: "build"
canon: "Canon"
summary: "Dressing the pier's city row and heritage fronts with Dekogon's free City Street Props, re-signed with our own names and lit to sit under the Otter."
aliases: ["Deko pass", "City row dressing", "Dekogon pass"]
tags: ["production", "pier", "props", "signs"]
fields: {"area": "City row and heritage street", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead", "updated": "2026-12-11"}
related: ["Signs and names register", "Harbourfront walkway and lots build", "Parked to-do"]
source: "Thread \"Dress pier buildings with Dekogon street props\" (Dec 10-11)"
unreal: {"level": "LVL_MV_Prologue_Pier", "assets": ["/Game/Megavan/Environment/Victoria/Street/DekoDress", "/Game/Deko_MatrixDemo"], "actors": ["Her_Bldg_03..09"], "notes": "Raw pack /Game/Deko_MatrixDemo is untracked; never ship its shop sets as they are (modern Deko brands). Record of placed and retired actors: Saved/HarbourBlockin/dekopass_touched.json."}
decisions: [{"date": "2026-12-10", "text": "Keep MURPHIE'S and BARD & BROKER as they are; don't raise renaming them again.", "quote": "Nah they're good"}, {"date": "2026-12-10", "text": "Build the city row and heritage fronts with our names.", "quote": "k"}, {"date": "2026-12-10", "text": "Start the Dekogon pass (parked since Dec 8).", "quote": "lets get ... dekogon street props"}]
---
## Now
City row done and saved Dec 11 (145 packages); heritage north half (Her_Bldg_03-09) done and saved (242 packages). Not committed to Diversion. AD round 2 fixes done; compare sheets sent to Jordan. Her_Bldg_10-18 keep their Dec 5 signs (renames are Jordan's call); Her_Bldg_00-02 untouched because their awnings don't line up.

## Signs placed
Heritage boards: CLOVER POINT HOTEL, SIMCOE, BLANSHARD & SONS, COOK ST SEED, MOSS ST CLOCKMAKER (blade), CHATHAM. Full list in [[Signs and names register]].

## How it's built
- Sign faces use our M_DKD_SignFace (Face texture, EmissiveStrength/Tint, Wet, MirrorU0/U1/Side). Dekogon's MM_Master_01 renders boards flat grey with any albedo.
- Blade signs share one UV island for both faces: MirrorSide 1 for Sign_A and Sign_C, 0 for Sign_B and Sign_E (checked both sides, unlit).
- BoardM fascia: yaw = building yaw + 180.
- Awning lettering off: copy the MI, Mask Multi index 2 = 0, layer 0+2 Multiply = colour (MI_DKD_Awning_*).
- Facade transom cyan/green panels are hard-coded in M_Heritage_Facade_v3; our copy M_DKD_Facade drops them. Per-front MI_DKD_Facade_F## sets ShopIntensity (lit 0.6, dim 0.3, dark 0.04-0.06). Every MI_Facade_* in X -26000..-5000 is on DKD copies now.
- Emissive caps against the Otter sign (MI_OTP_SignFace 2.2): heroes 1.1, lightboxes 0.55.

## Files
/mnt/project-files/deko-pass/ (faces/faces_spec.json, build/dkd.py and gen.py, AD reviews, compare sheets). Build module on Jordan's PC: Saved/HarbourBlockin/dkd.py. Five shots in the Codex since Dec 10.

## Gotchas
- Recompiling M_DKD_Facade and a level-wide swap in one call froze the editor for about five minutes: run them separately.
- A capture right after a texture reimport can show the old face.
- F07 HARBOURVIDEO is scale 3.0 / u+170 / z500 (dkd.py's plan still says 3.6 / 220).

## Open
Round 2: wall lamps and bank lanterns plus three small lights, more wear, a 1989 street layer, a rain capture.
