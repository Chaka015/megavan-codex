---
title: "SEA SEC boat build"
type: "build"
canon: "Canon"
summary: "The Pacific Crown Security patrol boat the crew steals in the getaway: approved mockup, Blender model with a walk-in wheelhouse, moored at the getaway ladder in the docks level."
aliases: ["SEA SEC boat", "Pacific Crown Security boat", "Escape boat", "Getaway boat"]
tags: ["production", "docks", "vehicles", "prologue"]
fields: {"area": "The docks, end of the north quay", "level": "LVL_MV_Prologue_Docks", "status": "Moored in the docks level", "lead": "Props and Vehicles Lead, Art Director", "updated": "2026-12-22"}
related: ["The getaway", "Docks greybox build", "Pacific Crown"]
source: "Thread \"Mock up the escape boat and canal\" (Dec 22)"
unreal: {"level": "LVL_MV_Prologue_Docks", "assets": ["/Game/Megavan/Props/Vehicles/SeaSecBoat"], "notes": "BP_SeaSecBoat is the whole boat as one piece. Moored as SeaSecBoat_Getaway in LVL_MV_Prologue_Docks_Gameplay at (19711, 12388, -300), yaw 25. Each update backed up what it changed in Backup_Dec22 folders."}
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
Modelled, textured and in Unreal. The Art Director locked the model, paint and lettering. `BP_SeaSecBoat` holds all the parts and lights, and one is moored at the getaway ladder in the docks level (saved Dec 22, not committed to Diversion).

Tried in Play: the player can drop from the quay to the back deck, stand on the roof, and walk through the open wheelhouse door to the helm. The ladder only works downwards, because no climbing is set up. The window reflection, lamp glow and warm wheelhouse light are in.

Waiting to run: update 5, a second deck lamp on the port side, because the open door shades that half of the back deck.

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
- The boat sits 210 cm off the quay. At 250 cm the player gets wedged between the ladder and the boat.
- For Sequencer, turn the Door component's yaw: 0 is shut, -100 is open.
- Glass reflections are painted into the boat's own glass material, because the project has reflections on see-through surfaces turned off.
- The side lettering reads correctly in Unreal on both sides.
- Each lamp material needs a real light beside it. The Blueprint carries them, so they move with the boat.
- Unreal reports about 2,200 triangles for the hull. That is the Nanite fallback; the full 20,776 went in.

## Open
- **Ray does not fit the door.** It is 72 to 76 cm wide and 2 m high in Unreal; Ray's capsule is 86 cm wide and 221 cm tall. Gabe walks through, and Wren and Lu fit. [[The getaway]] has Ray at the wheel, inside. A 1 m by 2.24 m door is drawn and waiting on Jordan (proposed, Claude). Otherwise the scene cuts to Ray already at the wheel.
- [[The getaway]] still calls it a work launch that Ray's boss makes them wash. A security boat needs a reason Ray's boss has the keys. The script has not been changed.
