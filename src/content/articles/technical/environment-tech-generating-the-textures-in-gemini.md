---
title: "Environment tech: Generating the textures in Gemini"
type: "tdd"
canon: "Canon"
summary: "Prompt template: \"Generate a square image. Flat top-down photographic texture of . Straight-on orthographic view filling the entire frame edge to edge, even diffuse light, no cast shadows, no baked highlights, no..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Levels and materials", "part_of": "[[Environment tech]]", "order": 300, "updated": "2026-12-21"}
related: ["Environment tech"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1CKhwt20tsQaDL0g99PBu49N7Sho7AffYSxnxfpbo3a0/edit"
---
Prompt template: "Generate a square image. Flat top-down photographic texture of . Straight-on orthographic view filling the entire frame edge to edge, even diffuse light, no cast shadows, no baked highlights, no perspective, seamless tileable, about 2 metres across, no objects, no text, no logos." (Since Nov 17, logos are allowed in the world, so the "no logos" clause is for tiling surfaces only.)  
Lessons: say "spread evenly across the whole frame" for wear and stains, because uneven gradients and a dirty bottom edge create visible seams. Regular structure (panels, rivets, corrugation) tiles badly because Gemini adds edge features; ask for "no border, no frame edge, pattern continues past all four edges", and for panelled metal specify an exact grid ("even 4 by 4 grid of equal panels") plus "identical wear on every panel, no grime at any edge", which produced a clean tile on the third try. Gemini sometimes refuses with "I don't seem to have access to that content" (about one run in three early on; "car paint" and "sand" wording hit it); replying in the same chat with "Please generate that image now: " worked for paint but not for sand, where every wording refused on Nov 16 and the existing sand texture was accepted by Jordan ("existing sand works"), seam and all, since the beach is a minor surface. After every generation: download full size via the inline "Download full-sized image" button (clicking it through JS works; wait about 10 s for the file to land in Downloads), offset by half in both axes to check seams, check for stray text, and get a verdict. Verdicts in the run logs were self-graded, so Jordan's eyes are the real check. Wood planks run horizontal, so check plank-joint tiling in engine; blending ghosts plank joints, so use the original timber texture, not the blended one.
