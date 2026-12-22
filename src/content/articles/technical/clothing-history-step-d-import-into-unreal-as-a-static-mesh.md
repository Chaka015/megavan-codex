---
title: "Clothing history: Step D. Import into Unreal as a static mesh (PROVEN)"
type: "tdd"
canon: "Canon"
summary: "Import the render FBX as a Static Mesh with Combine All, with its materials and textures. Import the sim FBX the same way without materials. Do not import as skeletal: Epic warns that skinned FBX imports cause trouble..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)]]", "order": 404, "updated": "2026-12-21"}
related: ["Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
Import the render FBX as a Static Mesh with Combine All, with its materials and textures. Import the sim FBX the same way without materials. Do not import as skeletal: Epic warns that skinned FBX imports cause trouble in the Dataflow editor. That is the likely reason our CA\_Gabe\_Shirt test, fed the skinned SKM\_Gabe\_Shirt\_d8, rendered nothing.
