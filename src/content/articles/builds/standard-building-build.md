---
title: "Standard Building build"
type: "build"
canon: "Canon"
summary: "The Wedge: a 238 m triangular stepped tower, the Victoria Standard's offices and press below and a residents' co-op of brick and iron glasshouses above. Modelled and in the level Dec 10."
aliases: ["The Wedge build", "Wedge build"]
tags: ["production", "victoria", "skyline"]
fields: {"area": "[[The Standard Building]]", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead; Art Director reviews", "updated": "2026-12-23"}
related: ["Victoria skyline build", "The Standard Building", "The Victoria Standard"]
unreal: {"assets": ["/Game/Megavan/Environment/Victoria/Skyline/Wedge"], "actors": ["HB_VSK_WG_*"], "location": {"x": -60933, "y": 43667, "z": 0}}
decisions: [{"date": "2026-12-23", "text": "The glass cascade painting is the look of the whole Standard Building: round corner tower, glass garden on top, and the two upper steps fronted by tall curved glass. A rough model is shown to Jordan before detail is added.", "quote": "Cascade"}, {"date": "2026-12-23", "text": "The greenhouses become highlighted features of the building, not add-ons. Said about the corner tower painting, which Jordan likes.", "quote": "i like this picture. i think we need greater green houses along the sides - make them more highlighted features than adhoc looking."}, {"date": "2026-12-23", "text": "The pier-view painting is turned down: show the whole building, vary the windows and soften the edges. The current size is fine.", "quote": "i don't mind the current size i think it's just way too many same size dotted windws and hard edges - it lacks definition - it looks like a ps1 tower."}, {"date": "2026-12-23", "text": "The Standard Building follows the tall corner tower painting instead of the stepped shape from Dec 10. This picks the direction only; the painting from the pier still needs a yes. Picked on a decision card."}, {"date": "2026-12-23", "text": "The new Standard Building model stays out of the level. It gets a new paintover first, because it is too ugly as it is.", "quote": "paintover first. this is too ugly right now"}, {"date": "2026-12-23", "text": "Target painting approved as the look for the new model: look only, today's sizes stay. The model is shown to Jordan before it goes in the level. Picked on a decision card.", "superseded": true}, {"date": "2026-12-23", "text": "Gets the same night light and window setup as the Fairfield, Dunsmore Exchange and Block 7: light and windows only. Picked on a decision card."}, {"date": "2026-12-10", "text": "The Wedge gets one Gemini round-2 sheet and an AD lock, then Blender."}, {"date": "2026-12-09", "text": "The Wedge is a residents' co-op with a brick and glasshouse look (round-1 C body with B's iron glasshouses)."}]
---
## Glass cascade: the target and the rough model (Dec 23)
Jordan picked the **glass cascade** painting (target-art/standard-hero-r13-glass-cascade.png). It is in the gallery of [[The Standard Building]] and it replaces the earlier paintings of this building. Always show Jordan the whole building, street to mast.

A **rough model** on the real plan is with Jordan for a yes on the shape. No detail before that, and nothing goes in the level before a separate yes. Shape:
- Round brick tower on corner A, the corner nearest the pier: 56 m across, brick to 204 m, a barrel-vaulted glass garden 27 m wide to about 241 m, mast to about 267 m. The [[Dunsmore Exchange]] stays the tallest at 300 m.
- Brick base to 92 m with a street arcade, tall arched studio windows between piers, and a stack of bays and balconies every fifth bay.
- Two glass steps, 92 to 139 m and 139 to 190 m, set back 18 and 30 m. Each glass wall curves out at its foot into a barrel over the terrace below.
- Windows light as whole tall bays at different strengths, never as scattered single dots.

Art Director on the first round: fix five things, then show (window lighting, slimmer glass garden, softer lamps, side light on the tower, loose parts). All five are made, not rechecked. For the detail pass: rounder barrels at the foot of each step (the S-curve looks like a curtain), taller glass bays, real planting and floors, shopfront depth, softer brick edges and ivy. Check the light beside the Dunsmore from the pier before locking it: the Dunsmore leads, and this building's glass garden stays brighter than its steps.

Files: project files skyline-light/models/standard-cascade/ (rough.py builds and renders it, about 75,000 triangles) and skyline-light/target-art/ (README.md has the method and chats).

## First new model (Dec 23, on hold)
Built in Blender from the first painting. Turned down by Jordan; not in Unreal.
- Four meshes, 204,023 triangles: SM_VSK_WG_Podium_v2, Shell_v2, Terraces_v2, Glasshouses_v2. Same plan, tiers and storeys as the Dec 10 model; the mast stays as it is.
- Detail is only on the two faces the pier sees (the harbour face A-B and the stepped side A-C). The far face B-C keeps the Dec 10 wall.
- New: brick piers between paired windows, two-storey round-arched windows at the top of each tier, a brick and stone cornice on every step, a glass hall on the roof in place of the plant house, and the A-C greenhouses moved close to the harbour face so the pier sees their lit ends.
- Light picture: T_VSK_WG2_Wash with the values in wg_map.json, lamps at the foot of the big piers. Art Director: lock with fixes; brick, lamps, window count and glass were retuned but not rechecked. Still to judge in Unreal: stone colour, pale blinds, shimmer, balance beside the Dunsmore.
- Files: project files skyline-light/models/standard/ (build_wg.py, paint_wg.py, standard-model.jpg).

## First target painting (Dec 23)
Approved, then reopened the same evening by Jordan's note on the model; it is in the gallery of [[The Standard Building]] and at project files skyline-light/target-art/standard-hero-r2.png. It sets the look, not the sizes. Follow it for brick, light and glasshouses. The massing stays as on the locked Dec 10 sheet; leave out the podium ledge and the small glasshouse at lower right.

## Now
Modelled and in the level since Dec 10 (bucket 3), saved, not committed. The Codex gallery has the sheet and captures.

## Night light and windows (Dec 23)
In the pier level, saved, shown to Jordan, waiting on a look. Art Director: lock with notes. Lamps on each stone band graze up the brick at 3000 K, which brings back its red; 18% of the co-op's windows are lit. The 36 old spot lights are at 0, which saves about 2.5 ms a frame in the view that faces it. Same method as the [[Fairfield build]].
- To change it: skyline_light.py, paint_light.py, make_lamps.py and look.json in project files skyline-light/for-unreal/. Import with a **blank level open**. `g.undo("WG")` puts the old look back.

## Target
Sheet centrepieces/wedge-r2/wedge-design-sheet-r2.png (AD lock with notes and modelling spec). 69 floors on a 4.4 m column module; prow B with a 6 m chamfer and canted oriels; corner C a 4 m plain chamfer; 38 glasshouses of 28 x 10 m; timber balcony clusters; mast separate; no skytrain beam in the asset. Windows are a brick grid (piers 1.5 m, sill 1.0, lintel 0.3) over glass. 63k triangles.

The owner was reconciled from two calls: the Victoria Standard's offices and press fill the podium and tier 1, and the upper tiers are a residents' co-op. Check this with Jordan.

## Files
skyline-plan/centrepieces/wedge-r2/ (brief, AD reviews, Blender bases, Gemini images, sheet) and skyline-plan/wedge-model/ (build_wedge.py, preview_wedge.py, AD reviews, in-level captures). Gemini chat d1021a9ea67cf3a9. Record Saved/HarbourBlockin/wedge_model_touched.json.

## Gotchas
Workbench rendering fails in Claude's container (no libEGL): use Cycles on the CPU. Gemini ignores "make the windows smaller"; the storey table governs.

## Open
Fire escapes allowed? Is the C chamfer OK? White tier-1 offices seen from the harbour? A stone apron or straight from the deck? Night pass list in ad-review-inlevel.md (brick night value, sash split, quoins, glasshouse bars and plants).
