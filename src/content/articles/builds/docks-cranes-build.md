---
title: "Docks cranes build"
type: "build"
canon: "Canon"
summary: "The new docks cranes as finished 3D models with a stair that is now scenery only. Placed and saved in the docks level on Dec 24, with brighter towers and cheaper lamps."
aliases: ["Dock crane model", "Crane model", "DockCranes"]
tags: ["production", "docks", "prologue"]
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "Placed in the docks level", "lead": "Props and Vehicles Lead, Art Director", "updated": "2026-12-24"}
related: ["Demo plan: Docks cranes (Dec 23)", "Docks kit build", "Docks greybox build"]
source: "Thread \"Review the docks cranes\" (Dec 23)"
decisions:
  - date: 2026-12-23
    text: "Approved the finished docks crane model and importing it into Unreal as new assets. The docks level stays unchanged until the route is settled."
    quote: "Approve, bring into Unreal (picked on a card)"
gallery:
  - src: /images/docks-cranes/placed-first-crane.jpg
    caption: "The first crane in the docks level at night."
    kind: "capture"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-cranes/captures/docks-lamps-cheap/"
  - src: /images/docks-cranes/placed-last-crane.jpg
    caption: "The last crane from just past Gate 2, in the docks level at night."
    kind: "capture"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-cranes/captures/docks-lamps-cheap/"
  - src: /images/docks-cranes/unreal-walkway.jpg
    caption: "In Unreal: the 12 m walkway with the added caged lamps, in an empty test level. The lamps have since been set brighter."
    kind: "capture"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-cranes/captures/unreal-test-update1/"
  - src: /images/docks-cranes/unreal-whole.jpg
    caption: "In Unreal: the climbable crane from 130 m, in an empty test level."
    kind: "capture"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-cranes/captures/unreal-test-update1/"
  - src: /images/docks-cranes/unreal-stair.jpg
    caption: "In Unreal: the stair gate with the repainted yellow, in an empty test level."
    kind: "capture"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-cranes/captures/unreal-test-update1/"
  - src: /images/docks-cranes/model-hero.jpg
    caption: "The finished model: the first crane from the quay, looking toward Gate 2. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
  - src: /images/docks-cranes/model-boat.jpg
    caption: "The finished model: three cranes from the escape boat, before the middle one was dropped. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
  - src: /images/docks-cranes/model-foot.jpg
    caption: "The finished model: the wheels, power cable reel and control cabinet at the foot. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
  - src: /images/docks-cranes/model-climb.jpg
    caption: "The finished model: the stair up the first crane. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
  - src: /images/docks-cranes/model-stair.jpg
    caption: "The finished model: the gate at the bottom of the stair. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
  - src: /images/docks-cranes/model-walk.jpg
    caption: "The finished model: the yard past Gate 2 from the 12 m walkway. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
  - src: /images/docks-cranes/model-top.jpg
    caption: "The finished model: the machinery house, driver's cab and arm. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
---
Two cranes go in the docks: the one with the stair (A) and the one at the far end (C). Jordan dropped the middle one (B) on Dec 23, so pictures here that show three are out of date on the count. Where they stand and what they do in play is on [[Demo plan: Docks cranes (Dec 23)]]. This page is the state of the model. Jordan approved the look it was built from on Dec 23, and approved the finished model the same evening.

## In the docks level (Dec 24)

- **Placed and saved** in `LVL_MV_Prologue_Docks`, folder `Docks/RailCranes`, every actor tagged `RailCrane_placed`. Navigation was rebuilt afterwards.
- **Positions** (yard cm: s along the quay, east positive; d inland): crane A at s 5480 and crane C at s -11400, both centred at d 1920. In level coordinates that is (35899, 22287) and (20601, 15153), yaw 25. A was planned at s 5600 and moved because the new inner fence crossed its feet. The rails run the whole quay at d 1020 and 2820.
- **Hidden, not deleted:** the three old cranes, the two grey ones and eight lamps from the old legs. Four of those lamps stay lit, each on a quay lamp post. The old crane meshes are also in Tony's test maps, so never change those.
- **The stair can't be entered:** in Play, Gabe was stopped walking and jumping at it from all four sides.
- **Frame cost:** about 0.5 ms for both cranes, seen from Gate 1. It was 3.1 ms while 49 of the 53 lamps cast shadows; now 9 do, and 10 lamps under the arms only glow. The meshes alone cost under 0.1 ms.
- **Art check:** a separate Art Director pass said lock with fixes. The towers were then made brighter, and `Docks_Searchlight_05` moved 5 m toward the water, off the crane rail. The fixes haven't been reviewed again.
- **Script:** `/mnt/project-files/docks-cranes/placement/` (check, place, undo, save). The lamp settings are in its `lamps/` folder.

## State before placing

- **No climbing (Jordan, Dec 23):** "i'm not sure about anyone climbing the cranes. that's too much." The model stays as it is. The stair gate stays shut, and an unseen block round the stair foot stops anyone vaulting the rails. The climb works if it is ever wanted.

- **In Unreal (Dec 23):** all 15 pieces are in, in `/Game/Megavan/Props/DockCranes`. Collision and materials held after a reload. 
- **Walk test in Play:** Gabe's pawn went up all four flights, round the walkway and back down with no snag or fall, and the corner rails held when pushed.
- **Frame cost, one crane with its lights:** about 0.4 ms from 130 m (before update 1) and 0.71 ms on the walkway (0.44 lights, 0.27 meshes), in an empty level.
- **Art check of the Unreal pictures:** a separate Art Director pass said lock with fixes.
- **Update 1, in Unreal:** calmer yellow paint, eight caged lamps so the walkway floor can be seen at night (a new 15th piece), and softer floodlight shadows. The lamps were added after the model was approved. Jordan was told they stay unless there was an objection, and answered "the crane looks awesome and much more appropriate" (Dec 23). In the test the floor was still dim between lamps, so they are now set to 60 cd instead of 22 in `assembly.json`; that value is not tested.
- **Checked outside Unreal with update 1:** every file re-imports at its right size, triangles and materials. A body as wide as Ray walks the whole climb, with 2.19 m of headroom under the lamps.

## Files

- Package: `/mnt/project-files/docks-cranes/model/DockCranes_for_Unreal.zip`. Its README has the steps. It makes new assets in `/Game/Megavan/Props/DockCranes` only.
- Source: `/mnt/project-files/docks-cranes/model/source/` (Python for Blender 5.3, plus a .blend per piece).
- `trial_docks_crane.py` in the package stands the climbable crane in an empty scratch level to look at it.
- `assembly.json` in the package says where each piece, lamp and light goes.

## Pieces

| Piece | Triangles | What it is |
| :-- | :-- | :-- |
| Tower | 94,704 | Legs, beams, bracing, deck, ladder, lamp brackets |
| Climb | 79,588 | Four-flight stair and the 12 m walkway (first crane only) |
| Power | 54,552 | Cable reel, control cabinet, isolator |
| Arm | 37,372 | The 69 m lattice arm |
| Top, TopGlass | 35,082 | Turning deck, machinery house, cab, mast, counterweights |
| Foot | 34,996 | Wheels, balance beam, buffers, motor, rail clamp (four per crane) |
| Block, Trolley, Rope | 9,884 | The hook set; the rope is 1 m and stretches |
| Rail | 5,596 | 12 m of quay rail, tiles end to end |
| DeckLamp | 1,664 | Caged walkway lamp (eight, first crane only, in update 1) |
| Knee, Flood, Gate | 4,392 | Braces for a crane without a climb, the flood lamp, the stair gate |

The climbable crane is about 497,000 triangles in all, with Nanite on everything but the glass.

## Gotchas

- **The light triangles under the top deck are not a fault.** They are the lit flange of each I-beam showing between its stiffening plates, which stand every 1.75 m.
- **Faces that look inward:** Blender draws them, Unreal hides them. The crane kit's thin boxes (bevel of 0.8 mm or less) and three round parts had this. Update 2 (Dec 24) brought nine pieces in again with it fixed; sizes, collision and materials are unchanged.
- Paint is shared and tiles every 4 m. Knocked edges and grime come from vertex colour, so the import must keep vertex colours.
- The cranes differ only by the `Arm` material and the flood lamp colour.
- The top and arm have no collision, because nobody can reach them.
- The yellow material has its own `WearCut` (0.555) and `EdgeWear` (0.75). At the shared values the wear covers over half of each thin rail and reads as spots.
- Floodlights need a source radius of about 22 cm. Without it the stair treads throw hard rings onto the handrails.
- The gate is its own piece with the pivot on its hinge, so it can be locked or swung. It is shut at yaw 90 from (700, 995) and open at yaw -2.
- Place `Power` with scale X -1. The other way round, its cable runs into the fence and the fish tubs.

## Open

- The moving searchlights on crane A work, but use a plain stand-in shape. The new design, a pair with the security camera, is on [[Docks camera and spotlight build]].
- The walkway grating flickers slightly when walking forward (1.6% of lit pixels at 1080p), and its far bars break into dashes. The arm is steady (0.1%). Look again in the docks level.
- Ground shadows from the 14 m floodlights still have small stair steps close up.
- The eight walkway lamps are glowing meshes without lights, since nobody walks there.
- Final brightness, wet ground and guard visibility can only be judged in the docks level.
- Crane numbers are for the graphic designer.
