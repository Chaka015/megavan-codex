---
title: "Docks last run: truck to boat"
type: "build"
canon: "Proposed"
summary: "How the last playable stretch of the docks could play, from Gabe pinned at the truck to the SEA SEC boat, and the grey test level for it. A proposal, not built in Unreal yet."
aliases: ["Boat getaway test", "The last run"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Docks, and a grey test level", "level": "LVL_MV_GB_Getaway", "status": "Written, not run in Unreal yet", "lead": "Gameplay Lead", "updated": "2026-12-24"}
related: ["The getaway", "Prologue story", "Docks stealth test build", "SEA SEC boat build"]
unreal: {"assets": ["/Game/Megavan/Greybox/Getaway"]}
gallery: [{"src": "/images/docks-last-run/plan.jpg", "caption": "Plan of the last run: the pinned moment, Wren's shot, and two ways to the boat.", "kind": "map", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/boat-getaway/last-run-plan.jpg"}]
---
The story settles three things: Gabe is pinned behind the cab, the player swaps to Wren to free him, and they run to the end of the quay with one case. Everything else here is Claude's proposal, shown to Jordan on Dec 24 and not answered yet.

## What is playable
| Part | Playable or cutscene |
|---|---|
| The headlights, the cab hit, the tyre | Cutscene. It ends with Gabe crouched behind the cab |
| Gabe pinned, Wren's shot, the run to the ladder | Playable |
| The ladder, the boat, the canal | Cutscene. The canal is quick shots only |

## How it plays
1. **Pinned.** A gunner in the headlights keeps Gabe behind the cab. Stepping out gets him hit.
2. **Wren.** She stands in empty bay 3 with a rifle. The truck hides the other soldiers from her, so the gunner is the one she can hit.
3. **Out the back.** Gabe climbs into bay 3 and the crew go down the back steps. More soldiers come through the truck gate.
4. **Two ways.** The lit quay has a spotlight on the far crane. The dark rows have two goblins. If the light holds you, both goblins come.
5. **The ladder.** Reaching it starts the boat scene.

Checkpoints: the cab, the back steps, the split. Ray runs ahead, waits at corners, and is never shot at. A quiet player gets a free first shot as Wren; a loud one faces everybody at once.

## Checked on paper
Against the docks actor list of Dec 24, in yard centimetres (along the quay, inland):

- Gabe's cover is (-4950, 8215), tight against the trailer. At (-5080, 8130) the gunner can see him, so the cutscene ends at the first spot.
- Wren at (-6190, 7850), gunner at (-2350, 8520). 39 m, clear line past the cab.
- Both ways are about 155 m from the cab: 28 seconds flat out, 45 at a jog. How long the fight takes is unknown until it is played.

## Before it goes in the real docks
- The dock edge at bay 3 (1.46 m) needs climb markup and a link so the crew can follow.
- Look at the new power cable at the far crane. It may lie across the way from the dark rows to the ladder.
- The Shot08 cutscene figures stand near (-13130, 4500 to 4800), by the dark rows. Check that they are hidden in Play.
- Nothing is decided about guards or lights west of the freight shed after the alarm.

## Files
`/mnt/project-files/boat-getaway/`: the plan, `BoatGetaway.zip` with its README, and `source/`. Our own Blueprint drives unchanged copies of Tony's guard and Ray stand-in. Nothing goes in the docks level.
