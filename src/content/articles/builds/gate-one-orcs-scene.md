---
title: "Gate 1: the orcs and the container"
type: "build"
canon: "Proposed"
decisions:
  - date: 2026-12-28
    text: "The look over the yard at Gate 1 is a cutscene of about 47 seconds, with play before and after it. Block it out with stand-ins in the docks test copy only."
    quote: "Cutscene, then play (picked on a card)"
  - date: 2027-01-01
    text: "The crew no longer runs right past the orcs: their truck moves between them and the crew's way, and the orcs work on its water side, in the real docks."
    quote: "Build all of it (picked on a card about a clearer route through the docks)"
summary: "The look over the yard at Gate 1: a cutscene of 50 seconds on the roof, with play before and after it, and dosed orcs who never stop carrying containers. Jordan chose this version on Dec 28. It is in the real docks with stand-ins, and since Jan 1 the orcs work on the far side of their truck."
aliases: ["Gate 1 orc scene", "The orcs and the container"]
tags: ["production", "cinematics", "storyboards", "prologue", "docks"]
fields: {"area": "Prologue: the docks", "level": "LVL_MV_GB_DocksGoals_Orcs, part of the real docks since Dec 31 and of the old test copy", "status": "Saved in the real docks with the orcs on the water side of their truck (Jan 1). Waiting for Jordan to play it. Not in Diversion", "lead": "Cinematics Lead", "updated": "2027-01-01"}
related: ["The first gate", "Docks cutscene storyboards", "Docks goals test: the walk and Gate 1", "Demo plan: Docks goals (Dec 26)"]
gallery: [{"src": "/images/gate-one-orcs-scene/boards-jan1.jpg", "caption": "The scene in the real docks, with the orcs on the far side of their truck.", "kind": "capture", "status": "Working", "date": "2027-01-01", "source": "/mnt/project-files/docks-storyboards/gate1-orcs/"}, {"src": "/images/gate-one-orcs-scene/plan-jan1.jpg", "caption": "From above: who moves where since Jan 1.", "kind": "map", "status": "Working", "date": "2027-01-01", "source": "/mnt/project-files/docks-storyboards/gate1-orcs/"}, {"src": "/images/gate-one-orcs-scene/boards.jpg", "caption": "Nine outline boards: what is a cutscene and what is played.", "kind": "concept", "status": "Superseded", "date": "2026-12-28", "source": "/mnt/project-files/docks-storyboards/gate1-orcs/"}, {"src": "/images/gate-one-orcs-scene/plan.jpg", "caption": "The same scene from above: who moves where.", "kind": "map", "status": "Superseded", "date": "2026-12-28", "source": "/mnt/project-files/docks-storyboards/gate1-orcs/"}]
---
## Why
Jordan played the test copy on Dec 28: "we've got to plot out this whole scene these orcs moving around and more of the orcs moving around with the container", "we're lacking clarity in this moment", "part of that whole thing should have a cutscene". Jordan also climbed up as Wren, saw Gabe and Lu stay at the foot of the stairs, and asked if they should be up there too.

Back then three stand-in orcs stood still there, and the crew talked about a container that wasn't on screen. On Dec 28 Jordan chose "Cutscene, then play" for the test copy. The details below are Claude's. On Miro: [the boards](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694424504432) and [the plan](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694424504433).

## The move to the water side (Jan 1)
Jordan played the real docks on Jan 1 and felt the crew shouldn't run right by all the orcs. On a card Jordan chose "Build all of it": the truck `Veh_Semi_03` now stands between the two, and the crew walks behind it. The goals thread's package moved the truck, and `gate1-orcs/unreal/Gate1Orcs_3.zip` moved the orcs. Both are saved in the real docks. The cutscene stays 50.0 s, and every shot and line keeps its time.

## Beats
| # | | What happens | Seconds |
|---|---|---|---|
| 1 | Play | The player climbs the yellow stairs. | |
| 2 | Cutscene | Reaching the top starts it and puts all three on the roof. Containers already move below. | 5 |
| 3 | Cutscene | Wren's scope finds two goblins, backs turned, watching the orcs. | 6 |
| 4 | Cutscene | The scope drifts to a full container carried by two orcs. | 9 |
| 5 | Cutscene | Wide: more of them, truck to crane. | 5 |
| 6 | Cutscene | Lu's turn on the scope: the yellow eyes. | 9 |
| 7 | Cutscene | "Oh, shit. We have to deal with that too." | 4 |
| 8 | Cutscene | Gabe and Lu go down to the green light, Wren stays up. Play returns with the goal to open Gate 1. | 12 |
| 9 | Play | The orcs keep working and ignore the player. A crossing container can hide somebody who walks beside it. | |

It uses the lines of [[The first gate]] as drafted, with none added; four are reworded there for the silencer and because Wren is already on the roof. If the player is Gabe or Lu, that one stays on the roof until the player moves. It replaces boards GT1 010 to 070 on [[Docks cutscene storyboards]].

## Who moves where
Yard cm: s along the quay, d inland.

| What | Where |
|---|---|
| Truck `Veh_Semi_03` | s 11180 to 13080, d 3620 to 3980, nose to Gate 1. The crew walks behind it at d 4150 |
| Lift | Beside the trailer on the water side, centred on (11510, 3440) |
| Carry | Along s 11850, from d 2900 to 1680, in a strip 3.5 m wide |
| Set down | Between the crane rails, centred on d 1680. A hook takes it up |
| Walk back | Empty-handed along s 11300, then a wait at about (11300, 2700) until the next pair has swung its container clear |
| Goblins | As in the goals test: (13350, 4900) and (13600, 5150), facing the yard |
| Lu, then Gabe beside him | At the green light, about (15085, 3990) |

Three pairs, six orcs. A round takes 84 seconds and a container crosses every 28. In the offline check no orc comes closer than 3.7 m to an orc of another pair, or 2.6 m to another pair's container. The hook rises into the dark above the set-down spot, but no crane stands there: the nearest is crane A, about 64 m along the same rails.

The reason for the traffic, agreed with the thread redrawing the truck entrance: trucks bring containers in, orcs carry them to the quay, the crane loads the ship.

## Cameras
Unreal cm in the docks, lens as full-frame mm.

| Board | Camera | Looks at | Lens |
|---|---|---|---|
| 2 | (45742, 27539, 900) | (41738, 26731, 60) | 30 |
| 3 | (44786, 27578, 690) | (41833, 28480, 120) | 115 |
| 4 | the same | follows the container | 80 |
| 5 | (43122, 26604, 290) | (41125, 25562, 215) | 24 |
| 6 | (44786, 27578, 690) | (41446, 25526, 178) | 760 |
| 7 | (44248, 27454, 672) | (44610, 27458, 702) | 34 |
| 8 | (45133, 27520, 850) | (42795, 27422, 110) | 26 |

## In Unreal (test copy Dec 28, real docks Dec 31)
Built by `gate1-orcs/unreal/Gate1Orcs.zip`. The mission chart in `docks-goals/DocksGateScene.zip` plays the cutscene. On Dec 31 both joined the real docks (`docks-goals/front/DocksFront.zip`), which share this sublevel with the test copy.

| Piece | What it is |
|---|---|
| `LVL_MV_GB_DocksGoals_Orcs` | Our own sublevel: six orcs, their containers, the hook, three lamps, the loop's player |
| `LS_GB_Gate1_OrcLoop` | The round, 84 s, on repeat from the level's start. Hides the three old cylinders `GB_OrcWorker_1` to `3` |
| `LS_GB_Gate1_Look` | The cutscene, exactly 50.0 s at 30 fps. It has its own orcs and hides the loop's while it runs |
| `Blockout/` | One folder under `PrologueDocks/Sequences/GT1/` with all of it: clips, posed crew, colours |

- **The orcs** are the three finished dock workers. Their movement is made by a script: feet stay planted, hands reach for the container. It is temporary and Tony's to replace. Each clip is one whole round that matches the path in the sequence, so the two change together.
- **To wipe it:** delete the `Blockout` folder and the sublevel.
- **The chart** says the lines, hides the real crew, and at 38 s puts Wren on the roof and Gabe and Lu at the green light. The sequence has no subtitles, sounds or links to the crew.
- **Nothing here is solid.** The orcs don't stop for the player, who can walk through them.
- **The played character** must not stand in the carry strip during the scene.

### First film (Dec 28, the old layout with four pairs)
All eight orcs walk, the cutscene hides the loop's orcs and brings them back, no guard reacted, and the orcs cost no measurable frame time. Hands were within 13 cm of the container in 126 readings with the yard in view.

The second pass, `Gate1Orcs_2.zip`, is saved in the test copy too (Dec 28). It refilled the same sequence, still 50.0 s, and all its checks passed:

| Fault in the first film | Fix |
|---|---|
| The orc's eyes are plain white | Glow 4.0 down to 0.4, a deeper yellow |
| The crew's faces are black in board 7 | Their lamp reached 420 cm and they stand 338 to 410 cm away, so it had faded out. Now 1000 cm |
| A searchlight washes out boards 2 and 8 | The two sweeping lights are hidden while the cutscene plays |
| An orc crosses close behind the face in board 6 | The first pair waits out of sight for that shot |
| One orc of the pair is cut off in board 4 | Lens 92 to 80 |

### After the move (Jan 1)
All checks passed, also after a reload. In one short Play the cutscene ran through, hid the loop's orcs and the searchlights, and brought them back. Reviewed from the film's frames: every shot holds what it should, and the truck hides the orcs from the crew's way. Still rough: the crew's faces in board 7 are dark, and the carried container picks up a blue side in board 5. Jordan hasn't played it yet.

Things to know when working on it:
- Start from the `gate1_orcs.py` in `source/motion-3/`, the version that ran. Refilling the cutscene drops the keys on lens, focus, aperture and lamp strength; its `read_keys()` and `put_keys()` carry them over.
- A rendered film still shows the searchlight beam at the start of boards 2 and 8, because the hiding comes late in Movie Render Queue. It isn't there in Play. Cut those moments out of any film.
- `EditorAssetLibrary.load_asset` loads nothing during Play. Use `unreal.load_asset`.
- Moving a sequence's time and reading bones in the same tick gives the old pose for a body that is off screen. Wait a few ticks with it in view.
- A lamp's light fades to nothing at its reach, so set the reach well past the face it lights.

## Files
`/mnt/project-files/docks-storyboards/gate1-orcs/`: both sheets, the film (`gate1-cutscene.mp4`, silent, searchlight moments cut out), the art reviews, the drawing scripts, and in `source/motion/` the scripts that make the orcs move (`move.py` is the path and timing, `bake.py` makes the clips). The newest versions, for the water side and now in Unreal, are in `source/motion-3/`; `shotview.py` there previews every shot and the crew's walk in the docks model.
