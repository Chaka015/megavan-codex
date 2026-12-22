---
title: "Gameplay design: Technical shape"
type: "gdd"
canon: "Canon"
summary: "One player controller possesses whichever of the three pawns is chosen. The other two get a basic AI controller with follow and hold behaviors and the command set above. Gabe's playable pawn exists as..."
tags: ["design"]
fields: {"doc": "GDD", "area": "Docks vertical slice", "part_of": "[[Gameplay design]]", "order": 600, "updated": "2026-12-21"}
related: ["Gameplay design"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1poKQtM5Qkt5ZK4iVD_wVQqBM37GaspOzEFKaT_vdyYs/edit"
---
One player controller possesses whichever of the three pawns is chosen. The other two get a basic AI controller with follow and hold behaviors and the command set above. Gabe's playable pawn exists as BP\_Megavan\_Gabe\_Player\_ChildActor (a child-actor pawn pulling his look from BP\_MHC\_Gabriel). Since Nov 26 Wren and Lu are placed copies of the same pawn, told apart by a crew index and dressed from the Character Dressing Workflow. The pawn's behaviour now lives in components (cover, weapon, vitals, crew command, companion), and a crew manager handles swapping, wheel orders and the HUD; the detail is in Megavan TDD: Gameplay Systems, section 8\. Walking on the Gabe pilot has not yet been verified by hand, and the old player Blueprint and game mode default are still to be retired. The project is Blueprint with one small C++ module for the attribute sets; the framework approach for combat, abilities and security is in Megavan TDD: Gameplay Systems.
