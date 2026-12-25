---
title: "Docks yard floor build"
type: "build"
canon: "Canon"
summary: "A finished floor for the docks yard: jointed concrete, wear, drains and port paint in place of today's one plain surface. Approved by Jordan on Dec 24 and placed and saved in the docks on Dec 25. Finished the same day with version 5: puddles back, clear tyre marks."
aliases: ["Yard floor", "Docks floor", "Docks ground"]
tags: ["production", "docks", "prologue", "surfaces"]
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "Finished and saved in the docks (version 5)", "lead": "Environment Art Lead, Graphic Designer; Art Director reviews", "updated": "2026-12-25"}
related: ["Docks kit build", "Docks greybox build", "Docks stealth test build", "Freight shed build"]
source: "Thread \"Design the docks yard floor\" (Dec 24)"
decisions: [{"date": "2026-12-24", "text": "The finished yard floor is approved as drawn: build it, test its cost in a test level, then place it in the docks.", "quote": "Yes, place it (picked on a card)"}]
gallery:
  - src: /images/docks-yard-floor-build/unreal-lane-to-shed.jpg
    caption: "The finished floor in the lane to the shed. Unreal, version 5."
    kind: capture
    status: Working
    date: 2026-12-25
    source: /mnt/project-files/docks-yard-floor/v5-results/
  - src: /images/docks-yard-floor-build/unreal-from-gate-1.jpg
    caption: "The finished floor just after Gate 1. Unreal, version 5."
    kind: capture
    status: Working
    date: 2026-12-25
    source: /mnt/project-files/docks-yard-floor/v5-results/
  - src: /images/docks-yard-floor-build/unreal-past-gate-2-after.jpg
    caption: "The new floor past Gate 2, in the docks. Unreal, version 3."
    kind: capture
    status: Working
    date: 2026-12-25
    source: /mnt/project-files/docks-yard-floor/v3-results/
  - src: /images/docks-yard-floor-build/unreal-past-gate-2-before.jpg
    caption: "The same view with the old floor. Unreal."
    kind: capture
    status: Working
    date: 2026-12-25
    source: /mnt/project-files/docks-yard-floor/placed-results/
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
- Puddles near the drains and the quay, and a few where the approved pictures show them. None within 1.2 m of a hiding place. Paint is scuffed away inside hiding places.

The wording on the ground (GATE 2, KEEP CLEAR) is a placeholder for the Lead Writer.

## How it is built

- One floor material on the two ground pieces, `Docks_Yard_Land` and `Docks_Apron_Land`, in place of `MI_MV_WetConcrete_Pier` there only.
- All paint, cracks and drains as seven flat meshes with mesh decal materials, about 51,000 triangles, instead of hundreds of decal actors.
- Nothing solid is added, so cover, guards and paths don't change.

- Present floor: the old material has no textures at all; its slab lines and puddles are worked out in the material. The new one adds one map of the whole yard (4096 x 1024) and a concrete scan we already own, from the AmericanDiner pack, copied at 2048.

## The trial (Dec 25)

Imported and tried in an empty level. It draws properly and nothing is mirrored. The new textures take 17.9 MB. The docks without it run at about 23 ms a frame, with the graphics card needing 5 of those, so there is room for it. What the floor itself costs isn't measured yet.

An art review of the pictures found six faults and one badly placed figure. Version 2 fixed them inside the approved drawing:

| Fault in the trial | Fix |
|---|---|
| Drains and cracks paler than the concrete | Darker, and no shine of their own. The drain picture is now 512 x 256, so it gets smaller copies for far away |
| Paint like new tape | Thinner, more matt, with the concrete showing through |
| Slab joints too faint | Wider and darker, with chipped edges |
| The concrete repeats every 3 m | A second, turned layer of the same scan in large soft patches |
| The quay as clean as the yard | Rust stains and damp in the last 9 m, faded out in the hiding places |
| A drain through a painted walking figure | The figure moved 80 cm |

## In the docks (Dec 25)

Version 2 is placed and saved in `LVL_MV_Prologue_Docks`. The map from before is in `Saved/Backups/YardFloor_20261225_121311`, and the script's `undo` step puts the old floor back.

- **Tests:** Lu's gate chart 17 of 17, docks 7 of 7, crew hide 7 of 7, first guard 9 of 9, linked prologue 63 of 63.
- **Cost:** no slower. The middle frame time over 18 stops was 25.95 ms before and 25.6 after.
- **Hiding places:** all slightly darker than before.
- **Flicker:** none seen on a 10 second scripted camera move along the quay. Not checked with Gabe walking.

An art review of the pictures keeps the floor. Its main fault: the old floor's puddles were in the approved pictures and version 2 lost most of them, so the yard looks dry.

**Version 3 is saved in the docks (Dec 25).** It changed only our materials and two pictures:
- puddles past Gate 2 and in the lane to the shed, as in the approved pictures, and the old floor's one before Gate 1
- paint that breaks at slab joints, calmer concrete, a more iron-like drain
- docks tests 7 of 7, crew hide 7 of 7, hiding places no lighter, no flicker on the scripted camera move
- cost: 0.1 ms against the old floor when switched back and forth in one Play, inside the noise
- its assets from before are in `Saved/Backups/YardFloorAssets_20261225_122424`

A thin damp film over low patches was tried in pictures. The art review found it looked hazy rather than wet, so it stays off (`DampFilm` 0).

The same review passed the puddles, but the tyre marks looked like smudges up close.

**Versions 4 and 5 are saved in the docks (Dec 25)** and change only our materials and the yard map picture:
- version 4 redrew the tyre marks as paired bands with clear edges. Docks tests 7 of 7, crew hide 7 of 7, no frame cost against version 3, no extra flicker.
- version 5 made the marks rougher and less shiny than the concrete, because they glowed under a lamp. Every mark is now darker than the concrete beside it at the three stops checked. The docks tests were not repeated: nothing solid changed.

## Open

- Cracks look like even wire up close, and the hatching at Lu's gate is faint.

## Gotchas

- On a floor this dark, shine is about as bright as colour. The dark cracks came out paler than the concrete, most likely from the default shine of a decal (specular 0.5), so version 2 sets it to 0, and they are dark now.
- `set_collision_enabled` on a newly placed mesh didn't hold in Unreal 5.9. Set the collision profile to `NoCollision` instead.
- Unreal 5.9 Python: `unreal.CustomInput()` takes no name; set `input_name` afterwards. Set a decal material's blend mode before its domain, or it logs one harmless compile error.

## Files

Project files `docks-yard-floor/`: `before-and-after.jpg`, `yard-floor-plan.jpg`, `mockups/`, `brief.md`, `review/` (six Art Director reviews), `scripts/` (one layout file, `design.py`, draws the plan, the mockups and the meshes) `game/` (meshes, textures, README), `trial-results/`, `placed-results/`, `v3-results/`, `v4-results/`, `v5-results/`, `finished-before-and-after.jpg` and `YardFloor_v5_for_Unreal.zip`.
