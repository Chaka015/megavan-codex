---
title: "Prologue vehicles build"
type: "build"
canon: "Canon"
summary: "The Salish Star cargo van, the generic van, the Pacific Crown patrol rover and the Warden car: approved mockups, finished Blender models, on their way into Unreal."
aliases: ["Salish Star van", "Generic van", "Utility van", "Patrol rover", "Pac patrol rover", "Warden car", "Human truck", "Dwarf truck"]
tags: ["production", "docks", "pier", "vehicles", "prologue"]
fields: {"area": "The docks and the pier", "level": "None yet", "status": "Modelled, not in Unreal yet", "lead": "Props and Vehicles Lead, Art Director", "updated": "2026-12-23"}
related: ["The getaway", "Docks greybox build", "SEA SEC boat build", "The Wardens", "Pacific Crown", "Salish Star"]
source: "Thread \"Mock up the prologue vehicles\" (Dec 22)"
decisions:
  - date: 2026-12-22
    text: "Approved the Salish Star cargo van (mockup 2) for building in Blender."
    quote: "sailish star cargo can mockup 2 approved."
  - date: 2026-12-22
    text: "Approved the generic van mockup for building in Blender. It is an all-purpose van, for all sorts of stuff."
    quote: "generic van mockup apprved"
  - date: 2026-12-22
    text: "Approved building the patrol rover from mockup 2. It leans well towards a 1990s Humvee, but not entirely."
    quote: "yes yes"
  - date: 2026-12-23
    text: "Approved building the Warden car in Blender, from mockup 4."
    quote: "Yes yes yes"
gallery:
  - src: /images/prologue-vehicles/warden-car.jpg
    caption: "The Warden car model, front and rear."
    kind: "model"
    status: "Working"
    date: 2026-12-23
    source: "project-files/vehicles/models/"
  - src: /images/prologue-vehicles/salish-star-van-sheet.jpg
    caption: "The Salish Star cargo van mockup, sheet 2: the approved design the model was built from. The line saying nothing is built in Blender is out of date."
    kind: "sheet"
    status: "Approved"
    date: 2026-12-22
    source: "project-files/vehicles/van/cargo-van-sheet-2.jpg"
  - src: /images/prologue-vehicles/generic-van-sheet.jpg
    caption: "The generic van mockup sheet: the approved design the model was built from. The line saying nothing is built in Blender is out of date."
    kind: "sheet"
    status: "Approved"
    date: 2026-12-22
    source: "project-files/vehicles/generic-van/generic-van-sheet.jpg"
  - src: /images/prologue-vehicles/patrol-rover-sheet.jpg
    caption: "The patrol rover mockup, sheet 2: the approved design the model was built from. The line saying nothing is built in Blender is out of date."
    kind: "sheet"
    status: "Approved"
    date: 2026-12-22
    source: "project-files/vehicles/rover/patrol-rover-sheet-2.jpg"
  - src: /images/prologue-vehicles/salish-star-van-open.jpg
    caption: "The Salish Star van model with its doors open."
    kind: "model"
    status: "Working"
    date: 2026-12-22
    source: "project-files/vehicles/models/"
  - src: /images/prologue-vehicles/generic-vans.jpg
    caption: "The generic van model in tan, blue, cream and rust."
    kind: "model"
    status: "Working"
    date: 2026-12-22
    source: "project-files/vehicles/models/"
  - src: /images/prologue-vehicles/patrol-rover.jpg
    caption: "The patrol rover model."
    kind: "model"
    status: "Working"
    date: 2026-12-22
    source: "project-files/vehicles/models/"
---
Four road vehicles for the prologue, each built on one that was already in the levels. Nothing is placed yet.

## The models

| Vehicle | Triangles | Opens or moves | Replaces or partners |
|---|---|---|---|
| Salish Star van | about 125,000 | front, sliding and rear doors, wheels, steering wheel | the pier's small van |
| Generic van | about 146,000 | front and sliding doors, rear hatch, wheels, steering wheel | new |
| Patrol rover | about 168,000 | wheels, roof lamp head | the docks' patrol rover |
| Warden car | about 168,000 | four doors, wheels, steering wheel | the pier sedan standing in for a cruiser |

- Both vans have a full cab and cargo bay. The mockups did not show the insides or the doors open; that was added so they can be used up close.
- The Warden car has a full cabin with a cage behind the front seats, also added beyond the mockup. Its bonnet and boot do not open. The red and amber halves of the roof bar are separate lamp materials, so each can flash on its own.
- The rover's doors do not open.
- The generic van comes in tan, blue, cream and rust. The colours share every other texture.
- Texture sheets for each: outside 4096, inside 2048, loose parts 2048.
- Lamps are off by default. Each lamp material has a Glow setting; keep it near 1 at night exposure.

## Files
- Models, textures and import script: `/mnt/project-files/vehicles/models/`
- Build scripts: `/mnt/project-files/vehicles/tools/gm/`
- Unreal folders, once imported: `/Game/Megavan/Props/Vehicles/SalishVan`, `UtilityVan`, `PatrolRover` and `WardenCar`

## Placeholders
Plates, the van's number 27 and the rover's number 07 are Claude's picks, not settled.

## Not built
- A human truck and a dwarf truck: mockup 1 of each is drawn and waiting on Jordan. The human truck is the older semi redrawn as a mass-produced fleet truck its driver has patched. The dwarf truck is a long-nosed hauler with bronze and copper pipework where every pipe has a job, and no dials or meters.
- The flight's own seaplane: design questions are with Jordan. The current Pacific Crown seaplane stays as a prop on the pier.
