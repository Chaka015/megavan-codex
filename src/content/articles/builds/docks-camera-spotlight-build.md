---
title: Docks camera and spotlight build
type: build
canon: Canon
source: "Jordan's Dec 24 message and two reference pictures; drawing by Claude"
summary: "A security camera and a moving spotlight for the docks, drawn as a matching pair from two pictures Jordan sent. The look is approved and both are modelled and, since Dec 25, stand in the docks."
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "In the docks", "lead": "Props and Vehicles Lead, Art Director", "updated": "2026-12-25"}
decisions: [{"date": "2026-12-25", "text": "Turn the searchlight's visible beam orange when it notices you, so it no longer looks like the red of being caught.", "quote": "Yes, save both (picked on a card)"}, {"date": "2026-12-25", "text": "The finished security cameras in the docks are good.", "quote": "Sec cams good"}, {"date": "2026-12-25", "text": "Put the camera, the spotlight and the boss light in the docks, and add a small rear light to the camera so its state reads from behind. The stand-ins are kept so it can be undone.", "quote": "Yes, add a rear light (picked on a card)"}, {"date": "2026-12-24", "text": "Approved the look of the security camera and the spotlight, and building both as game models.", "quote": "Approve, model both (picked on a card)"}, {"date": "2026-12-24", "text": "The security camera and the spotlight are drawn as a pair: similar, but separate pieces. The camera starts from a chunky off-white wall camera, the spotlight from an old ribbed studio spotlight.", "quote": "lets get the camera and the light drawn up - looking similar - complementary pieces but also separate."}]
gallery: [{"src": "/images/docks-camera-spotlight/in-docks-noticed.jpg", "caption": "In the docks: the searchlight has noticed you.", "kind": "capture", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/docks-cranes/captures/docks-security-placed/look/saved/"}, {"src": "/images/docks-camera-spotlight/in-docks-camera.jpg", "caption": "In the docks: a camera has you, 20 m away.", "kind": "capture", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/docks-cranes/captures/docks-security-placed/swap/pictures/"}, {"src": "/images/docks-camera-spotlight/in-docks-spotlight.jpg", "caption": "In the docks: the searchlight on the first crane has you.", "kind": "capture", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/docks-cranes/captures/docks-security-placed/swap/pictures/"}, {"src": "/images/docks-camera-spotlight/rear-light.jpg", "caption": "The camera from behind with its rear light (render, not Unreal).", "kind": "model", "status": "Approved", "date": "2026-12-25", "source": "/mnt/project-files/docks-cranes/camera-and-light/rear-light/"}, {"src": "/images/docks-camera-spotlight/unreal-spotlight.jpg", "caption": "Night test in Unreal: the spotlight when it has you.", "kind": "capture", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/docks-cranes/captures/security-test/glow2/"}, {"src": "/images/docks-camera-spotlight/unreal-camera.jpg", "caption": "Night test in Unreal: the camera when it has you.", "kind": "capture", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/docks-cranes/captures/security-test/glow2/"}, {"src": "/images/docks-camera-spotlight/models.jpg", "caption": "The finished game models side by side, same scale (render, not Unreal).", "kind": "model", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/model/"}, {"src": "/images/docks-camera-spotlight/model-camera.jpg", "caption": "The finished camera model.", "kind": "model", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/model/"}, {"src": "/images/docks-camera-spotlight/model-spotlight.jpg", "caption": "The finished spotlight model.", "kind": "model", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/model/"}, {"src": "/images/docks-camera-spotlight/pair.jpg", "caption": "Mockup 1: the camera and the spotlight side by side, same scale.", "kind": "concept", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/camera.jpg", "caption": "Mockup 1: the camera up close.", "kind": "concept", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/spotlight.jpg", "caption": "Mockup 1: the spotlight up close.", "kind": "concept", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/camera-from-behind.jpg", "caption": "Mockup 1: two cameras from 20 m away at night.", "kind": "concept", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/spotlight-on-crane.jpg", "caption": "Mockup 1: the spotlight on the first crane.", "kind": "concept", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/sheet.jpg", "caption": "Mockup 1: the whole sheet, with the four collar colours.", "kind": "sheet", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}]
---

Both are finished as game models. They passed a night test in an empty Unreal level on Dec 25. Jordan approved putting them in the docks that morning, with a rear light on the camera, and they were saved there the same day: four cameras and two searchlights, all gameplay tests passed.

## What they share

- Worn off-white cast housing, side ribs with dark vents, round joints with three screws, slack black cables.
- One lit collar that shows the state. It reads from the side, the front and below. From behind it hardly shows, so the camera has a second small lamp under a hood above its cooling fins. It uses the same `Status` material.

## What sets them apart

| | Camera | Spotlight |
|---|---|---|
| Shape | Long, angular, tapering snout with a hood, deep lens and dark amber visor | Fat ribbed body, wide flared rim, stepped glass lens, domed back |
| Mount | Round plate and arm on a 4.5 m pole or a wall | Yoke hanging from a round swivel |
| Movement | Pans 35 degrees each way; looks 25 degrees down, drops to 70 when dead | Turns all the way round; tilts 5 to 80 degrees down |

## Collar colours

Warm white watching, amber noticed you, red has you, off when dead. Blue for being zapped is not settled or tested.

These values hold in Unreal at the docks' night exposure. They apply to the camera, the spotlight and the [[Docks boss light build]].

| | Watching | Noticed | Has you |
|---|---|---|---|
| `Color`, linear | 1, .83, .60 | 1, .10, .01 | 1, 0, .02 |
| Collar `Glow` | 1.5 | 0.8 | 0.75 |
| Spotlight lens `Glow` | 6 | 5 | 4 |
| Boss lens `Glow` | 4 | 2 | 2 |
| Boss eye `Glow` | 2 | 1 | 1 |

The searchlight's visible beam uses its own noticed colour, linear (1, 0.35, 0.03), because the normal amber looks red against the blue night sky. Going brighter turns red into orange. A pulse should dip below these numbers, never above. A red beam needs far fewer candela than a white one: start at 6,000.

## The models

| Piece | Triangles | Pivot |
|---|---|---|
| SecCam_Pole | 1,168 | Centre of the camera's round cup, 438 cm above the ground |
| SecCam_Mount, SecCam_Pan | 6,376 and 4,672 | Same point; Pan turns sideways |
| SecCam_Head | 11,506 | Tilt joint, 20.5 cm above the cup |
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
- Art check on the models, Dec 24: lock with fixes, and the fixes are made. Night check, Dec 25: colours corrected. Look again in the docks at the camera's dark mouth and at shadow edges.
- No hacking port is drawn, because how Lu's zap looks isn't decided.

Files: `/mnt/project-files/docks-cranes/camera-and-light/`; the Unreal package is `model/DockSecurity_for_Unreal.zip`. See also [[Docks stealth test build]].
