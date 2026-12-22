---
title: "Character tech: Height policy"
type: "tdd"
canon: "Canon"
summary: "Height comes from the MetaHuman body shape, and actor scale stays at 1.0. Scaling an actor shrinks everything uniformly, which reads as a small human and not a different build, and it drags animation play rates, physics..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Character tech]]", "order": 200, "updated": "2026-12-21"}
related: ["Character tech"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1Y2G_XS0veWzRIpWVJVfKxT64M4ND0lOTI7MedGGotAU/edit"
---
**Height comes from the MetaHuman body shape, and actor scale stays at 1.0.** Scaling an actor shrinks everything uniformly, which reads as a small human and not a different build, and it drags animation play rates, physics and cloth along. MetaHumanToolset.set\_body\_shape takes height\_cm, muscularity, fat and masculine\_feminine on a 0 to 1 scale (the Creator's own sliders use \-1 to 1); 137 cm was accepted with no clamping.  
Three rules came out of getting this wrong:

1. **Set height after conforming and before Create Full Rig.** Auto Solve resets body parameters (Declan went from 165 to 157.52 across the solve).  
2. **Once a character is rigged, the editor locks modelling operations and set\_body\_shape silently stops reaching the geometry** while still returning and reading back the new value. That is how Brannock was recorded as 137 cm with a 162 cm body for a day. Re-running Assembly does not help; it assembles whatever the rig has (his bounds came back byte-identical). Reaching a new height means Remove Rig, set the shape, Create Full Rig, Download Texture Sources and Assembly, then re-copying grooms and bindings onto the walker, re-retargeting the walk and re-deriving boots, belt and pads.  
3. **Every actor is at scale 1.0.** Ray had been 1.14 and Brannock 1.05, which double-counted height now that the body carries it (Ray read about 234 cm on screen against his 205).

Heights as the assets actually are, which is canon where the written numbers disagreed:

|  | cm | muscularity | fat | masc/fem | Note   |
| :---- | :---- | :---- | :---- | :---- | :---- |
| Ray Drake | 205 | 0.57 | 0.52 | 0.34 | Raised from 201.5 on Nov 17 |
| Gabriel | 180 | 0.60 | 0.35 | 0.00 |  |
| Lu | 186 | 0.50 | 0.52 | 0.49 | Canon 186 (Jordan, Dec 3). Rebuilt and locked Dec 3; face mesh top 186.1. The other columns are old asset values |
| Declan | 165 | 0.52 | 0.48 | 0.37 | 15 cm under Gabe; his body is a lower-res mesh (8,568 verts against 25,328 for the others) |
| Brannock | about 162 | 0.70 (asset) | 0.60 (asset) | 0.10 (asset) | Mesh measures about 162; asset still says 137 |
| Wren | 168 | 0.44 | 0.48 | 0.60 | 168 per Jordan (Dec 2, rebuilt to match her sheet), superseding the earlier 160.1 cm figure. The other columns are old asset values |

**Brannock stays at about 162 cm, "a short man", not a native dwarf build** (Jordan's call, Nov 17 evening), rather than Remove Rig and the full round trip. If the dwarf proportions want pushing later, that is a Creator sculpt (broader, shorter limbs at the height he has), with no cloud round trip. His asset still says 137; set it to 162 the next time anyone has it open, because 137 is what would apply if the rig were ever removed and that is no longer the intent. Lu is 186 cm (Jordan, Dec 3), taller than his written 183\. The bald build measured 134.5 cm, so his height needs Remove Rig, the new body shape, a new rig and Assembly, and it is set before any garment is fitted to his build.
