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
  - date: 2026-12-22
    text: "Build the bigger wheelhouse door, so Ray can walk in. The small starboard back window goes. (Picked on a decision card.)"
  - date: 2026-12-22
    text: "Build the sun visor and key ring over the wheel as mocked up: a worn flip-down visor with the keys on a cork float hidden behind it. (Picked on a decision card.)"
gallery:
  - src: /images/sea-sec-boat/mockup-sheet.jpg
    caption: "The mockup Jordan approved for modelling. It still says SECURITY; Jordan changed that to SEA SEC in the same message, and the finished boat is right."
    kind: "sheet"
    status: "Superseded"
    date: 2026-12-22
    source: "project-files/escape-boat-canal/security-boat/pcs-boat-sheet.png"
  - src: /images/sea-sec-boat/visor-unreal.jpg
    caption: "The visor down in Unreal, under the boat's own light. The keys are placed in mid-air for the picture only."
    kind: "capture"
    status: "Working"
    date: 2026-12-22
    source: "project-files/escape-boat-canal/security-boat/unreal-captures/update10/"
  - src: /images/sea-sec-boat/visor-down.jpg
    caption: "The sun visor model, flipped down. Jordan approved the mockup; this is the finished model in Blender."
    kind: "model"
    status: "Working"
    date: 2026-12-22
    source: "project-files/escape-boat-canal/security-boat/visor-keys/model/"
  - src: /images/sea-sec-boat/key-ring.jpg
    caption: "The key ring model: cork float, two keys and a brass SEA SEC tag."
    kind: "model"
    status: "Working"
    date: 2026-12-22
    source: "project-files/escape-boat-canal/security-boat/visor-keys/model/"
  - src: /images/sea-sec-boat/bigger-door.jpg
    caption: "The bigger wheelhouse door on the moored boat, before the lamp shadow fix."
    kind: "capture"
    status: "Working"
    date: 2026-12-22
    source: "project-files/escape-boat-canal/security-boat/unreal-captures/update6/"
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

The back deck has two lamps, one each side of the door, so the open door no longer leaves the port half dark (update 5, Dec 22).

The bigger door is in (update 6). Ray walks in and out through it in Play, with about 10 cm of side play. The back wall and door have their own 2048 texture set, `MI_SeaSec_Aft`.

Update 7 moved the deck lamps' light off the wall, which removed the long streaky shadows, and narrowed the bollard's collision box. The Art Director passed the model, paint and shadows.

Update 8 added a soft glow at the port deck lamp, so the wall there reads. The Art Director checked the pictures on Dec 22: the red edge on the door is gone and the port wall is lit.

Still to do for the getaway cutscene:
- Light shining onto the dash has jagged shadow edges when seen through the door window. Fix it if a shot looks in that way.
- From the back deck, the red label on the dash was still blurred after STEP "sharp". It reads clearly from the helm.
- The door hasn't yet been looked at in the normal Play view since update 8.

## Sizes
- 11.9 m long, 3.6 m wide, radar top 3.7 m above the water at rest.
- Wheelhouse floor about 2.4 x 2.1 m, 2.3 m headroom, 2.17 m under the radio shelf. The floor is level with the back deck.
- About 79,000 triangles in 12 meshes; three 4096 texture sets plus lettering, dials and the radar screen.
- Wheelhouse door: 1.0 m wide, 2.27 m from deck to frame. Ray's capsule (86 cm wide, 221 cm tall) clears it in Blender; the first door was 76 cm by 2 m and did not fit him.

## Getting Ray aboard
Tried in Play on Dec 22 with Ray's 86 cm wide capsule:
- At his full 221 cm he sticks on the rail under the pipe rack. At 180 cm he steps down and gets into the wheelhouse, only just clearing the rack. So have him duck there.
- Keep the door shut while he steps down, then open it. Open, it walls off that side of the deck.
- His capsule stops 143 cm short of the wheel, between the seat and the bench. His body does fit at the wheel: a 2.05 m stand-in driver clears the seat, wheel, walls and roof in Blender. So in the cutscene, place him at the helm on a cut, as the script needs him steering.
- A Gabe-sized capsule walks from the rail to beside the wheel upright.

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
- When a script adds parts to a Blueprint, find the root with `is_root_component`. Unreal does not list the root first, and update 5's lamps first landed on the radar.
- Before taking pictures, make Unreal load the boat's textures at full size (update 8, STEP "sharp"). A tiny copy puts a red edge on the door and loses the small lettering.
- The side lettering reads correctly in Unreal on both sides.
- Each lamp material needs a real light beside it. The Blueprint carries them, so they move with the boat.
- Unreal reports about 2,200 triangles for the hull. That is the Nanite fallback; the full 20,776 went in.

## Open
- The sun visor and key ring are in Unreal on the moored boat (updates 9 and 10). The cork float peeks out slightly when folded, as in the approved mockup. The wheelhouse light still throws hard, jagged shadow edges on the ceiling and window pillars; soften it when the cutscene is lit. For the cutscene, the `Visor` component's pitch is 0 folded up and 88 down. When it drops, hide `KeyRing_Folded` and start a loose `SM_SeaSec_KeyRing` falling into Ray's palm.
