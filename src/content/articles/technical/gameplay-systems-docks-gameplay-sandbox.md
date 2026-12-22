---
title: "Gameplay systems: Docks gameplay sandbox"
type: "tdd"
canon: "Canon"
summary: "Level LVLMVPrologueDocks, outliner folder Docks/TestArea, on the open south part of the rail yard slab DocksRailYardLand, centred on (72000, 37600). Built Nov 23 to 25.   The placed, auto-possessed pawn GabePlayer..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Gameplay code and Blueprints", "part_of": "[[Gameplay systems]]", "order": 1200, "updated": "2026-12-21"}
related: ["Gameplay systems"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1P0MS0CSFxvjVcw5yVJ_F79ME9T7jk5Gga3rTIaAZbnI/edit"
---
Level LVL\_MV\_Prologue\_Docks, outliner folder Docks/TestArea, on the open south part of the rail yard slab Docks\_RailYard\_Land, centred on (72000, 37600). Built Nov 23 to 25\.  
The placed, auto-possessed pawn Gabe\_Player decides where the player appears, not PlayerStart: moving PlayerStart alone changed nothing. Sandbox spawn (71200, 37600, 125), yaw 0, facing the guards. Mission start (57600, 33400, \-190), yaw 90\.  
Contents as built: TestArea\_Pad (36 x 28 m concrete, top z 20), TestArea\_StartLine and TestArea\_GuardMark in signal red, two poles with sodium amber lights, the guard stand-in NPC\_PAC\_Sec\_Guard\_01 at (72700, 37600), Lineup\_PAC\_Guard\_01 to 10 at x 73300, and three lock-on targets (TestArea\_LockOnDummy\_0 to 2, the Universal Lock On pack's BP\_Dummy, which has no health). The cover blocks, the sentry lane and TestArea\_NavBounds are in section 8\. The Universal Lock On package (/Game/UniversalLockOnPackage) is in the project and not yet wired to the player.  
Gotchas: unreal.Color's positional arguments are (B, G, R, A) in this binding, so use keywords; BP\_Dummy's pivot sits 105 cm above its feet; David\_CombinedSkelMesh in the soldier outfit pack is a bare body, not a dressed guard.

*
