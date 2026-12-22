---
title: "Clothing history: Step E2. Chaos Cloth route, for coats and anything that swings (DOCUMENTED, UNTRIED)"
type: "tdd"
canon: "Canon"
summary: "Create a Cloth Asset with an empty Dataflow. Add two StaticMeshImport nodes, one for the render mesh (render on, Import Sim Mesh off) and one for the sim mesh (sim on, render off), into MergeClothCollections, then..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)]]", "order": 406, "updated": "2026-12-21"}
related: ["Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
Create a Cloth Asset with an empty Dataflow. Add two StaticMeshImport nodes, one for the render mesh (render on, Import Sim Mesh off) and one for the sim mesh (sim on, render off), into MergeClothCollections, then TransferSkinWeights (source the full-body mesh, Closest Point on Surface, inpaint weights on) into ClothAssetTerminal. Preview with the Construction viewport display set to Render. Drag the cloth asset onto Body in the character blueprint to make a ChaosClothComponent; materials carry over. Then paint MaxDistance, add capsule colliders or a physics asset, and fix the neckline (tutorial lesson 3). Candidates: Gabe's trench, Lu's coat, Wren's parka.
