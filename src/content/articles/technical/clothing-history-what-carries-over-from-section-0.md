---
title: "Clothing history: What carries over from section 0"
type: "tdd"
canon: "Canon"
summary: "Blender stays for rigid parts (boots, belts, pouches) and for inspection renders (drender.py). Every learned rule still applies: one Unreal call at a time, bump the dN suffix, save before captures, judge only in..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)]]", "order": 408, "updated": "2026-12-21"}
related: ["Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
Blender stays for rigid parts (boots, belts, pouches) and for inspection renders (drender.py). Every learned rule still applies: one Unreal call at a time, bump the dN suffix, save before captures, judge only in Simulate, flat MI\_Cloth instances if a garment arrives with a single Default slot, clear overrideMaterials, take a menu screenshot before typing in Z-Weave, never open a second Z-Weave instance. NOSLEEVE and the Pose\_A legs rule only matter on the dress.py route. dress.py's layer tucking and cut-below-boot-rim have no documented equivalent. On the new route, drape outer garments in Z-Weave over the layers beneath them, so they sit right without tucking in code. Watch for this in the pilot.
