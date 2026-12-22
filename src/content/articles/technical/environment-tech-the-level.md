---
title: "Environment tech: The level"
type: "tdd"
canon: "Canon"
summary: "/Game/Megavan/Levels/LvlMegavanTest (map file Content/Megavan/Levels/LvlMegavanTest.umap), with a companion Level Sequence LSWalkTest. It is a greybox of a Victoria-style waterfront, built from engine primitives..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Levels and materials", "part_of": "[[Environment tech]]", "order": 100, "updated": "2026-12-21"}
related: ["Environment tech"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1CKhwt20tsQaDL0g99PBu49N7Sho7AffYSxnxfpbo3a0/edit"
---
/Game/Megavan/Levels/Lvl\_Megavan\_Test (map file Content/Megavan/Levels/Lvl\_Megavan\_Test.umap), with a companion Level Sequence LS\_WalkTest. It is a greybox of a Victoria-style waterfront, built from engine primitives (/Engine/BasicShapes/Cube and Cylinder, scaled non-uniformly, all on BasicShapeMaterial), except Floor (/Engine/MapTemplates/SM\_Template\_Map\_Floor with MI\_PrototypeGrid\_Gray). It holds 149 cube actors, 98 cylinder actors, one floor, the character walkers and lighting and sky actors (DirectionalLight, SkyLight, SkyAtmosphere, VolumetricCloud, ExponentialHeightFog, a PostProcessVolume and a PlayerStart). Units are centimetres, Z \= 0 is the land deck, the water surface is at z \= \-300 (Bar\_Water at (350, 2400, \-400) scale 47 x 26 x 2\) and the seabed at about z \= \-550. A copy exists in the UE 5.9 test project.  
Zones, in world coordinates:

* **Checkpoint compound, south edge (y about \-2000):** Checkpoint\_Booth (x \-75 to 75, z 0 to 260), boom arms and posts, thin 110 cm fence strips around the compound (Fence\_\*, with a gap at x 900 to 1300 for the ramp), lamp posts 600 high with arms (Lamp\_Post\_\*, Lamp\_Arm\_\*) on the S, E and W sides, and cube cameras on posts (Camera\_Checkpoint, Camera\_S, Camera\_W, Camera\_E, Camera\_DetectorGate, Camera\_Ramp, Camera\_Shore).  
* **Car lot (y about \-1360 to \-840):** six greybox vehicles, each a body cube, cabin cube and four cylinder wheels: sedan, pickup, hatchback, cargo van (the tallest, to z 205), security SUV (with a light-bar emissive) and microcar, in the Parking\_Cars outliner folder, x \-1500 to 1400\. The open aisle north of them (y \= \-700) is where the cast stands.  
* **Detector gate and ramp:** a walk-through scanner arch (Detector\_Top, x 1062 to 1188, z 0 to 244), guard booth (x 660 to 860, y 510 to 690\) and ten Ramp\_Step cubes (x 900 to 1300, y 700 to 1200, up to z 100\) leading to the shore.  
* **Shore:** Terrain\_SeaWall (x \-2000 to \-100, y 1100 to 1200, z \-500 to 0, the vertical brutalist quay face), 20 stepped Terrain\_Beach cubes, Terrain\_Seabed, and placeholder water slabs Bar\_Water and Bar\_Water\_West. Real ocean is a water-material job and sky is the atmosphere actors, so neither is a tiling texture.  
* **West: floating dock and seaplane.** Floating\_Dock (x \-976 to \-676, y 1300 to 2100, z \-310 to \-285) with three crates, an 18-step Seaplane\_Stair from the quay, and the seaplane built from cylinders and thin slabs (fuselage, a roughly 9 m wing, tail fin and stabiliser, nose, propeller, two floats and four struts), sitting low with its tail toward the quay. It is dieselpunk: riveted aluminium skin, doped fabric, radial-engine nose, no sleek sci-fi surfaces.  
* **East: the independent bar on pilings.** 36 Bar\_Piling cylinders (about 50 cm across, to z 490, driven into the seabed), a boardwalk (z 60 to 100), a 20-step Bar\_Stair to the floor slab (x 0 to 2000, y 1800 to 3000, z 480 to 500), walls to z 765, a counter at (950, 2700), back shelf, DJ booth, eight tables and sixteen stools, and three TVs on the north wall at x 700, 950 and 1200\. **There is no roof and no east wall**; the room is open to the east. The orc bartender (Ray's model as a placeholder) stands at (950, 2870, 500). The dock deck around the bar is at z 100, dropping to 0 further south. Water is open west of about x \= \-800, east of about x \= 2200 and north of about y \= 3400\.

SceneTools.trace\_world is the quick way to find a surface height: trace straight down from z \= 900 and subtract the returned distance.
