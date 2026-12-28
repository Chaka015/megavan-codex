---
title: "Gameplay design: Weapons, gunfire and damage (decided Nov 25)"
type: "gdd"
canon: "Canon"
summary: "All of this is Jordan's call from the Nov 25 discussion."
tags: ["design"]
fields: {"doc": "GDD", "area": "Docks vertical slice", "part_of": "[[Gameplay design]]", "order": 900, "updated": "2026-12-21"}
related: ["Gameplay design"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1poKQtM5Qkt5ZK4iVD_wVQqBM37GaspOzEFKaT_vdyYs/edit"
---
All of this is Jordan's call from the Nov 25 discussion.

* **Camera:** third-person over-the-shoulder, Mass Effect style. Not first-person, not top-down. Shots line up between camera and muzzle, with a shoulder swap and a camera that works in cover.  
* **Hitscan** guns.  
* **Noise:** gunshots alert guards, and suppressors change that. The player chooses between guns blazing and sneaky sneaky. This is the noise rule behind the quiet-versus-loud choice. Wren's rifle has a silencer (Jordan, Dec 27).  
* **Crew health:** crew are downed, not killed. A downed crew member can be revived once; downed a second time, they are dead for the rest of the mission. Nobody dies permanently. Since Nov 26 a downed character also bleeds out after 15 seconds (section 12).  
* **Suppression, version 1:** feedback only (screen effect and whiz-by audio on near-misses). No aim penalty and no pinned-in-cover meter. It can grow later. (Superseded Nov 26: being pinned down and needing a companion is now a featured mechanic, see section 11.)  
* **Single-player, no paid kits, Blueprint with one small C++ module.** The framework approach is in Megavan TDD: Gameplay Systems.  
* **Test bed:** the BP\_Dummy lock-on targets at the rail yard test area.
