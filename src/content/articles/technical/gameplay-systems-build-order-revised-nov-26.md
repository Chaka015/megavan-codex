---
title: "Gameplay systems: Build order (revised Nov 26)"
type: "tdd"
canon: "Canon"
summary: "1. Ability framework. Built Nov 25; Jordan's review in Play is still open.   2. Player foundation: over-the-shoulder camera, movement, aim and input on the Gabe pawn. First version built Nov 26.   3. Weapons, gunfire..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Gameplay code and Blueprints", "part_of": "[[Gameplay systems]]", "order": 400, "updated": "2026-12-21"}
related: ["Gameplay systems"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1P0MS0CSFxvjVcw5yVJ_F79ME9T7jk5Gga3rTIaAZbnI/edit"
---
1. Ability framework. Built Nov 25; Jordan's review in Play is still open.  
2. Player foundation: over-the-shoulder camera, movement, aim and input on the Gabe pawn. First version built Nov 26\.  
3. Weapons, gunfire and damage. Prototype built Nov 25 to 26; the data-asset weapons are not built.  
4. Cover. First version built Nov 26, pulled ahead at Jordan's direction.  
5. Swap and crew commands. First version built Nov 26, pulled ahead at Jordan's direction, with Wren and Lu dressed.  
6. Health, downed and revive. First version built Nov 26, pulled ahead at Jordan's direction; the shared downs-or-dies path, bleed-out and revive interruption were added the same night.  
7. Input Actions for every raw key, and the first controller schematic. Done Nov 26; Jordan's hands-on pad test is open.  
8. Split the player pawn into components (cover, weapon, vitals, crew command, companion) plus a crew manager. Built Nov 26; Jordan's hands-on test is open.  
9. CUT Dec 1 (Tony and Jordan; R3 stays shoulder swap): ~~Overclock (was Focus Mode), built into the vitals component.~~  
10. Wire Universal Lock On to the player.  
11. Guard states, then guard combat. Crew AI shares this layer, and pinned down follows once guards can fire.  
12. Guard search, security director, spotlight, ghost outline.  
13. ~~Focus ring mockup, then t~~he three crew abilities.

Weapon animations (aim, fire, reload) have to be free and work on MetaHumans; sourcing them belongs to the player foundation and weapons cards.
