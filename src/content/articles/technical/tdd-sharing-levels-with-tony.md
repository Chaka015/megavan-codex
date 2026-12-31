---
title: "TDD: Two people in one level"
type: "tdd"
canon: "Proposed"
summary: "How Jordan, Tony and Claude work in the same level without overwriting each other: the pier is already one file per actor, the docks are not, and what we propose to change."
aliases: ["Sublevel strategy", "Sublevels", "Sharing levels", "Level ownership"]
tags: ["technical", "unreal", "diversion"]
fields: {"doc": "TDD", "area": "Whole game", "part_of": "[[Technical design (TDD)]]", "order": 450, "updated": "2026-12-31"}
related: ["TDD: Where things live in the Unreal project", "Unreal working rules", "Backups and version control", "Docks greybox build"]
source: "Jordan asked for a strategy on Dec 31, 2026. The plan is Claude's proposal; nothing in any level has changed."
---
Jordan, Dec 31: "we really need to start breaking into using sublevels, so that Tony and I are able to both work on a level without interfering with one another. So we need a strategy for that."

**The short answer:** use sublevels in the docks, not in the pier. Unreal can't merge two versions of a level file, so what matters is that two people never change the same file.

## How the levels are set up today

Read from the Codex build pages and the Dec 28 and Dec 30 file lists, not from a fresh look in the editor.

| | Pier | Docks |
|---|---|---|
| Type | World Partition, one file per actor | An ordinary level, one file for everything in it |
| Moving one lamp changes | That lamp's own file | The whole level file, about 2,579 actors on Dec 18 |
| Two people at once | Safe, on different actors | Not safe in the main level |
| Already split out | Data layers, for showing and hiding | Sublevels: `_Gameplay`, `_Stealth`, `_Sound`, `_ShotCast` and `LVL_MV_GB_DocksMission` |

Our four pier saves of Dec 30 show it: they wrote 126 separate actor files.

## The plan

**1. Pier: no sublevels, claim an area.** Epic's World Partition page says it replaces splitting a large level into sublevels. Each person says which area they're in, and the other stays out of it. Tony has the Otter's bar now, and Jordan asked on Dec 31 that we stay out of the whole pier for the time being. If Tony later wants the Otter as a level of its own, a Level Instance is the tool for it. Not while the bar is being redone: moving actors into one can break what charts and sequences point at.

**2. Docks: turn on one file per actor.** World Settings has a switch, Use External Actors, that works without World Partition. It converts one level at a time, so the main level goes first, and each sublevel only if two people need it. The docks then work like the pier.

**3. Docks: new work goes in a sublevel for its job.** One person has a sublevel at a time. The ones we have stay as they are. Add one only when there is work for it:

| Sublevel | For |
|---|---|
| `LVL_MV_Prologue_Docks` | Ground, buildings, containers, cranes |
| `_Gameplay`, `_Stealth`, `LVL_MV_GB_DocksMission` | Gates, guards, cameras, mission charts |
| `_Sound` | Sound |
| `_ShotCast` | Cutscene doubles. Play doesn't load it |
| `_Lighting` (new) | Lights added from now on |
| `_Characters` (new) | Tony's placed people |

Don't move working actors between levels just to tidy up. A move can break anything that points at the actor.

**4. New levels** start as World Partition if they are big, and as an ordinary level with one file per actor if they are small.

## What still collides

One file per actor doesn't protect these. One person at a time, agreed first:

- The same actor.
- Blueprints, mission charts, sequences, materials and data layer assets. Diversion shows how to merge a Blueprint by hand; don't count on it for the rest.
- Settings of the level itself, and navigation. Rebuild navigation only when nobody else is in the level.

## Every time

1. Update from Diversion with Unreal closed. Diversion can update a workspace by itself when someone commits.
2. Say the level and the area: "Pier, the bar".
3. Heed Diversion's warning that someone else is changing a file. On our plan (Indie, says the onboarding page) it only warns. Hard locks need the Studio or Enterprise plan.
4. Claude checks for those warnings (`dv soft-locks`) before it saves in a shared level, and stops if Tony has the file.
5. Commit small and often. A long wait between commits is when both sides drift apart. Claude's commits still need Jordan's yes each time.

## Trying it on the docks

1. Copy the docks level and convert the copy.
2. Run the docks tests on it, and compare load time and frame rate.
3. Check that a script's change to one actor survives a reload. In such a level it has to save that actor's own file: see [[Unreal working rules]].
4. Show Jordan. The real docks are converted only on Jordan's yes, with a backup, on a day Tony has nothing uncommitted there.

## Sources

- [One File Per Actor](https://dev.epicgames.com/documentation/en-us/unreal-engine/one-file-per-actor-in-unreal-engine), [World Partition](https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition-in-unreal-engine), [Level Instancing](https://dev.epicgames.com/documentation/en-us/unreal-engine/level-instancing-in-unreal-engine) and [Managing Multiple Levels](https://dev.epicgames.com/documentation/en-us/unreal-engine/managing-multiple-levels-in-unreal-engine) (Epic)
- [Soft locks](https://docs.diversion.dev/soft-locks), [hard locks](https://docs.diversion.dev/hard-locks) and [working in parallel](https://docs.diversion.dev/basic/working-in-parallel) (Diversion)
