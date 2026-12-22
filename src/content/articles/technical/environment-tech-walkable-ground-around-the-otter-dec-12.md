---
title: "Environment tech: Walkable ground around the Otter (Dec 12)"
type: "tdd"
canon: "Canon"
summary: "What has collision: the forecourt ramp, plaza and lot, promenade, park lawns, paths and stairs, lookout, seaplane float and the water-side pavement of Wharf St are BlockAll. Their SMHBG meshes use complex collision as..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Levels and materials", "part_of": "[[Environment tech: Victoria pier backdrop (LVL_MV_Prologue_Pier)]]", "order": 507, "updated": "2026-12-21"}
related: ["Environment tech: Victoria pier backdrop (LVL_MV_Prologue_Pier)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1CKhwt20tsQaDL0g99PBu49N7Sho7AffYSxnxfpbo3a0/edit"
---
* What has collision: the forecourt ramp, plaza and lot, promenade, park lawns, paths and stairs, lookout, seaplane float and the water-side pavement of Wharf St are BlockAll. Their SM\_HBG\_\* meshes use complex collision as simple; SM\_HB\_IronBalustrade\_1m and SM\_FA\_DeckNosing have a simple box.  
* Water edges: hidden blockers named HB\_Walk\_Block\_\* (folder Harbour\_Waterfront/Walk\_Blockers, DL\_HB\_Waterfront) stop pawns and ignore the Camera, Visibility and Weapon channels. If you move a seawall, deck edge or balustrade, move its blocker too.  
* New ground pieces: give them collision when you place them. Much of this ground has no land mesh underneath, so the player falls through a NoCollision piece.  
* Open: the cars, hedges, benches and lamp posts without collision are still walk-through; there is no nav mesh; the Wharf St road and far pavement sit up to 16 cm above their collision; the seaplane float has no gangway.
