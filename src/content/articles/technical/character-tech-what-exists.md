---
title: "Character tech: What exists"
type: "tdd"
canon: "Canon"
summary: "Every cast member is a MetaHuman in UE 5.8 walking in /Game/Megavan/Levels/LvlMegavanTest (saved)."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Characters", "part_of": "[[Character tech]]", "order": 100, "updated": "2026-12-21"}
related: ["Character tech"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1Y2G_XS0veWzRIpWVJVfKxT64M4ND0lOTI7MedGGotAU/edit"
---
Every cast member is a MetaHuman in UE 5.8 walking in /Game/Megavan/Levels/Lvl\_Megavan\_Test (saved).

* Character assets: /Game/Characters/MHC\_Gabriel, MHC\_Wren, MHC\_Ray\_Drake, MHC\_Lu, MHC\_Brannock, MHC\_Declan.  
* Assembled (UE Optimized): /Game/MetaHumans/MHC\_\<Name\>/BP\_MHC\_\<Name\>. Declan's folder holds 38 assets, assembled at Quality Medium with the AnimBP from a joints-only rig.  
* Level characters, in /Game/Megavan/Characters/Blueprints/: BP\_Megavan\_MH\_Walker (patrol walkers, labels MH\_Walker\_\*), BP\_Megavan\_MH\_Walker\_Ray (adds tusks) and BP\_Megavan\_MH\_Player (playable Gabe, the default pawn in BP\_ThirdPersonGameMode). An invisible mannequin still moves each walker and turns it; the MetaHuman bodies animate themselves.  
* Source head meshes are in /Game/Megavan/Characters/Heads/, and the cleaned FBX files are in C:\\Users\\jorda\\OneDrive\\Desktop\\MEGAVAN.

The six walkers stand in parallel lanes at y \= \-700, all facing yaw 90 (north, away from the cars), so patrols never cross. Positions: Gabe x \= \-750, Declan x \= \-450 (z 107), Wren x \= \-150, Lu x \= 150, Ray x \= 450, Brannock x \= 750\. Ground is flat at z \= 0 and each walker keeps its z offset (the capsule settles to about z \= 92). Lanes were traced clear for 800 units ahead.
