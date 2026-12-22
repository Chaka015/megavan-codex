---
title: "Clothing history: Step A. Export each character's full body from Unreal (PROVEN, Gabe)"
type: "tdd"
canon: "Canon"
summary: "Open the MetaHuman Character asset, then Export > Geometry Export. Tick only Full Body Skeletal Mesh, change the project path away from /Game/MetaHumans, and press Export Geometry. This gives an uncut body with the..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)]]", "order": 401, "updated": "2026-12-21"}
related: ["Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
Open the MetaHuman Character asset, then Export \> Geometry Export. Tick only Full Body Skeletal Mesh, change the project path away from /Game/MetaHumans, and press Export Geometry. This gives an uncut body with the torso intact (MHC\_\<Name\>\_FullBody). The trimmed BodyMesh will not work as a weight source. Then right-click the full-body skeletal mesh \> Asset Actions \> Export to FBX, with Level of Detail, Collision and Export Morph Targets unticked (PROVEN: gabe\_fullbody.fbx, 133k verts, 1.80 m, full torso and head). Opening a MetaHuman editor raises a 10 GiB free-memory warning, so save all first.
