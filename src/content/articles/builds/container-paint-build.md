---
title: "Container paint build"
type: "build"
canon: "Canon"
summary: "How the docks containers are painted: one material on our own container model, with wear, box numbers and brand art that follow the ribs. 521 yard and 321 ship boxes."
aliases: ["Painted containers", "Lived-in containers", "Container material"]
tags: ["production", "docks", "materials", "props"]
fields: {"area": "The docks (yard and ship)", "level": "LVL_MV_Prologue_Docks", "status": "In engine", "lead": "Props and Vehicles Lead, Art Director", "updated": "2026-12-22"}
related: ["Container liveries build", "Docks greybox build"]
source: "Thread \"Design logos for container companies\" (Dec 21-22)"
unreal: {"level": "LVL_MV_Prologue_Docks", "assets": ["/Game/Megavan/Props/Containers/Painted", "/Game/Megavan/Props/Containers/Painted/Yard/M_Container_Yard", "/Game/Megavan/Props/Containers/Painted/Extras"], "actors": ["Docks_Containers_Painted_Yard", "Docks_Containers_Painted_Ship", "Docks_Containers_Painted", "Docks_Container_Painted_Test01", "Docks_ContainerExtra_*"], "notes": "The old livery actors are hidden with collision off, not deleted. Not checked in to Diversion as of Dec 22."}
decisions: [{"date": "2026-12-22", "text": "Patches, stickers and chalk marks go on about 30 boxes, in more random places.", "quote": "Randmize the locations a bit more."}, {"date": "2026-12-21", "text": "The lived-in paint goes on every docks container.", "quote": "Yes, roll it out"}, {"date": "2026-12-21", "text": "Containers must look used, not glossy: wear is part of the paint material, not see-through sheets on top.", "quote": "it also looks over glossy. it doesn't feel lived in"}, {"date": "2026-12-21", "text": "Keep our existing container model; don't build a new one.", "quote": "just not to reinvent the wheel"}, {"date": "2026-12-21", "text": "Game assets ship at AAA quality.", "quote": "we need to upgrade the status of this project to a high quality game assets. AAA."}]
gallery:
  - src: /images/container-paint-build/yard-stacks.jpg
    caption: "The yard from the crane, with the lived-in paint"
    kind: capture
    status: Working
    date: 2026-12-22
    source: "Docks containers thread, Dec 22"
  - src: /images/container-paint-build/kelvane-amber.jpg
    caption: "Kelvane and Pacific Crown under the crane lamp"
    kind: capture
    status: Working
    date: 2026-12-22
    source: "Docks containers thread, Dec 22"
  - src: /images/container-paint-build/play-camera.jpg
    caption: "The aisle from the Play camera"
    kind: capture
    status: Working
    date: 2026-12-22
    source: "Docks containers thread, Dec 22"
  - src: /images/container-paint-build/ship.jpg
    caption: "The ship from the quay"
    kind: capture
    status: Working
    date: 2026-12-22
    source: "Docks containers thread, Dec 22"
  - src: /images/container-paint-build/extras-sheet.jpg
    caption: "Patches, stickers and chalk marks, drawn to scale"
    kind: sheet
    status: Approved
    date: 2026-12-22
    source: "Docks containers thread, Dec 22"
---
## Now
- **Yard:** 521 boxes. The 231 on the ground use the full model (49,148 triangles, Nanite); the 290 stacked ones use the light model (4,000).
- **Ship:** 321 boxes, all on the light model.
- **Trial boxes:** eight in Docks_Containers_Painted, plus the first test box.
- The Art Director passed the set on Dec 22. The new boxes cost no more to draw than the old ones. Textures want about 430 MB of a 600 MB pool at the player start.
- **Patches, stickers and chalk:** 36 marks on 30 ground boxes, all starting at 80 cm or higher, because lower ones showed on Gabe's coat when he crouched in cover. Only Gabe was tested. The other fix would be the crew's Receives Decals setting, which is Tony's.

## How the paint works
- The model is our own container, same size and pivot, with a second UV channel that maps each long side and each end flat, 0 to 1. Brand art therefore follows the ribs.
- One material, M_Container_Yard, takes the body colour, brand art, wear masks and box number. Each brand has a Worn and an Old set of instances.
- **Wear:** three hand-made patterns (dirt, rust, bare steel, water runs, dents, scrapes, chalky paint). Neighbours are given different patterns, and each box varies a little in colour and strength.
- **Numbers:** each brand has 256 valid ISO 6346 numbers, built from 16 first halves and 16 second halves in one texture. Per-instance custom data picks the number, so side and doors match. No number repeats in the yard. Pacific Crown has more boxes than numbers once the ship is in, so its closest repeat is 104 m apart.
- **Patches, stickers and chalk** are separate decal actors. They stay clear of logos and numbers.

## Rebuild or undo
Scripts are in SourceArt/Containers/Painted_Dec21/ on Jordan's PC and in /mnt/project-files/containers-3d/for-unreal/.
- Rollout/yard_assets.py makes the material and textures. Rollout/yard_swap.py has check(), build("yard" or "ship"), numbers() and undo().
- Extras/yard_extras.py places the decals; undo() removes them.
- The two older livery build scripts in Saved/PrologueDemo/containers/ are guarded, so running one by accident won't bring the old boxes back.

## Gotchas
- Re-importing a texture needs replace_existing = True. Otherwise Unreal keeps the old one without a Python error.
- Crop door art with clear space all round. A tight crop smears to the edge at a distance.
- Set a decal material's blend mode before its domain.
- One component spans the whole yard, so its textures load at full size even far away. Adding boxes that use the same textures costs almost no texture memory.

## Open
- 18 boxes on trucks and machines still have the old paint.
- Gravik's small door lettering nearly vanishes at 10 m.
- Paint smears on the inner faces of the corner posts.
- Watch the bright, far-off stack past the crane leg for shimmer in Play.
- Much of the ship and many door ends are very dark: a lighting job.
