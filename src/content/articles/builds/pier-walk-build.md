---
title: "Pier walk build"
type: "build"
canon: "Draft"
summary: "The grey playable walk from the Flying Otter's door to boarding Slack Tide: Wren and Lu's walk and argument, the security checkpoint, the orc on the float and the plane. In the pier level on its own layer. Version 1 plays from start to finish; version 2 is written and not yet run."
aliases: ["Pier walk", "Playable pier walk", "Grey pier walk"]
tags: ["production", "prologue", "pier", "gameplay"]
fields: {"area": "The pier, from the Flying Otter to the seaplane float", "level": "LVL_MV_Prologue_Pier", "status": "Version 1 in the level and playable, not in Diversion", "lead": "Gameplay Lead", "updated": "2026-12-24"}
related: ["Pier stalls, ramp and steps build", "Prologue story", "Pac checkpoint build", "Prologue vehicles build", "The Flying Otter build", "Conversation player build"]
source: "Thread \"Make the pier walk playable\" (Dec 23)"
---

A rough version for judging pace and layout. The beats are Jordan's (see Prologue story). The route, triggers and grey pieces are Claude's working choices, and every spoken line is an unreviewed draft shown as text.

## How it plays

1. Open `LVL_MV_Prologue_Pier`, press Play and leave the bar by the front door.
2. Walk up to Declan, Wren and Lu. After their lines, Wren and Lu set off through the market, arguing.
3. Walk with them or wander the stalls. They wait at the security gate, and reaching them starts security.
4. Follow the goblins through the scanner arch, go down the gangway, wait for the orc, and walk to the plane.

Automatic plays from the Otter's hall to boarding take about 3.5 minutes.

## What's in the level

- Everything is named `PW_*`, in the folder `PierWalk_Gameplay` and on the layer `DL_PierWalk_Gameplay`. Assets are in `/Game/Megavan/Gameplay/PierWalk/`.
- Seven mission charts run it: the walk, the wait at the gate, the checkpoint and four groups of passing remarks. Each speaking box is named after its line's voice ID.
- Grey stand-ins fill two missing routes: steps from the market up to the boardwalk, and a gangway from the deck down to the float, 3.5 m below.
- The turnstiles and one invisible wall open only during Play. Nothing of Tony's was changed.
- An invisible floor holds up `HB_Declan_Watching`, because the deck under that figure has no collision.

## Measured in version 1

| What | Result |
|---|---|
| Wren and Lu's walking speed | 171 cm/s, about 165 with corners |
| Setting off to the gate | 57 s |
| Otter's door to the gate, straight | 58 m, 17 s at Gabe's running speed |
| Frame time in Play, on Jordan's PC | about 18 ms, 21 to 23 ms at the slow end |

## Known problems

- Gabe fits through the scanner arch only along a strip about 10 cm wide.
- The draft lines are small white text over whoever is speaking.
- The layer's off switch goes back to on when the level is reopened.
- The gangway and steps are still the grey ones. The finished models are built and wait to go in: see [[Pier stalls, ramp and steps build]].

## Version 2, not run yet

Wider way through the arch, large text at the bottom of the screen, line lengths from the rough voice tracks, a route that reaches the gate about 4 s after the 48 s argument ends, a saved off switch, and boarding that waits for Wren and Lu.

## Gotchas

- The Warden car is parked at (-8880, 10640), beside Wren and Lu's route. Check it before moving their market point.
- The checkpoint's turnstiles have separate solid arms (`HB_PCK_V2_RotorS_Arms_Hero` and `HB_PCK_V2_RotorN_Arms_Hero`). Both parts must open.
- The nav mesh needed `RebuildNavigation` twice before it gave any paths.
- Every Play marks Tony's 23 charts as changed. Don't save them; reload them from disk.

Files: `/mnt/project-files/pier-walk/` (`build/` for the scripts, `build-results/` for the first run).
