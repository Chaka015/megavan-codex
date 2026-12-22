---
title: "TDD: The pipeline in one pass"
type: "tdd"
canon: "Canon"
summary: "A character starts as locked Gemini sheets (Art Bible). A bald, clean-shaven head sheet goes through Meshy, is cleaned in Blender and imported over MCP, then conformed in MetaHuman Creator by hand, given its height,..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Whole game", "part_of": "[[Technical design (TDD)]]", "order": 300, "updated": "2026-12-21"}
related: ["Technical design (TDD)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1O3lnee7PM_bGEEbpJZRB64psoq0_ldZAyd2hBJpfX0Q/edit"
---
A character starts as locked Gemini sheets (Art Bible). A bald, clean-shaven head sheet goes through Meshy, is cleaned in Blender and imported over MCP, then conformed in MetaHuman Creator by hand, given its height, rigged, texture-sourced and assembled. A walker Blueprint instance in the level receives the assembled parts, a retargeted walk and its tuned play rate. Garments are drafted as sewn patterns in Z-Weave, exported as FBX, skinned in Blender against the shared MetaHuman skeleton, imported with their baked textures, tinted in Unreal and bound to the body by leader pose. Rigid parts (boots, belts, plates, gloves) are built from scratch in Blender and skinned the same way. Textures for the environment come from Gemini, are made seamless and gain Normal and ORM maps outside Gemini, and are applied through one world-aligned master material.
