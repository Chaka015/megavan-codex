---
title: Docks camera and spotlight build
type: build
canon: Canon
source: "Jordan's Dec 24 message and two reference pictures; drawing by Claude"
summary: "A security camera and a moving spotlight for the docks, drawn as a matching pair from two pictures Jordan sent. The look is approved and both are modelled; the level still uses plain stand-ins."
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "Modelled, Unreal test next", "lead": "Props and Vehicles Lead, Art Director", "updated": "2026-12-24"}
decisions: [{"date": "2026-12-24", "text": "Approved the look of the security camera and the spotlight, and building both as game models.", "quote": "Approve, model both (picked on a card)"}, {"date": "2026-12-24", "text": "The security camera and the spotlight are drawn as a pair: similar, but separate pieces. The camera starts from a chunky off-white wall camera, the spotlight from an old ribbed studio spotlight.", "quote": "lets get the camera and the light drawn up - looking similar - complementary pieces but also separate."}]
gallery: [{"src": "/images/docks-camera-spotlight/models.jpg", "caption": "The finished game models side by side, same scale (render, not Unreal).", "kind": "model", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/model/"}, {"src": "/images/docks-camera-spotlight/model-camera.jpg", "caption": "The finished camera model.", "kind": "model", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/model/"}, {"src": "/images/docks-camera-spotlight/model-spotlight.jpg", "caption": "The finished spotlight model.", "kind": "model", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/model/"}, {"src": "/images/docks-camera-spotlight/pair.jpg", "caption": "Mockup 1: the camera and the spotlight side by side, same scale.", "kind": "concept", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/camera.jpg", "caption": "Mockup 1: the camera up close.", "kind": "concept", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/spotlight.jpg", "caption": "Mockup 1: the spotlight up close.", "kind": "concept", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/camera-from-behind.jpg", "caption": "Mockup 1: two cameras from 20 m away at night.", "kind": "concept", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/spotlight-on-crane.jpg", "caption": "Mockup 1: the spotlight on the first crane.", "kind": "concept", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/sheet.jpg", "caption": "Mockup 1: the whole sheet, with the four collar colours.", "kind": "sheet", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}]
---

Both are finished as game models. They have not been tested in Unreal yet, and swapping them for the stand-ins in the docks comes after Jordan has seen that test.

## What they share

- Worn off-white cast housing, side ribs with dark vents, round joints with three screws, slack black cables.
- One lit collar that shows the state. It runs right round, so it reads from the side, from behind and from below.

## What sets them apart

| | Camera | Spotlight |
|---|---|---|
| Shape | Long, angular, tapering snout with a hood, deep lens and dark amber visor | Fat ribbed body, wide flared rim, stepped glass lens, domed back |
| Mount | Round plate and arm on a 4.5 m pole or a wall | Yoke hanging from a round swivel |
| Movement | Pans 35 degrees each way; looks 25 degrees down, drops to 70 when dead | Turns all the way round; tilts 5 to 80 degrees down |

## Collar colours

Test values from the docks stealth work, not settled: warm white watching, amber noticed you, red has you, blue being zapped, off when dead.

## The models

| Piece | Triangles | Pivot |
|---|---|---|
| SecCam_Pole | 1,168 | Centre of the camera's round cup, 438 cm above the ground |
| SecCam_Mount, SecCam_Pan | 6,376 and 4,672 | Same point; Pan turns sideways |
| SecCam_Head | 10,950 | Tilt joint, 20.5 cm above the cup |
| Spotlight_BracketLeg, Spotlight_BracketBeam | 2,660 and 1,696 | The flange the spotlight hangs from |
| Spotlight_Pan | 7,368 | Same flange; turns sideways |
| Spotlight_Head | 19,688 | Tilt joint, 86 cm below the flange |

- **Lens centre from the head's pivot, cm:** camera (42, 0, 20.3), spotlight (36, 0, -0.5). The lens points along +X. Put a light just in front, at x 56 on the camera and x 50 on the spotlight.
- **Safe movement, tested outside Unreal:** camera 25 to 70 degrees down with 35 degrees of turn each way; at 15 degrees it touches its pole. Spotlight 5 to 80 degrees down through a full turn.
- **Changing the state:** the collar (`Status`) and the spotlight's glass (`Lens`) have their own materials with `Color` and `Glow`. `Glow` 0 is off.
- **Visor:** solid dark amber that fakes glass, so the mesh can use Nanite.
- One 2048 texture set for each device. The pole and brackets reuse the crane paints.
- Assets go in `/Game/Megavan/Props/DockSecurity`.
- Spotlights on crane A hang at (6576, 1020), 11.5 m up, and (5230, 2895), 13.2 m up, in yard cm.
- Art check on the models, Dec 24: lock with fixes, and the fixes are made. Still to check in Unreal at night: the visor, the lens and the collar's brightness.
- No hacking port is drawn, because how Lu's zap looks isn't decided.

Files: `/mnt/project-files/docks-cranes/camera-and-light/`; the Unreal package is `model/DockSecurity_for_Unreal.zip`. See also [[Docks stealth test build]].
