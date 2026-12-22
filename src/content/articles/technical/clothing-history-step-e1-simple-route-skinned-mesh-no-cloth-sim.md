---
title: "Clothing history: Step E1. Simple route: skinned mesh, no cloth sim (PROVEN, Gabe's shirt)"
type: "tdd"
canon: "Canon"
summary: "Right-click the static mesh > Convert to Skeletal Mesh, use the existing skeletal mesh (the full-body export), binding bone none. Enable the Skeletal Mesh Editing Tools plugin, open the new mesh, Edit Skin Weights >..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)]]", "order": 405, "updated": "2026-12-21"}
related: ["Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
Right-click the static mesh \> Convert to Skeletal Mesh, use the existing skeletal mesh (the full-body export), binding bone none. Enable the Skeletal Mesh Editing Tools plugin, open the new mesh, Edit Skin Weights \> Weight Transfer with the full-body mesh as source at LOD0 and source preview offset 0, then Apply to Asset. Wire it to the walker as in section 0, step 4\. This is the closest swap for what we run now, and it is what shirts and trousers should use.
