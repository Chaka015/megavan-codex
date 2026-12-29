---
title: "Pier walk build"
type: "build"
canon: "Draft"
summary: "The grey playable walk from the Flying Otter's door to boarding Slack Tide: Wren and Lu's walk and argument, the security checkpoint, the orc on the float and the plane. In the pier level on its own layer. It plays from start to finish in 2 to 3 minutes."
aliases: ["Pier walk", "Playable pier walk", "Grey pier walk"]
tags: ["production", "prologue", "pier", "gameplay"]
fields: {"area": "The pier, from the Flying Otter to the seaplane float", "level": "LVL_MV_Prologue_Pier", "status": "Version 4 in the level and playable, not in Diversion", "lead": "Gameplay Lead", "updated": "2026-12-24"}
related: ["Pier stalls, ramp and steps build", "Prologue story", "Pac checkpoint build", "Prologue vehicles build", "The Flying Otter build", "Conversation player build"]
source: "Thread \"Make the pier walk playable\" (Dec 23)"
---

A rough version for judging pace and layout. The beats are Jordan's (see Prologue story). The route, triggers and grey pieces are Claude's working choices, and every spoken line is an unreviewed draft shown as text.

## Version 5, ready but not in the level
Jordan, Dec 29, after playing the linked prologue: "hwo do i get wrens scene at the start to trigger". Claude reads this as Wren and Lu's talk outside the Otter; Jordan hasn't confirmed it. The log shows the argument started by itself at the door and ran for 42 seconds while the two walked off, with Gabe never near them.

What version 5 changes (Proposed):

- Wren and Lu stand about 4.5 m in front of the pub door, facing it. Nobody sets off or argues until Gabe is within 3 m of Wren. A hint repeats until then.
- If Gabe drops 8 m behind, they stop and turn to him, and the next line waits. They go on when he is within 4.5 m. Being ahead of them doesn't stop them.
- If Gabe reaches the gate first, they still cut the argument short and run, now also if they had stopped or never set off.
- The lines and their order don't change, so the recordings still match.

It passes 15 simulated plays outside Unreal. It waits until Tony is done in the pier level. It covers point 3 of the list below for the version that is in the level today; the rest of the list is still to do.

## Out of date since Dec 24, late
Jordan moved the crew's meeting outside, as a walk and talk that Declan joins ([[The walk to the checkpoint]]). Version 4 still plays the older version. Nothing changes in the level while Tony is working on the pier. What the next version needs:

1. **Declan walks too.** He stands still today. He goes with them to the security entrance, then back to the Otter.
2. **New lines on the walk:** ten of sniping, a silence, then eight of the film. The talk is about 52 seconds, and the present market route takes about 50, so the route can stay.
3. **They wait for the player.** If Gabe drops behind, the others stop and the next line holds. Today they walk on without him. If Gabe runs ahead, security stays shut until Declan has gone.
4. **A short watched moment at the security entrance:** the driver, Declan's look, the passes and the goodbye.
5. **After that, as today:** free to explore, with the last nine lines of the film argument while they wait, the barks, and the gate talk when Gabe joins them.
6. **The figure of Declan on the Otter's deck** (`HB_Declan_Watching`) shouldn't be seen until the walking Declan is out of sight.

## How it plays

1. Open `LVL_MV_Prologue_Pier`, press Play and leave the bar by the front door.
2. Walk up to Declan, Wren and Lu. After their lines, Wren and Lu set off through the market, arguing.
3. Walk with them or wander the stalls. They wait at the security gate, and reaching them starts security.
4. Follow the goblins through the scanner arch, go down the gangway, wait for the orc, and walk to the plane.

If Gabe runs ahead to the gate, Wren and Lu cut the argument short and run after him. The closing exchange, "So what happens at the end?", plays only if he kept up with them.

Automatic plays from the Otter's hall to boarding take 2 to 3 minutes.

## What's in the level

- Everything is named `PW_*`, in the folder `PierWalk_Gameplay` and on the layer `DL_PierWalk_Gameplay`. Assets are in `/Game/Megavan/Gameplay/PierWalk/`.
- The draft lines show as large text at the bottom of the screen (`BP_PW_Subtitles`). It steps aside if the game sets its own subtitle display.
- Seven mission charts run it: the walk, the wait at the gate, the checkpoint and four groups of passing remarks. Each speaking box is named after its line's voice ID.
- The finished market steps and gangway have replaced the grey ones: see [[Pier stalls, ramp and steps build]].
- The turnstiles, the scanner arch and one invisible wall stop being solid only during Play. Two hidden posts stand in for the arch's sides, 134 cm apart since the wider arch went in on Dec 24. If the arch moves, move `PW_ArchPostW` and `PW_ArchPostE` with it. Nothing of Tony's was changed.
- Invisible blocks make the three benches by the Otter's door solid. If a bench moves, its `PW_BenchBlock_*` has to move too. When Wren and Lu hurry, they run round them by two markers each.
- "At the gate" counts only within 220 cm of their gate point. If a walk fails, they are sent again.
- An invisible floor holds up `HB_Declan_Watching`, because the deck under that figure has no collision.

## Measured in version 2

| What | Result |
|---|---|
| Wren and Lu's walking speed | 171 cm/s, about 165 with corners (from version 1) |
| Setting off to the gate | Wren 50 s, Lu 51 s |
| The film argument, at the rough voice tracks' lengths | ends at 48.6 s when Gabe walks with them, 42 s when he doesn't |
| Otter's door to the gate, straight | 58 m, 17 s at Gabe's running speed |
| Frame time added by the walk | about 0.8 ms on Jordan's PC |

## Measured in version 4

| Automatic play | Boards the plane after |
|---|---|
| Straight to the gate | 129 s (158 s in version 2) |
| Leaving them partway and running ahead | 148 s |
| Walking with them | 157 s |
| Wandering first | 167 s |

Nobody can get into the water from the walk: 21 rails, edges and benches were tried, and jumping doesn't clear the rails tried. Each Otter deck fence has a blocking part and a part with no collision, so a list of parts without collision misleads.

## Known problems

- When Gabe runs straight to the gate, Wren and Lu are already 8 m along the forecourt when they start to hurry. They turn back for about 2 seconds before running round the benches.

- Before the scanner arch was widened on Dec 24, Gabe's arm passed through one side of it when he walked through off centre. Not checked again with the wider arch.

## Gotchas

- The prologue link puts Gabe down within 3 m of where Wren and Lu stand in version 4, so a "wait until he is near" there starts at once.
- Through the link Gabe walks at 170 cm/s, the same as Wren and Lu, so a player who falls behind can't catch up unless they wait.
- The link waits for an on-screen line that starts with "(Walk with". Keep that beginning when the hint changes.

- The Warden car is parked at (-8880, 10640), beside Wren and Lu's route. Check it before moving their market point.
- The checkpoint's turnstiles have separate solid arms (`HB_PCK_V2_RotorS_Arms_Hero` and `HB_PCK_V2_RotorN_Arms_Hero`). Both parts must open.
- Remaking a chart gives its roles new IDs, so clear the volume's old cast before filling it again.
- Python must let go of saved packages before the level is reloaded, or those actors show at 0,0,0 in memory.
- The nav mesh needed `RebuildNavigation` twice before it gave any paths.
- A mission chart's Move To that fails can count as finished. Check the distance before treating it as an arrival.
- The nav mesh doesn't know about blocks added after it was built, so routes run straight into them.
- Every Play marks Tony's 23 charts as changed. Don't save them; reload them from disk. Tony fixed this on Dec 24, but it needs the MissionCharts plugin rebuilt first.

## Level review, Dec 24

The full team review of the pier, from 20 game-camera pictures in Play. Everything here is a proposal. Pictures and ranked list: Miro frame "Level review 1: the pier, Dec 24".

1. The market crowd uses the unlit `M_Crowd_Silhouette`, made for distance, and the walk passes a few metres from it.
2. The level is silent: seven sound players, no sound in any. A placeholder package is ready: see [[Pier placeholder sound build]].
3. A player who runs to security waits about 65 seconds for the turnstile, then stands inside for about 40. Version 3 shortened the first wait.
4. The seaplane neon reads ARBOUR AIR. That is the right name: see [[Arbour Air]], which Jordan picked on Dec 5. No letter is missing.
5. The float is the darkest spot on the walk, with a blank concrete wall behind the plane.
6. The security room is bare for the time spent in it.

**Approved by Jordan, Dec 24** ("Approved fixes to both"). Where each fix stands: 1 is Tony's, with the list below. 2 is approved and being saved. 3 was shortened in version 3. 4 is withdrawn. 5 and 6 are approved as drawn and being built with the rest of the close-up art pass. Six old chairs buried inside the Otter's benches are hidden and saved in the level (`ReviewFixes_pier_dec24.zip`). The small tables there still cut through the bench seats.

### Crowd figures near the walk, for Tony

All 39 are `BP_CrowdStander` with `SKM_Manny_Simple`. 20 stand within 6 m of one of the review's camera stops on the walk, and those matter most; the rest can stay as they are for now. Distances are to the nearest stop, so the path itself can pass closer.

| Where | Actors | How many | Within 6 m | Nearest | X range, Y range (cm) |
|---|---|---|---|---|---|
| Market stalls | `HB_WF_FA_Crowd_Mkt_*` | 8 | 7 | 2 m | -9890 to -9450, 10480 to 13110 |
| Coffee cart queue and tables | `HB_WF_FA_Crowd_Coffee_*` | 7 | 4 | 2 m | -7990 to -7430, 10170 to 11060 |
| Planters | `HB_WF_FA_Crowd_Bed_*` | 4 | 3 | 2 m | -8130 to -7270, 11380 to 12250 |
| Fountain | `HB_WF_FA_Crowd_Fountain_*` | 7 | 3 | 3 m | -8302 to -7611, 8978 to 9679 |
| Rail by the security gate | `HB_WF_FA_Crowd_View_*` | 3 | 3 | 5 m | -6960 to -6960, 12950 to 13500 |
| Busker's audience | `HB_WF_FA_Crowd_Busk_*` | 6 | 0 | 7 m | -10054 to -9802, 11874 to 12464 |
| Noodle cart | `HB_WF_FA_Crowd_Noodle_*` | 4 | 0 | 11 m | -8170 to -8020, 12560 to 12800 |

The busker, `HB_WF_FA_Busker`, is a plain mannequin 11 m away and has an audience, so it counts as close too. The Otter's 16 patrons are also mannequins (`HB_Otter_Patron_01` to `16`).

Measured: 17 to 20 ms a frame in the editor, graphics card 5 to 6 ms, textures 342 to 370 MB of 600. Shadow memory overflowed three times: see the lamp test below. Three benches by the Otter's door and some deck rails have no collision of their own; version 4 made the benches solid, and the rails hold.

### Leftovers, Dec 24

- **Now solid, saved in the level, not in Diversion:** the noticeboard, both gate piers, the hedge at Y 14950 and its two end piers, the lamp post `HB_WF_PG_Lamp_01` and `HB_Pac_CameraPole_1`. The automatic walk still boards the plane.
- **Lamp shadows stay on.** Nine groups of lamps were tried in Play without shadows. Taking them off the Otter's 14 window pendants saved nothing (-0.03 ms from the hall, 0.17 ms from the bar stool, middle of three readings each). The groups by the front, end wall, fountain and kiosk showed no gain either. The booth lamps leak bright spots onto the deck outside without their shadows. Shadow memory still overflows now and then by 28 to 49 pages, so some shadows can go missing.
- **Time frame rates more than once.** The first reading after Play starts can be about 3 ms too slow.
- **The park beside the market stands twice.** 97 pieces of a first draft from Dec 10 are still inside the finished park (`HB_WF_PG_*`), and 27 of them differ from it. Whether to remove them is waiting on Jordan. Until then, a change to one of these pieces has to be made to both copies.

Files for these: `/mnt/project-files/pier-leftovers/`.

Files: `/mnt/project-files/pier-walk/` (`build/` for the scripts, `build-results/` to `build-results-v4/` for the test runs).
