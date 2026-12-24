---
title: "Pier walk build"
type: "build"
canon: "Draft"
summary: "The grey playable walk from the Flying Otter's door to boarding Slack Tide: Wren and Lu's walk and argument, the security checkpoint, the orc on the float and the plane. In the pier level on its own layer. It plays from start to finish in about 3 minutes."
aliases: ["Pier walk", "Playable pier walk", "Grey pier walk"]
tags: ["production", "prologue", "pier", "gameplay"]
fields: {"area": "The pier, from the Flying Otter to the seaplane float", "level": "LVL_MV_Prologue_Pier", "status": "Version 2 in the level and playable, not in Diversion", "lead": "Gameplay Lead", "updated": "2026-12-24"}
related: ["Pier stalls, ramp and steps build", "Prologue story", "Pac checkpoint build", "Prologue vehicles build", "The Flying Otter build", "Conversation player build"]
source: "Thread \"Make the pier walk playable\" (Dec 23)"
---

A rough version for judging pace and layout. The beats are Jordan's (see Prologue story). The route, triggers and grey pieces are Claude's working choices, and every spoken line is an unreviewed draft shown as text.

## How it plays

1. Open `LVL_MV_Prologue_Pier`, press Play and leave the bar by the front door.
2. Walk up to Declan, Wren and Lu. After their lines, Wren and Lu set off through the market, arguing.
3. Walk with them or wander the stalls. They wait at the security gate, and reaching them starts security.
4. Follow the goblins through the scanner arch, go down the gangway, wait for the orc, and walk to the plane.

Automatic plays from the Otter's hall to boarding take about 3 minutes.

## What's in the level

- Everything is named `PW_*`, in the folder `PierWalk_Gameplay` and on the layer `DL_PierWalk_Gameplay`. Assets are in `/Game/Megavan/Gameplay/PierWalk/`.
- The draft lines show as large text at the bottom of the screen (`BP_PW_Subtitles`). It steps aside if the game sets its own subtitle display.
- Seven mission charts run it: the walk, the wait at the gate, the checkpoint and four groups of passing remarks. Each speaking box is named after its line's voice ID.
- Grey stand-ins fill two missing routes: steps from the market up to the boardwalk, and a gangway from the deck down to the float, 3.5 m below.
- The turnstiles, the scanner arch and one invisible wall stop being solid only during Play. Two hidden posts stand in for the arch's sides, 114 cm apart. Nothing of Tony's was changed.
- An invisible floor holds up `HB_Declan_Watching`, because the deck under that figure has no collision.

## Measured in version 2

| What | Result |
|---|---|
| Wren and Lu's walking speed | 171 cm/s, about 165 with corners (from version 1) |
| Setting off to the gate | Wren 50 s, Lu 51 s |
| The film argument, at the rough voice tracks' lengths | ends at 48.6 s when Gabe walks with them, 42 s when he doesn't |
| Otter's door to the gate, straight | 58 m, 17 s at Gabe's running speed |
| Frame time added by the walk | about 0.8 ms on Jordan's PC |

## Known problems

- Gabe's arm passes through one side of the scanner arch when he walks through off centre. A finished arch should be wider.
- The gangway and the market steps are grey stand-ins until the finished ones go in: see [[Pier stalls, ramp and steps build]].

## Gotchas

- The Warden car is parked at (-8880, 10640), beside Wren and Lu's route. Check it before moving their market point.
- The checkpoint's turnstiles have separate solid arms (`HB_PCK_V2_RotorS_Arms_Hero` and `HB_PCK_V2_RotorN_Arms_Hero`). Both parts must open.
- Remaking a chart gives its roles new IDs, so clear the volume's old cast before filling it again.
- Python must let go of saved packages before the level is reloaded, or those actors show at 0,0,0 in memory.
- The nav mesh needed `RebuildNavigation` twice before it gave any paths.
- Every Play marks Tony's 23 charts as changed. Don't save them; reload them from disk.

## Level review, Dec 24

The full team review of the pier, from 20 game-camera pictures in Play. Everything here is a proposal. Pictures and ranked list: Miro frame "Level review 1: the pier, Dec 24".

1. The market crowd uses the unlit `M_Crowd_Silhouette`, made for distance, and the walk passes a few metres from it.
2. The level is silent: seven sound players, no sound in any.
3. A player who runs to security waits about 65 seconds for the turnstile, then stands inside for about 40.
4. The seaplane neon reads ARBOUR AIR (the H is missing), and Harbour Air is a real seaplane company.
5. The float is the darkest spot on the walk, with a blank concrete wall behind the plane.
6. The security room is bare for the time spent in it.

Measured: 17 to 20 ms a frame in the editor, graphics card 5 to 6 ms, textures 342 to 370 MB of 600. Shadow memory overflowed three times. Three benches by the Otter's door and some deck rails have no collision of their own.

Files: `/mnt/project-files/pier-walk/` (`build/` for the scripts, `build-results/` and `build-results-v2/` for the test runs).
