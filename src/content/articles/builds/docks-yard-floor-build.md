---
title: "Docks yard floor build"
type: "build"
canon: "Canon"
summary: "A finished floor for the docks yard: jointed concrete, wear, drains and port paint in place of today's one plain surface. Approved by Jordan on Dec 24; being tested in Unreal, not placed yet."
aliases: ["Yard floor", "Docks floor", "Docks ground"]
tags: ["production", "docks", "prologue", "surfaces"]
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "Approved, in an Unreal test level before placing", "lead": "Environment Art Lead, Graphic Designer; Art Director reviews", "updated": "2026-12-24"}
related: ["Docks kit build", "Docks greybox build", "Docks stealth test build", "Freight shed build"]
source: "Thread \"Design the docks yard floor\" (Dec 24)"
decisions: [{"date": "2026-12-24", "text": "The finished yard floor is approved as drawn: build it, test its cost in a test level, then place it in the docks.", "quote": "Yes, place it (picked on a card)"}]
gallery:
  - src: /images/docks-yard-floor-build/plan.jpg
    caption: "The floor from above, with the boxes, gates, guards and cameras as they stand in the level."
    kind: map
    status: Approved
    date: 2026-12-24
    source: /mnt/project-files/docks-yard-floor/yard-floor-plan.jpg
  - src: /images/docks-yard-floor-build/past-gate-2.jpg
    caption: "Past Gate 2. The floor is drawn over a real game capture."
    kind: concept
    status: Approved
    date: 2026-12-24
    source: /mnt/project-files/docks-yard-floor/mockups/5-past-gate-2.jpg
  - src: /images/docks-yard-floor-build/between-the-blocks.jpg
    caption: "Between the container blocks. The floor is drawn over a real game capture."
    kind: concept
    status: Approved
    date: 2026-12-24
    source: /mnt/project-files/docks-yard-floor/mockups/6-block-aisle.jpg
  - src: /images/docks-yard-floor-build/lus-gate.jpg
    caption: "Lu's gate, with yellow hatching where the gate slides. The floor is drawn over a real game capture."
    kind: concept
    status: Approved
    date: 2026-12-24
    source: /mnt/project-files/docks-yard-floor/mockups/3-lus-gate.jpg
---

The level review of Dec 24 found that the yard floor is one smooth, plain surface for the whole route, beside a freight shed whose floor has cracks and lines. This is the replacement Jordan approved from the mockups.

## The rule for paint

- **White** shows where people and trucks go: a staff walkway, truck road lines, stop bars and container slots.
- **Yellow** warns of moving machinery: the crane rails, Lu's gate and Gate 2. You may cross it.

## What is on the floor

- Concrete slabs 6.28 by 5 m (one container length), with dark joints, cracks, grime and a few slabs recast in asphalt.
- Corner ticks at every container slot, slot numbers 11 to 55, and block codes A1 to C5.
- Two drains, tyre arcs at the aisle corners, oil where machines park, rust along the quay.
- A white walkway 1.16 m wide, worn away to stretches at the gates, the crossings and the quay. There is none between Lu's gate and Gate 2, so the paint doesn't pick the player's way past the dwarf.
- Puddles only near the drains and the quay, and none within 1.2 m of a hiding place. Paint is scuffed away inside hiding places.

The wording on the ground (GATE 2, KEEP CLEAR) is a placeholder for the Lead Writer.

## How it is built

- One floor material on the two ground pieces, `Docks_Yard_Land` and `Docks_Apron_Land`, in place of `MI_MV_WetConcrete_Pier` there only.
- All paint, cracks and drains as seven flat meshes with mesh decal materials, about 51,000 triangles, instead of hundreds of decal actors.
- Nothing solid is added, so cover, guards and paths don't change.

- Present floor: the old material has no textures at all; its slab lines and puddles are worked out in the material. The new one adds one map of the whole yard (4096 x 1024) and a concrete scan we already own, from the AmericanDiner pack, copied at 2048.

The meshes, textures and script (`yard_floor.py`) are ready. Next come the import and a test level, then placing.

## Open

- Look and cost in Unreal: not measured yet.
- The hiding place by Lu's second box is brightly lit in the review capture. It may be the crane light passing. Passed to the stealth work.

## Files

Project files `docks-yard-floor/`: `before-and-after.jpg`, `yard-floor-plan.jpg`, `mockups/`, `brief.md`, `review/` (two Art Director reviews), `scripts/` (one layout file, `design.py`, draws the plan, the mockups and the meshes) and `game/` (meshes, textures, README).
