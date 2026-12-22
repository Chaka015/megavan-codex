---
title: "Clothing history: Master pipeline: Z-Weave to a walking MetaHuman (read this before section 0)"
type: "tdd"
canon: "Canon"
summary: "Written Nov 18 after reading Epic's UE 5.8 docs (Cloth Asset, Outfit Asset) and the Epic community tutorial \"Custom MetaHuman Clothing: z-weave (Free Tier) to Chaos Cloth | UE 5.8\" by Nick Jushchyshyn, with its..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Clothing and gear (history)]]", "order": 400, "updated": "2026-12-21"}
related: ["Clothing and gear (history)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1v4PWyX-v4toL8D_0RFcEa7hjQMxUcTPMeiaNiZTG-V4/edit"
---
Written Nov 18 after reading Epic's UE 5.8 docs (Cloth Asset, Outfit Asset) and the Epic community tutorial "Custom MetaHuman Clothing: z-weave (Free Tier) to Chaos Cloth \| UE 5.8" by Nick Jushchyshyn, with its getting-started video. Each step is tagged. DOCUMENTED: Epic or the tutorial gives this step. PROVEN: we have done it and checked it ourselves. UNTRIED: documented, but we have not run it yet. Section 0 is our older, bottom-up route and still dresses the walkers today, except Brannock's shirt, which is on the new route since Nov 18\. This section is the target route. Pilot one garment on it before switching anything over.  
The big change: drape each garment on that character's own MetaHuman body, loaded into Z-Weave as a custom avatar, instead of Z-Weave's stock avatar. The garment then already fits that body in its rest pose, and Unreal transfers the skin weights itself. That removes most of what dress.py does today: the Pose\_A drape, arm reposing, girth scaling and the AVX/AVY avatar offset.

## Pages

- [[Clothing history: Step A. Export each character's full body from Unreal (PROVEN, Gabe)]]
- [[Clothing history: Step B. Load that body into Z-Weave as a custom avatar (PROVEN, Gabe, with two fixes)]]
- [[Clothing history: Step C. Export render and sim meshes from Z-Weave (render mesh PROVEN, sim mesh UNTRIED)]]
- [[Clothing history: Step D. Import into Unreal as a static mesh (PROVEN)]]
- [[Clothing history: Step E1. Simple route: skinned mesh, no cloth sim (PROVEN, Gabe's shirt)]]
- [[Clothing history: Step E2. Chaos Cloth route, for coats and anything that swings (DOCUMENTED, UNTRIED)]]
- [[Clothing history: Step F. Parametric route: one garment, any body (DOCUMENTED, partly tried)]]
- [[Clothing history: What carries over from section 0]]
- [[Clothing history: Pilot plan]]
