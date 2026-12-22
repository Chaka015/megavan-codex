---
title: "Clothing history: Fit: what it actually was"
type: "tdd"
canon: "Canon"
summary: "The fit problem was a component scale, not the drape. Ray's and Brannock's garment components carried a compensation scale cancelling their walker's actor scale, which made clothes smaller than the bodies wearing them:"
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing and gear (history)]]", "order": 1100, "updated": "2026-12-21"}
related: ["Clothing and gear (history)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
The fit problem was a component scale, not the drape. Ray's and Brannock's garment components carried a compensation scale cancelling their walker's actor scale, which made clothes smaller than the bodies wearing them:

|  | actor scale was | garment components were | Body and Outfit   |
| :---- | :---- | :---- | :---- |
| Ray | 1.14 | 0.877 on Belt, Boots, Trousers, Vest | 1.0 |
| Brannock | 1.05 | 0.9524 on Belt, Boots, KneePads, PlateCarrier, Trousers | 1.0 |
| Lu | 1.0 | z-only 0.9804 on Boots, Coat, ShoulderPlates, Trousers | 1.0 |

0.877 is 1/1.14 and 0.9524 is 1/1.05. The trousers were 12 percent smaller than the legs and shrank toward the component origin, so Ray walked with one trouser leg on and the other bare from hip to floor. Lu's z-only 0.9804 was a leftover from an actor z-stretch that had been reset. All garment components are back at (1,1,1) and saved. Audit as full vectors; an earlier pass printed only scale.x and reported Lu clean. The audit one-liner: read relativeScale3D on every non-skip component of every walker and flag anything where x, y or z differs from 1\. Gabe, Wren and Declan were already clean. Judge garments from two or three metres in Simulate; a dark baked garment against dark ground reads as bare skin across a level.  
**The refit tool** (/home/claude/megavan/scripts/refit.py, with pair.py rendering original against refit): a garment FBX and a body FBX carry the same 341-bone armature at different rest poses (the garment at metahuman\_base\_skel, the body at the character's). The script poses the garment's armature onto the body's rest pose parents-first, bakes the deformed mesh, calls pose.armature\_apply() so that becomes the new rest, writes the vertices back and exports with weights intact. Honest scope: UE's leader pose already applies that base-to-character warp at runtime, so at rest the refit is close to a no-op; its value is correct skinning under animation. Ray's shirt, trousers and vest were refit (SKM\_Ray\_\*\_fit) and stay. It also fixed Lu's boots, whose whole rig was translated 54 mm in x (boot foot\_l at \+0.186 and foot\_r at \-0.078 against a body at \+0.124 and \-0.131, both feet out the sides); SKM\_Lu\_Boots\_v4 is imported with MI\_Megavan\_Leather and wired to his walker. scripts/measure.py prints ellipse circumference of a plus or minus 1 cm section at named heights; Brannock's ankle is 23.2 cm against 21.10 for the stock Man, on thinner calves (28.4 against 34.30), so the dwarf build is doing its job. scripts/feet.py checks boot fit.  
**Cast bodies exported:** Lu's body is SKM\_MHC\_Lu\_BodyMesh.fbx in the outfits folder (3.9 MB, larger because morph targets and all four LODs came through); Wren's is still the only one not exported. Export method: select the asset over MCP, right-click the tile, Asset Actions, Export, type the full path, Export in the FBX options dialog.
