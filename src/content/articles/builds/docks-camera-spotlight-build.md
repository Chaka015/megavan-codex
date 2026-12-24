---
title: Docks camera and spotlight build
type: build
canon: Proposed
source: "Jordan's Dec 24 message and two reference pictures; drawing by Claude"
summary: "A security camera and a moving spotlight for the docks, drawn as a matching pair from two pictures Jordan sent. Mockup 1 waits for approval; the level still uses plain stand-ins."
fields: {"area": "The docks", "level": "LVL_MV_Prologue_Docks", "status": "Mockup, waiting on Jordan", "lead": "Props and Vehicles Lead, Art Director", "updated": "2026-12-24"}
decisions: [{"date": "2026-12-24", "text": "The security camera and the spotlight are drawn as a pair: similar, but separate pieces. The camera starts from a chunky off-white wall camera, the spotlight from an old ribbed studio spotlight.", "quote": "lets get the camera and the light drawn up - looking similar - complementary pieces but also separate."}]
gallery: [{"src": "/images/docks-camera-spotlight/pair.jpg", "caption": "Mockup 1: the camera and the spotlight side by side, same scale.", "kind": "concept", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/camera.jpg", "caption": "Mockup 1: the camera up close.", "kind": "concept", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/spotlight.jpg", "caption": "Mockup 1: the spotlight up close.", "kind": "concept", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/camera-from-behind.jpg", "caption": "Mockup 1: two cameras from 20 m away at night.", "kind": "concept", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/spotlight-on-crane.jpg", "caption": "Mockup 1: the spotlight on the first crane.", "kind": "concept", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}, {"src": "/images/docks-camera-spotlight/sheet.jpg", "caption": "Mockup 1: the whole sheet, with the four collar colours.", "kind": "sheet", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-cranes/camera-and-light/"}]
---

The mockup is drawn in code, not a game model. Nothing is modelled until Jordan approves the look.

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

## For the model

- Three separate parts each: fixed mount, pan part, tilting head. Each pivot sits on its joint, lens toward +X.
- The collar and the spotlight's lens need their own material slots, so the game can change their colour.
- Spotlights on crane A hang at (6576, 1020), 11.5 m up, and (5230, 2895), 13.2 m up, in yard cm.
- Art check, Dec 24: lock with fixes, and the picture fixes are made. Left for the model: wear on edges and bolts rather than in patches, detail on the camera's tilt drum, a cleaner spotlight lens, and a clearance test through the full tilt and pan.
- No hacking port is drawn, because how Lu's zap looks isn't decided.

Files: `/mnt/project-files/docks-cranes/camera-and-light/`. See also [[Docks stealth test build]].
