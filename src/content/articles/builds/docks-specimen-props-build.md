---
title: "Docks cargo: spider tank, stone head and dwarf bronze"
type: "build"
canon: "Proposed"
summary: "Three large pieces of cargo for the docks, approved by Jordan on Dec 31: a live deep-sea spider in an armoured tank, a toppled orc stone head, and a dwarf bronze. Saved in Unreal, not placed in the docks yet."
aliases: ["Spider tank", "Specimen tank", "Orc stone head", "Dwarf bronze"]
tags: ["production", "props", "docks", "prologue"]
fields: {"area": "Prologue: docks", "level": "None yet", "status": "Saved in Unreal and art checked; waiting to be placed", "lead": "Props and Vehicles Lead", "updated": "2026-12-31"}
related: ["Deep sea spiders", "AI 3D models: Meshy and Tripo"]
decisions: [{"date": "2026-12-31", "text": "The stone head, the dwarf bronze and the spider tank are approved for the docks. The dwarf bronze needs feet.", "quote": "those three are great - but the dwarf needs feet."}, {"date": "2026-12-31", "text": "The spider is in an armoured, lit tank with a small window, leaning towards sci-fi alien horror.", "quote": "the tank should have more coverage than that - a smaller viewing window - thick security metal around it and some ominus lights."}, {"date": "2026-12-31", "text": "The tank sits on a platform it can be shipped on, because this is a working dock.", "quote": "this is approved. - tho needs to be on a platform - this is in a moving docks area"}, {"date": "2026-12-31", "text": "The finished models of the spider tank, the stone head and the dwarf bronze are approved.", "quote": "i approve those models for meshy"}]
gallery: [{"src": "/images/docks-specimen-props-build/after-fixes.jpg", "caption": "The tank and the bronze in an Unreal test level at night, after the fixes. The bronze is lit by one orange lamp.", "kind": "capture", "status": "Working", "date": "2026-12-31", "source": "/mnt/project-files/meshy-final-credits/r8/results-fixes/docks_generator_results.zip"}, {"src": "/images/docks-specimen-props-build/in-unreal.jpg", "caption": "The three pieces in an Unreal test level at night, before the last small fixes.", "kind": "capture", "status": "Working", "date": "2026-12-31", "source": "/mnt/project-files/meshy-final-credits/r8/results/specimen_props_results.zip"}, {"src": "/images/docks-specimen-props-build/spider-tank.jpg", "caption": "The finished tank on its shipping platform, and the view through the window.", "kind": "model", "status": "Working", "date": "2026-12-31", "source": "/mnt/project-files/meshy-final-credits/r8/"}, {"src": "/images/docks-specimen-props-build/stone-head-and-bronze.jpg", "caption": "The finished stone head on its timbers, and the dwarf bronze on its plinth.", "kind": "model", "status": "Working", "date": "2026-12-31", "source": "/mnt/project-files/meshy-final-credits/r8/"}, {"src": "/images/docks-specimen-props-build/tank-painting.jpg", "caption": "The painting of the tank that Jordan approved.", "kind": "concept", "status": "Approved", "date": "2026-12-31", "source": "/mnt/project-files/meshy-final-credits/r8/"}]
---
The look is Jordan's decision. The rest is Claude's working state.

![The spider tank](/images/docks-specimen-props-build/spider-tank.jpg)

## What they are
| Piece | Size | How it's made |
|---|---|---|
| Spider tank | 2.5 m across, 2.9 m high with the platform | Spider from Meshy; tank, control box, hoses, chains and generator by hand |
| Shipping platform (a flat rack) | 20-foot container size, 2.6 m high at the ends | By hand; usable without the tank |
| Orc stone head on timbers | 2.5 m high | Head from Meshy; timbers, straps and ratchets by hand |
| Dwarf bronze on a plinth | 2.1 m high with the plinth | Figure from Meshy; plinth by hand |

![The stone head and the dwarf bronze](/images/docks-specimen-props-build/stone-head-and-bronze.jpg)

## What they say about the world
Jordan approved these with the props. Names and history are open.

- **A fallen orc empire** left statues of its rulers. One of the heads is being shipped through the docks.
- **A live, young deep-sea spider** is being shipped through the docks. Who is buying it, and why, isn't decided. See [[Deep sea spiders]].

## Moving the tank
It is chained to a flat rack, so a crane or container lifter takes the whole thing by its corners. The generator keeps the pump and lights running. The tank stands higher than the rack's ends, so nothing can be stacked on top: it goes on a truck, or as the top box on a ship.

## Placing it
The Art Director's advice, not decided: keep the tank off the main route, and away from the container reveal, so it doesn't upstage it. In the rain the window stays the brightest part, the white strips stay well below it, and the red lamp only lights what's near it.

## State
![In Unreal at night](/images/docks-specimen-props-build/in-unreal.jpg)

- **In Unreal since Dec 31**, saved in `/Game/Megavan/Props/SpecimenProps` and placed nowhere. Results: `/mnt/project-files/meshy-final-credits/r8/results/`.
- **First fixes saved Dec 31:** the spider sits nearer the window so its face shows, the lamp is deep red, and the bronze is darker, rougher and greener in the folds. The Art Director passed the stone head and the bronze.
- **Tank leg saved Dec 31:** the spider's raised leg stuck out of the water like a loose stick, seen from the right. It now sits behind the water surface. The Art Director passed all three pieces to be placed, with a last look at one docks picture of each.
- **Turn the tank's window towards the player's route.** From the sides you mostly see the window's frame.
- **Light when placing:** the stone head needs a soft light from the side, or its eyes go black. The bronze needs some cool fill, or it reads as gold under an orange lamp. If it still does in the docks, darken the raised areas another 20% and make the green patches non-metallic.
- **The tank needs two small lights** wherever it is placed, one inside and one at the red lamp. They aren't part of the mesh; both fixes packages add them with `lamps(tank)`.
- **Saved Glow values:** TankWater 8, TankMurk 5, TankStrip_On 0.3. The haze in front hides the water, so the two go up together.
- Blender sources: `/mnt/project-files/meshy-final-credits/r8/built/source/`.
