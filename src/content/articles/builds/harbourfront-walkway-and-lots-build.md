---
title: "Harbourfront walkway and lots build"
type: "build"
canon: "Canon"
summary: "The Causeway and Belleville harbourfront walkway with its ten vendor pockets, and the Harbour Walk, parks and vendor nodes on the waterfront lots, built Dec 8. The South Wedge garden is signed off."
aliases: ["Harbour Walk", "Causeway walkway", "Lot areas", "South Wedge garden", "Harbourfront strip"]
tags: ["production", "victoria", "harbourfront"]
fields: {"area": "[[Victoria harbourfront]]", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead; Art Director reviews", "updated": "2026-12-09"}
related: ["Victoria harbourfront", "Signs and names register", "Booth and cart upgrade", "Dekogon street props pass"]
unreal: {"level": "/Game/Megavan/Levels/LVL_MV_Prologue_Pier", "actors": ["HB_WF_HF_*", "HB_WF_CG_*", "HB_WF_LA_*", "HB_WF_SW_G_*"], "notes": "Outliner Harbour_Waterfront/Harbourfront, CausewayGardens, LotAreas, SouthWedge/Garden; data layer DL_HB_Waterfront."}
decisions: [{"date": "2026-12-09", "text": "South Wedge area is a wrap (signed off)."}, {"date": "2026-12-09", "text": "HB_WF_SW_Lawn switched to the world-aligned lawn material to match the others."}, {"date": "2026-12-08", "text": "South Wedge corner: remove all the booths; make it a well-lit bench and small garden area; build it as laid out."}, {"date": "2026-12-08", "text": "Bring the lots up to the harbourfront strip's quality: logic and flow, a well-lit walking path, more green, some vendors but not all. Grass performant, \"not just a green square\". Build with the DZ free trees."}, {"date": "2026-12-08", "text": "Dekogon City Street Props (free Fab) approved as good quality; a wider dressing pass comes later."}, {"date": "2026-12-08", "text": "Five more vendor pins: the strip becomes ten vendor pockets in a continuous market, and Belleville is busy too."}, {"date": "2026-12-08", "text": "Plan A for the harbourfront: dark paving only on the lower slab, a crowd of 70 or more, carts repeat, Jordan's pins set the pockets. Owned and free packs only."}]
---
## Now
Both areas were built and saved on Dec 8 (not committed). The South Wedge garden is signed off. The vendor pocket sign names were locked on Dec 9 ([[Signs and names register]]) but four in-level signs still show the old names.

## Harbourfront walkway (Causeway and Belleville)
- Walkway and lamps along the wall top from the South Wedge round the Causeway (in front of Harbour Regent) and up Belleville to the Steamship Terminal; park extension south of the South Wedge to Government St; a lively strip of buskers, carts, vendors and people.
- Phase 1: walkway, gardens and ten vendor pockets (helper hf.py, list hf_touched.json). Phase 2: cyber-fantasy neon on P01, P03, P04, P06, P07, P09 and lit boards on P02, P05, P08, P10 (TextRender with M_HBW_NeonText/NeonTube).
- Facts: wall line on Belleville Y -24100..-24900 (X -5500..-15000); Causeway from X -18000 (Y -7500) to X -16100 (Y -21000); the lower slab HB_Causeway_Promenade (z -160) only meets the wall near Y -15500..-17000. The Belleville and Laurel Point side stays low and dark (TDD rule, Dec 5).

## Lots (Harbour Walk, parks, vendor nodes)
28 walk lamps, the bluff ramp and quay brick paving, a world-aligned lawn material (M_HBW_LawnWorld), 42 DZ trees (cork oak and pine only), three lit park paths, 500 instanced grass clumps along path edges, eight uplights, the Quay Market (V2) and cart nodes V1 and V3, benches at N1-N5, 16 walkers. Lamp baskets hidden (they read as black balls).

## South Wedge garden
Three beds, an oak and two pines, planting, four benches, four planters, three globe lamps and a shadowed oak spot. From the Otter deck the garden sits below the quay wall, so only lamp heads and canopy show: don't push the lights.

## Files
- Project files: harbourfront-plan/ (layout v2 and v3 overlays, phase2-plan.md, build2/ and phase2/ captures), lot-areas-plan/ (plan and build captures), south-wedge-garden/ (plan and layout).
- Drive: harbourfront plan v2 1Ky1OwPXxYE8dgkUWUCXngyyVTQa5PoU2sFYLQklW7oo (99 Archive; built state merged into TDD Environment section 6).
- On Jordan's PC: Saved/HarbourBlockin/hf.py, lots.py (import as L), hf_touched.json, lots_touched.json, lots_retired.json, lots_ism_snapshot.json, lots_vendor_backup.json, sw_garden_touched.json.

## Gotchas
- BP_CrowdStander changed by override_animation_data after spawn can stay T-posed; respawn and set the animation straight after spawn. A hand_r socket under 125 cm means it's posed.
- Turn Jordan's viewport screenshots into world coordinates with GetActiveEditorView plus ScreenCoordsToWorld (after aligning the crop).
- Some deleted external-actor packages stay dirty until the level is saved.

## Open
- Crowd heads and hats, seated people and sitting animations (none owned): Character and Gameplay.
- Deck-angle reflections and rain streaks invisible from the deck: VFX.
- Update the four renamed pocket signs; confirm each real shop source is open.
- A blockout box with an orange strip and a stray pole near the Pac booth by the bluff ramp; a thin black seam on the Harbour Green lawn.
