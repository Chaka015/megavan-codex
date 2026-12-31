---
title: "Otter forecourt build"
type: "build"
canon: "Canon"
summary: "The cobble plaza, promenade and market row in front of the Flying Otter: greybox, lighting and hero modelling done and signed off Dec 10. Saved, not committed."
aliases: ["Forecourt plaza", "Forecourt AAA"]
tags: ["production", "pier", "forecourt", "victoria"]
fields: {"area": "[[Victoria harbourfront]]", "level": "LVL_MV_Prologue_Pier", "status": "Done", "lead": "Environment Art Lead with Props, VFX, Audio, Cinematics, Writer; Art Director reviews", "updated": "2026-12-30"}
related: ["The Flying Otter build", "Bluff park build", "Booth and cart upgrade", "Hero zone and poly budgets"]
unreal: {"level": "/Game/Megavan/Levels/LVL_MV_Prologue_Pier", "assets": ["/Game/Megavan/Environment/Harbour/Waterfront/Forecourt", "/Game/MC_Sample"], "actors": ["HB_WF_FA_*", "*_Hero"], "location": {"x": -7950, "y": 9350, "z": 13}, "notes": "Outliner Harbour_Waterfront/ForecourtAAA, data layer DL_HB_Waterfront. Location is the fountain."}
decisions: [{"date": "2026-12-30", "text": "Lower the car park hedge beside the HARBOUR 11 news crew to 50 cm, with a leafier surface on the hedges around the plaza and car park. Picked on a decision card.", "quote": "Save the lower hedge"}, {"date": "2026-12-10", "text": "Forecourt plaza signed off.", "quote": "i love this. we'll call it a wrap on the forecourt plaza for now"}, {"date": "2026-12-10", "text": "Busker kit signed off, with a fluorescent batten key light because he is featured.", "quote": "that's all looking good"}, {"date": "2026-12-09", "text": "Kiosk corner (kiosk, backlit sign, vendor reading a magazine, cat on the paper stack, payphone, news boxes) signed off.", "quote": "he's awesome"}, {"date": "2026-12-09", "text": "Sodium lot lamps approved.", "quote": "sick. great."}, {"date": "2026-12-09", "text": "Layout locked: start hero modelling; free light downloads OK, check owned first."}, {"date": "2026-12-09", "text": "Lighting built with sodium (about 2000 K) only in the lot and service lane."}, {"date": "2026-12-09", "text": "Pier drop: timber fascia and railing."}, {"date": "2026-12-09", "text": "Low poly is OK for the greybox, but once the layout is locked every asset must be AAA."}, {"date": "2026-12-09", "text": "Busker at the market row, about (-10200, 12000), with space between carts, not near the Otter where the characters talk."}, {"date": "2026-12-09", "text": "Make the forecourt one of the three best-looking areas (with the bar and the airport): active, smaller lot, more green, a water feature, hedges."}]
---
## Now
Signed off on Dec 10. All saved in Unreal. Don't polish unless Jordan asks.

**Hedge change, saved Dec 30 on Jordan's yes, on main as Diversion commit 127:** about 9.5 m of the car park's north hedge beside the [[HARBOUR 11 news crew build|news crew]] is 50 cm high instead of 120, so the live report shows from the plaza. Twelve hedge surfaces now use `M_FA_HedgeBox`. The old hedge `HB_WF_FA_Hedge_Screen_N_Hero` is hidden with its collision off, not deleted; two pieces ending `_News` replace it. New assets: `Forecourt/NewsHedge`. Backups on Jordan's PC: `Saved/HarbourBlockin/before_news_hedge/`. Undo: `hedge_save.undo()` in `vehicles/news-van/crew/unreal/job11-hedge-save/` (project files). The low hedge stops Gabe at the four places tried, and he can walk away freely. Three of the pier walk's eight test plays ran with it and passed; Jordan had the rest cut.

## What's there
- **Layout:** lot X -10350..-9150, Y 6400..9400 (9 bays plus 1, six cars repainted); new green on the freed land; octagon fountain at (-7950, 9350); coffee cart on the promenade's south edge; market pitches P1 REPAIRS (Y 10300-10820), P2 fish and chips (11000-11460), P3 busker (11650-12650), P4 TONICS (12800-13240), booth line X -10600..-10050 with counters facing east.
- **Hero fountain** SM_FA_Fountain (24.6k tris) with water sheets and uplights.
- **Edge kit:** 22 kerb, coping and hedge runs; pier drop with timber fascia, galvanised rail, bulkhead lamps, ramp cheek walls and deck nosing.
- **Lighting:** 15 globe lamps (SM_FA_GlobeLamp), festoon poles and spans with a feeder pillar, two sodium lot lamps (2000 K spots under the lens).
- **Kiosk corner:** SM_FA_Kiosk with a backlit NEWS lightbox (generic copy until the Lead Writer clears HALLORAN NEWS), a vendor reading a magazine (since Dec 31 the man in the patched jacket, see [[People you pass on the pier]]), a metaball cat, payphone, two news boxes.
- **Busker:** keyboard busker (MC Sample pack, am_SitPiano_Play_01) with keyboard, X-stand, amp, case, crate, music stand with clip lamp, tarp, and a fluorescent batten key light.
- **Street furniture:** fingerpost, pay machine, lot sign (Canadian green circled P), five bins, five gullies, ten litter pieces.

## Files
- Project files: forecourt-aaa/ (plan-v3.md and overlay, lead notes, greybox/, lighting/, modelling/ with every Blender script and AD review).
- Blender scripts: modelling/blender/fa_fountain.py, fa_edges.py, fa_globelamp.py, fa_festoon.py, fa_kiosk.py, fa_kiosk_lightbox.py, fa_streetprops.py, fa_cat.py, fa_sodium_lamp.py, fa_busker.py, fa_street.py (shared helpers fa_kitlib.py).
- On Jordan's PC: Saved/HarbourBlockin/fa.py, forecourt_aaa_touched.json, forecourt_aaa_moves.json, backup_forecourt_aaa.json (retired actors), backup_forecourt_lighting.json, forecourt_aaa_matswaps.json; FBX in Saved/Imports/Forecourt.

## Gotchas
- The plaza surface HB_WF_FC_PlazaCobble sits at z 13 and has no collision (line traces hit z 0). Place props at z 12-13.
- Spawned BP_CrowdStander actors T-pose in captures. Duplicate an existing crowd actor and set only anim_to_play and saved_position. Python Rotator: always use keywords.
- Mesh lettering from Blender's font-to-mesh renders garbled in Unreal; use printed textures for signs.
- Save pattern: actors ending _Hero, plus retired labels from backup_forecourt_aaa.json, plus all assets under .../Waterfront/Forecourt, through EditorLoadingAndSavingUtils.save_packages.

## Open
- **Parked car looks as if it floats** now that the hedge doesn't hide it: `MV_Hatchback_01` at (-10061, 8523) has its wheels 1 cm above the tarmac and hardly any shadow under them. Lowering it by about 1.5 cm is the likely fix, not tried. Wait until Tony is done in the pier. An older sedan, `HB_WF_Car_Sedan_Cream_02`, is hidden in the same spot.

Polish only if asked: warmer festoon bulbs (copy the shared MI first), guy wires, nosing at 114k tris, wet kerbs and puddle decals, fountain weathering and bowl height, kiosk bevel and rust, sign copy beyond the plan (PAY HERE, 2 HR MAXIMUM) waiting on the Lead Writer, MC Sample pack to move under /Game/Fab.
