---
title: "SEA SEC boat build"
type: "build"
canon: "Canon"
summary: "The Pacific Crown Security patrol boat the crew steals in the getaway: approved mockup, Blender model with a walk-in wheelhouse, ready to import into Unreal."
aliases: ["SEA SEC boat", "Pacific Crown Security boat", "Escape boat", "Getaway boat"]
tags: ["production", "docks", "vehicles", "prologue"]
fields: {"area": "The docks, end of the north quay", "level": "LVL_MV_Prologue_Docks", "status": "Modelled, not in Unreal", "lead": "Props and Vehicles Lead, Art Director", "updated": "2026-12-22"}
related: ["The getaway", "Docks greybox build", "Pacific Crown"]
source: "Thread \"Mock up the escape boat and canal\" (Dec 22)"
unreal: {"level": "LVL_MV_Prologue_Docks", "assets": ["/Game/Megavan/Props/Vehicles/SeaSecBoat (planned)"], "notes": "Not imported yet. The import script makes new assets only and places nothing."}
decisions:
  - date: 2026-12-22
    text: "Approved the Pacific Crown Security boat for modelling in Blender. The cabin says SEA SEC, not SECURITY, and there must be room for characters inside for cinematics."
    quote: "I love this - it should be SEA SEC title - but i approve this model - build it in blender. there will need to be space for models inside for cinematics."
gallery:
  - src: /images/sea-sec-boat/front.jpg
    caption: "The Blender model: grey hull, red stripe, crown logo and SEA SEC lettering."
    kind: "model"
    status: "Working"
    date: 2026-12-22
    source: "project-files/escape-boat-canal/security-boat/model/"
  - src: /images/sea-sec-boat/helm.jpg
    caption: "Inside the wheelhouse, looking forward at the helm."
    kind: "model"
    status: "Working"
    date: 2026-12-22
    source: "project-files/escape-boat-canal/security-boat/model/"
  - src: /images/sea-sec-boat/wheelhouse-open.jpg
    caption: "Starboard wall off, with grey stand-ins: driver 2.05 m, one more standing, one on the bench, one on deck."
    kind: "model"
    status: "Working"
    date: 2026-12-22
    source: "project-files/escape-boat-canal/security-boat/model/"
  - src: /images/sea-sec-boat/roof-off.jpg
    caption: "Roof off for a camera from above."
    kind: "model"
    status: "Working"
    date: 2026-12-22
    source: "project-files/escape-boat-canal/security-boat/model/"
---
## Now
Modelled and textured in Blender. The Art Director locked the design; the last small fixes were made after that review. It has not been imported into Unreal.

## Sizes
- 11.9 m long, 3.6 m wide, radar top 3.7 m above the water at rest.
- Wheelhouse floor about 2.4 x 2.1 m, 2.3 m headroom, 2.17 m under the radio shelf. The floor is level with the back deck.
- About 79,000 triangles in 12 meshes; three 4096 texture sets plus lettering, dials and the radar screen.

## Filming inside
The roof and each of the four walls are separate meshes. Hide one to put a camera there; its glass and fittings go with it. The door opens, the wheel turns, the radar spins and the seat swivels. Four people inside is tight: 79 cm from seat to bench.

## Files
/mnt/project-files/escape-boat-canal/security-boat/model/ (README with pivots and crew marks, FBX, textures, .blend, SeaSecBoat_Dec22_unreal.zip with the import script). Build scripts: escape-boat-canal/tools/seasec/.

## Gotchas
- Nanite is on only for the meshes without glass, because it does not take see-through materials.
- Check the lettering reads the right way round after import.
- Each lamp material needs a real light beside it.

## Open
- [[The getaway]] still calls it a work launch that Ray's boss makes them wash. A security boat needs a reason Ray's boss has the keys. The script has not been changed.
