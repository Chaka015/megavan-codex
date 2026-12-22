---
title: "SEA SEC boat build"
type: "build"
canon: "Canon"
summary: "The Pacific Crown Security patrol boat the crew steals in the getaway: approved mockup, Blender model with a walk-in wheelhouse, imported into Unreal but not placed."
aliases: ["SEA SEC boat", "Pacific Crown Security boat", "Escape boat", "Getaway boat"]
tags: ["production", "docks", "vehicles", "prologue"]
fields: {"area": "The docks, end of the north quay", "level": "LVL_MV_Prologue_Docks", "status": "In Unreal, not placed", "lead": "Props and Vehicles Lead, Art Director", "updated": "2026-12-22"}
related: ["The getaway", "Docks greybox build", "Pacific Crown"]
source: "Thread \"Mock up the escape boat and canal\" (Dec 22)"
unreal: {"level": "LVL_MV_Prologue_Docks", "assets": ["/Game/Megavan/Props/Vehicles/SeaSecBoat"], "notes": "43 assets imported Dec 22, nothing placed. Update 1 (deck collision, stern sign, glass, lamps) ran the same day; first versions are in Backup_Dec22_first_import."}
decisions:
  - date: 2026-12-22
    text: "Approved the Pacific Crown Security boat for modelling in Blender. The cabin says SEA SEC, not SECURITY, and there must be room for characters inside for cinematics."
    quote: "I love this - it should be SEA SEC title - but i approve this model - build it in blender. there will need to be space for models inside for cinematics."
gallery:
  - src: /images/sea-sec-boat/unreal-front.jpg
    caption: "In Unreal, spawned in the docks for the picture only."
    kind: "capture"
    status: "Working"
    date: 2026-12-22
    source: "project-files/escape-boat-canal/security-boat/unreal-captures/update1/"
  - src: /images/sea-sec-boat/unreal-stern.jpg
    caption: "The stern in Unreal, with SEA SEC readable after update 1."
    kind: "capture"
    status: "Working"
    date: 2026-12-22
    source: "project-files/escape-boat-canal/security-boat/unreal-captures/update1/"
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
Modelled and textured in Blender. The Art Director locked the model, paint and lettering after seeing them in Unreal. Still to do: lower lamp glow, a glass reflection, and a warm light in the wheelhouse before any cinematic. Imported into Unreal on Dec 22 as 43 new assets, with nothing placed; sizes, pivots and materials match. Update 1 ran the same day with no errors: deck collision, a readable stern sign, darker glass and dimmer lamps. Nobody has walked on the deck in Play yet.

## Sizes
- 11.9 m long, 3.6 m wide, radar top 3.7 m above the water at rest.
- Wheelhouse floor about 2.4 x 2.1 m, 2.3 m headroom, 2.17 m under the radio shelf. The floor is level with the back deck.
- About 79,000 triangles in 12 meshes; three 4096 texture sets plus lettering, dials and the radar screen.

## Filming inside
The roof and each of the four walls are separate meshes. Hide one to put a camera there; its glass and fittings go with it. The door opens, the wheel turns, the radar spins and the seat swivels. Four people inside is tight: 79 cm from seat to bench.

## Files
/mnt/project-files/escape-boat-canal/security-boat/model/ (README with pivots and crew marks, FBX, textures, .blend, SeaSecBoat_Dec22_update1.zip with the fixes, and first-import/ with the first Unreal package). Unreal pictures: security-boat/unreal-captures/. Build scripts: escape-boat-canal/tools/seasec/.

## Gotchas
- Nanite is on only for the meshes without glass, because it does not take see-through materials.
- Unreal 5.9 dropped the hull's UCX collision shapes on import. Update 1 added 20 simple boxes by script instead. They stick out a little under the bow and stern, below the deck.
- Unreal hides back faces and Blender does not. A plate that faces the wrong way looks fine in Blender and vanishes in Unreal, so check with back faces hidden before exporting.
- The side lettering reads correctly in Unreal on both sides.
- Each lamp material needs a real light beside it. The wheelhouse is dark under the docks night light, so it needs its own warm light for the cinematics.
- Unreal reports about 2,200 triangles for the hull. That is the Nanite fallback; the full 20,776 went in.

## Open
- [[The getaway]] still calls it a work launch that Ray's boss makes them wash. A security boat needs a reason Ray's boss has the keys. The script has not been changed.
