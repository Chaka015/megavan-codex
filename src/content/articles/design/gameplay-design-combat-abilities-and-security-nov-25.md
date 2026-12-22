---
title: "Gameplay design: Combat, abilities and security (Nov 25)"
type: "gdd"
canon: "Canon"
summary: "Decided with Jordan on Nov 25. Each system is built one at a time through the same stages: look at Fab options, discussion, alignment, planning, execution, review. Execution tickets are written at the planning stage...."
tags: ["design"]
fields: {"doc": "GDD", "area": "Docks vertical slice", "part_of": "[[Gameplay design]]", "order": 800, "updated": "2026-12-21"}
related: ["Gameplay design"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1poKQtM5Qkt5ZK4iVD_wVQqBM37GaspOzEFKaT_vdyYs/edit"
---
Decided with Jordan on Nov 25\. Each system is built one at a time through the same stages: look at Fab options, discussion, alignment, planning, execution, review. Execution tickets are written at the planning stage. The Trello board "Megavan: Prologue Prototype" holds one card per system, each with a checklist of those stages, and decisions are logged on the card as comments. Trello is the only tracker; a separate tracking page was tried and dropped.  
**Unique abilities (decided).**

* Lu: hacking.  
* Wren: sharpshooting.  
* Gabe: Call the Play. He tags targets and the crew fires together on his cue. It builds on the crew commands in section 5 and on Wren's Mark.

**CUT Dec 1, 2026 (Tony and Jordan): Focus Mode / Overclock is cut. R3 stays camera shoulder swap. Kept below for the record: ~~Focus Mode (decided: heavy slow-mo with a meter).~~** ~~The player enters Focus Mode, time slows to a crawl, and a reticle snaps to anything focusable (enemies, cameras, panels, lights). A ring of options for that target appears around the reticle, in the style of Mass Effect and Cyberpunk. Abilities spend a meter that recharges. A UI mockup comes first, before the build. It should use the Pac palette (signal red, sodium amber, status green) and stay legible in slow-mo. Named Overclock on Nov 26; the meter, duration and health cost are in section 12\. The command wheel is a separate, free slow-down.~~  
**Combat.** Action-based third-person combat with a cover system and a gunfire system (weapons, damage, health, downed state). Targeting uses the Universal Lock On package already in the project (/Game/UniversalLockOnPackage), which still needs wiring to the player pawn.  
**Guards.** Three tiers of behaviour:

* Idle: patrol or post.  
* Suspect: heard or glimpsed something, investigate, a suspicion meter fills.  
* Alert: weapons up, call it in, hunt.

Guards carry guns and fire when they see the player. When they lose the player they run a search around the last known position.  
**Spotlight and alarm.** A searchlight sweeps the yard. If it touches any part of the player, it locks on and follows until the player breaks the sightline, and an alarm sounds. A central security director notifies every guard of the last known position, and a ghost outline of the player stays there while the guards search. The alert decays over time, or ends early if guards see the player again. Lu can hack spotlights.  
**Build order (revised Nov 26).** Built in first versions: ability framework, player foundation, weapons and damage, cover, swap and crew commands, and health with downed and revive (cover, swap and health were pulled ahead at Jordan's direction). Every raw key was then moved to an Input Action, with the first controller schematic. The player pawn was then split into components with a crew manager (built Nov 26; Jordan's hands-on test is open). Next: ~~Overclock;~~ lock-on wiring; guard states and guard combat, with crew AI sharing that layer and pinned down following once guards can fire; guard search; security director; spotlight; ghost outline; ~~Focus ring mockup;~~ then the three crew abilities. Each system has a small version 1 bar: locked means playable, not finished.
