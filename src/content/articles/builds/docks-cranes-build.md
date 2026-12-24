---
title: "Docks cranes build"
type: "build"
canon: "Draft"
summary: "The three new docks cranes as finished 3D models with a working climb. Packaged for Unreal, not imported or placed; placing waits for the docks route."
aliases: ["Dock crane model", "Crane model", "DockCranes"]
tags: ["production", "docks", "prologue"]
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "Modelled and packaged; not in Unreal yet", "lead": "Props and Vehicles Lead, Art Director", "updated": "2026-12-24"}
related: ["Demo plan: Docks cranes (Dec 23)", "Docks kit build", "Docks greybox build"]
source: "Thread \"Review the docks cranes\" (Dec 23)"
gallery:
  - src: /images/docks-cranes/model-hero.jpg
    caption: "The finished model: the first crane from the quay, looking toward Gate 2. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
  - src: /images/docks-cranes/model-boat.jpg
    caption: "The finished model: all three cranes from the escape boat. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
  - src: /images/docks-cranes/model-foot.jpg
    caption: "The finished model: the wheels, power cable reel and control cabinet at the foot. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
  - src: /images/docks-cranes/model-climb.jpg
    caption: "The finished model: the stair up the first crane. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
  - src: /images/docks-cranes/model-stair.jpg
    caption: "The finished model: the gate at the bottom of the stair. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
  - src: /images/docks-cranes/model-walk.jpg
    caption: "The finished model: the yard past Gate 2 from the 12 m walkway. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
  - src: /images/docks-cranes/model-top.jpg
    caption: "The finished model: the machinery house, driver's cab and arm. The containers, ship and figure are stand-ins."
    kind: "model"
    status: "Working"
    date: 2026-12-24
    source: "project-files/docks-cranes/model/"
---
Why there are three cranes, where they stand and what they do in play is on [[Demo plan: Docks cranes (Dec 23)]]. This page is the state of the model. Jordan approved the look it was built from on Dec 23; the finished model is waiting for Jordan's look.

## State

- **Modelled and textured:** 14 pieces that build all three cranes.
- **Checked outside Unreal:** every file was re-imported and matches its size, triangles and materials. A body as wide as Ray was walked through the collision from the quay to the 12 m walkway and all the way round. Lowest headroom is 2.43 m.
- **Art check:** a separate Art Director pass said lock with fixes. The fixes are made, and were checked by the maker, not by a second full review.
- **Not done:** nothing is in Unreal or in the level. Placing waits for the docks route.

## Files

- Package: `/mnt/project-files/docks-cranes/model/DockCranes_for_Unreal.zip`. Its README has the steps. It makes new assets in `/Game/Megavan/Props/DockCranes` only.
- Source: `/mnt/project-files/docks-cranes/model/source/` (Python for Blender 5.3, plus a .blend per piece).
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
| Knee, Flood, Gate | 4,392 | Braces for the two cranes without a climb, the flood lamp, the stair gate |

The climbable crane is about 483,000 triangles in all, with Nanite on everything but the glass.

## Gotchas

- Paint is shared and tiles every 4 m. Knocked edges and grime come from vertex colour, so the import must keep vertex colours.
- The cranes differ only by the `Arm` material and the flood lamp colour.
- The top and arm have no collision, because nobody can reach them.
- The gate is its own piece with the pivot on its hinge, so it can be locked or swung.

## Open

- Still to test in Unreal: the look at night, the walkway grating at a distance (thin bars can shimmer), and the crew following up the stair.
- Crane numbers are for the graphic designer.
