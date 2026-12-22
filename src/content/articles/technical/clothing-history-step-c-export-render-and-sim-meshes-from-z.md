---
title: "Clothing history: Step C. Export render and sim meshes from Z-Weave (render mesh PROVEN, sim mesh UNTRIED)"
type: "tdd"
canon: "Canon"
summary: "Render mesh: File > Export > FBX with smooth on, thickness on, export avatar off, accessories on, keep current UVs, split mesh off (one unified mesh). Sim mesh, needed only for Chaos Cloth: turn smoothing off in the 3D..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)]]", "order": 403, "updated": "2026-12-21"}
related: ["Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
Render mesh: File \> Export \> FBX with smooth on, thickness on, export avatar off, accessories on, keep current UVs, split mesh off (one unified mesh). Sim mesh, needed only for Chaos Cloth: turn smoothing off in the 3D view and export again with smooth off, thickness off, avatar off, the same UVs and no maps. Name them \<char\>\_\<piece\>\_render.fbx and \<char\>\_\<piece\>\_sim.fbx. The free tier allows FBX and OBJ export. Watch for the side0/side1/side2 issue from section 0: thickness on exports an outer face, a lining and a rim. The tutorial keeps all three; if Unreal shows doubled or z-fighting surfaces, revisit this.
