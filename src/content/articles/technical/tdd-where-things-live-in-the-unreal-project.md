---
title: "TDD: Where things live in the Unreal project"
type: "tdd"
canon: "Canon"
summary: "Level and sequence: /Game/Megavan/Levels/LvlMegavanTest, LSWalkTest.    Splash and thumbnail (Nov 30): the editor splash is Content/Splash/EdSplash.png (1200 x 486, the temp TERMINAL CITY landing image), set in Project..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Whole game", "part_of": "[[Technical design (TDD)]]", "order": 400, "updated": "2026-12-21"}
related: ["Technical design (TDD)"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1O3lnee7PM_bGEEbpJZRB64psoq0_ldZAyd2hBJpfX0Q/edit"
---
* Level and sequence: /Game/Megavan/Levels/Lvl\_Megavan\_Test, LS\_WalkTest.  
* Splash and thumbnail (Nov 30): the editor splash is Content/Splash/EdSplash.png (1200 x 486, the temp TERMINAL CITY landing image), set in Project Settings \> Platforms \> Windows \> Splash \> Editor Splash; MEGAVAN.png (256 x 256\) beside MEGAVAN.uproject is the Project Browser thumbnail. The Game Splash is not set, and packaged builds also need Splash in Additional Non-Asset Directories To Copy.  
* Characters: /Game/Characters/MHC\_\<Name\> (character assets), /Game/MetaHumans/MHC\_\<Name\>/BP\_MHC\_\<Name\> (assembled), /Game/Megavan/Characters/Heads/ (source head meshes), /Game/Megavan/Characters/Blueprints/ (walkers and player), /Game/Megavan/Characters/Outfits/\<Char\>/ (skinned garments and gear).  
* Animation: /Game/Megavan/Animation/MH\_\<Name\>/.  
* Materials and textures: /Game/Megavan/Materials/TestLevel/, /Game/Megavan/Textures/TestLevel/, and /Game/Megavan/Materials/ for the garment and surface masters.
