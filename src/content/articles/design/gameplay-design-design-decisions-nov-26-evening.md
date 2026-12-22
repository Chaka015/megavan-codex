---
title: "Gameplay design: Design decisions (Nov 26, evening)"
type: "gdd"
canon: "Canon"
summary: "Jordan's answers to the five design questions in the gameplay lead review. Numbers marked \"for now\" are starting values to tune in play. None of ~~Overclock or~~ pinned down is built yet."
tags: ["design"]
fields: {"doc": "GDD", "area": "Docks vertical slice", "part_of": "[[Gameplay design]]", "order": 1100, "updated": "2026-12-21"}
related: ["Gameplay design"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1poKQtM5Qkt5ZK4iVD_wVQqBM37GaspOzEFKaT_vdyYs/edit"
---
Jordan's answers to the five design questions in the gameplay lead review. Numbers marked "for now" are starting values to tune in play. None of ~~Overclock or~~ pinned down is built yet.

* CUT Dec 1, 2026 (Tony and Jordan): Overclock / Focus Mode is cut. R3 stays camera shoulder swap. Kept below for the record: ~~Overclock: the name for Focus Mode (Jordan's pick). Think Max Payne, GTA or RDR: a meter the player activates to move and react faster. It is short lived, the meter grows over the course of the game, and other systems will draw from it. While it is active time slows, and the player moves slightly faster than everyone else to take advantage of it. It lasts 2.5 seconds for now. On the pad it is R3, the right stick click.~~  
* ~~Overclock on an empty meter: it costs health instead. 25 health for now, and it can never take the player below 50, so it needs at least 75 health.~~  
* Command wheel: free. ~~It does not spend Overclock, because the player is at no gameplay advantage while it is open.~~ Time moves much slower in the wheel ~~than it does in Overclock~~.  
* Friendly fire: none. The crew cannot hurt each other.  
* Revive under fire: damage interrupts a revive, and a downed character bleeds out after 15 seconds.  
* After a swap: the character left behind should ultimately run their own AI. They take cover, return fire and contribute to the fight, and this will share a lot with the enemy AI system. Returning to Follow is a stopgap.  
* Crew positioning: teammate AI looks for positions that suit the role. Lu wants things he can hack that help the fight; Wren wants a good sightline to snipe.  
* Pinned down: still to be designed. For now, on-screen text says "pinned down", and leaving cover while pinned means being hit repeatedly by a volume of fire. Different enemy types pin harder and it scales, but it is always bad. At the beginning, regular enemies can pin the player and hurt them easily out of cover, which forces the swap.  
* Still open: what exactly pins a character and how it scales~~; whether Overclock's 2.5 seconds is real time or slowed time~~.
