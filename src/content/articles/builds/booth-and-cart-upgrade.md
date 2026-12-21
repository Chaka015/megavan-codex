---
title: "Booth and cart upgrade"
type: "build"
canon: "Canon"
summary: "The vendor booths and food carts along the Harbour Walk: round 4 stalls (three proofs), the new Blender cart family, and the 21-cart rollout of Dec 9."
aliases: ["Booth upgrade", "Cart rollout", "Vendor booths", "Food carts"]
tags: ["production", "pier", "props", "harbourfront"]
fields: {"area": "Harbour Walk and Otter forecourt", "level": "LVL_MV_Prologue_Pier", "status": "In engine", "lead": "Environment Art Lead, Props and Vehicles Lead", "updated": "2026-12-09"}
related: ["Harbourfront walkway and lots build", "Otter forecourt build", "Hero zone and poly budgets"]
source: "Booth plan v4 (Drive, 04 Claude Logs) and cart log"
unreal: {"level": "LVL_MV_Prologue_Pier", "assets": ["/Game/Megavan/Environment/Harbour/Waterfront/Booths/Meshes/R4", "/Game/Megavan/Environment/Harbour/Waterfront/Booths/Meshes/Carts", "/Game/Megavan/Environment/Harbour/Waterfront/Booths/Materials"], "actors": ["HB_WF_BP_ShutA", "HB_WF_BP_OpenA", "HB_WF_BP_RepA", "HB_WF_BP_BattenLight_*", "HB_WF_BP_Decal_*"], "notes": "Old carts were renamed <label>_OldKit, hidden and added to DL_Pier_OldLayout in place. Rollout record: Saved/HarbourBlockin/cart_rollout_2026-12-09.json."}
decisions: [{"date": "2026-12-09", "text": "Roll out the new carts first: all 21 placed old carts replaced. Stalls not rolled out yet.", "quote": "Roll out carts first"}, {"date": "2026-12-09", "text": "Round 4 stalls and the new carts approved as a look.", "quote": "looks great"}, {"date": "2026-12-09", "text": "Round 4 stalls on plan v4: go.", "quote": "go for it"}, {"date": "2026-12-08", "text": "Proof round 3 stalls stay as they are for now; no rollout without asking.", "quote": "they're good for now", "superseded": true}, {"date": "2026-12-08", "text": "Keep the booth and stall styles but give them variety; AAA or as close as free assets get, mid-poly at minimum. No paid packs."}]
---
## Now
Three round 4 stalls (shuttered, open TONICS, REPAIRS) stand as proofs on the Harbour Walk row at X -10100. The new cart family replaced all 21 placed old carts on Dec 9. Rolling the stall look out to the other ~45 booths is **not approved yet**: it needs a material-slot cut first (18-20 slots today, target 8). Saved, not committed to Diversion.

## Target
Grounded Blade Runner, not the Cyberpunk game: practical light sources (neon tube, fluorescent strip, backlit shelves, lit steam), worn bolted-on tech, cables, wet surfaces. Small crude holograms are fine (about 1 m² at most). See [[Art direction rules]].

## Plan (v4, Dec 9)
- Only hero piece left is the forecourt coffee cart (HB_WF_Forecourt_CoffeeCart); the old South Wedge booths are retired.
- Mid-zone booths and carts are emissive only, no real lights (a performance choice for this plan, not a project rule).
- No TextRender: bent-tube neon meshes with our own single-stroke letters, and boards painted by us in Blender. REPAIRS moved off chartreuse to electric blue.
- Walk plaza gets a wet cobble material (MI_HBW_G_CobbleWalk_Wet); the forecourt's own ground is untouched.
- Carts: one shared chassis with coffee, fish and chips and noodle bodies.

## Built
- Stalls: meshes SM_SM_BTH4_<booth> (6.7-7.4k tris), parts SM_BTH4_*, master material M_BTH_Worn with MI_BTH4_*. Four small unshadowed lights in batten fittings and puddle decals.
- Carts: SM_CRT_Coffee (~45k tris, hero), SM_CRT_FishChips (~17k), SM_CRT_Noodle (~26k), 7 slots each, with soot decals.

## Files
Plans and captures: /mnt/project-files/booth-upgrade/ (booth-plan-v4.md, round4/, carts/). Blender scripts round4/blender/b4parts.py and carts/blender/carts.py. Unreal helpers on Jordan's PC: Saved/HarbourBlockin/booths.py, booth_recipes.py; round 4 tools in Saved/Imports/Booths/R4/tools (K.merge_r4 re-merges and sets Nanite fallback to 100%).

## Gotchas
- A just-merged Nanite mesh can render as shards in the first capture: re-capture two or three times.
- Booth goods must not come from Quixel Bazaar (the raw pack was deleted Dec 8) or untracked raw packs; use packs already in use.

## Open
Material-slot cut, then ask Jordan before replacing any old booth. AD round 4 fixes are listed in round4/ad-review-r4.md.
