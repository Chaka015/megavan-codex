---
title: "Gate 1: the orcs and the container"
type: "build"
canon: "Proposed"
decisions:
  - date: 2026-12-28
    text: "The look over the yard at Gate 1 is a cutscene of about 47 seconds, with play before and after it. Block it out with stand-ins in the docks test copy only."
    quote: "Cutscene, then play (picked on a card)"
summary: "Plan for the look over the yard at Gate 1: a cutscene of about 47 seconds on the roof, with play before and after it, and four pairs of dosed orcs who never stop carrying containers. Jordan chose this version on Dec 28; the stand-in blocking for the test copy is being built."
aliases: ["Gate 1 orc scene", "The orcs and the container"]
tags: ["production", "cinematics", "storyboards", "prologue", "docks"]
fields: {"area": "Prologue: the docks", "level": "LVL_MV_GB_DocksGoals (test copy), after a yes", "status": "Approved for the test copy, Dec 28. Being built outside Unreal", "lead": "Cinematics Lead", "updated": "2026-12-28"}
related: ["The first gate", "Docks cutscene storyboards", "Docks goals test: the walk and Gate 1", "Demo plan: Docks goals (Dec 26)"]
gallery: [{"src": "/images/gate-one-orcs-scene/boards.jpg", "caption": "Nine outline boards: what is a cutscene and what is played.", "kind": "concept", "status": "Working", "date": "2026-12-28", "source": "/mnt/project-files/docks-storyboards/gate1-orcs/"}, {"src": "/images/gate-one-orcs-scene/plan.jpg", "caption": "The same scene from above: who moves where.", "kind": "map", "status": "Working", "date": "2026-12-28", "source": "/mnt/project-files/docks-storyboards/gate1-orcs/"}]
---
## Why
Jordan played the test copy on Dec 28: "we've got to plot out this whole scene these orcs moving around and more of the orcs moving around with the container", "we're lacking clarity in this moment", "part of that whole thing should have a cutscene". Jordan also climbed up as Wren, saw Gabe and Lu stay at the foot of the stairs, and asked if they should be up there too.

Today three stand-in orcs stand still there, and the crew talk about a container that isn't on screen. On Dec 28 Jordan chose "Cutscene, then play" for the test copy. The details below are Claude's. On Miro: [the boards](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694424504432) and [the plan](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694424504433).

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
| 8 | Cutscene | Gabe and Lu go down to the green light, Wren stays up. Play returns with the goal to open Gate 1. | 9 |
| 9 | Play | The orcs keep working and ignore the player. A crossing container can hide somebody who walks beside it. | |

It uses the lines of [[The first gate]] as drafted, with none added; four are reworded there for the silencer and because Wren is already on the roof. If the player is Gabe or Lu, that one stays on the roof until the player moves. It replaces boards GT1 010 to 070 on [[Docks cutscene storyboards]].

## Who moves where
Yard cm: s along the quay, d inland.

| What | Where |
|---|---|
| Lift | Beside the trailer of `Veh_Semi_03`, about (11850, 5060) |
| Carry | Along s 11850, from d 5400 to 2200, in a strip 3.5 m wide |
| Set down | Between the crane rails, d 1200 to 2200 |
| Walk back | Empty-handed along s 11300 |
| Goblins | As in the goals test: (13350, 4900) and (13600, 5150), facing the yard |
| Lu, then Gabe beside him | At the green light, about (15085, 3990) |

Four pairs, eight orcs. At 0.8 m/s loaded and 1.1 m/s empty, with 10 seconds to lift and to set down, a round takes about 90 seconds, so a container crosses about every 25. These are worked out, not measured. The set-down container has to leave, and the truck has to refill, while nobody is looking.

The reason for the traffic, agreed with the thread redrawing the truck entrance: trucks bring containers in, orcs carry them to the quay, the crane loads the ship.

## Cameras
Unreal cm in the docks, lens as full-frame mm.

| Board | Camera | Looks at | Lens |
|---|---|---|---|
| 2 | (45742, 27539, 900) | (41738, 26731, 60) | 30 |
| 3 | (44786, 27578, 690) | (41833, 28480, 120) | 115 |
| 4 | the same | (41068, 26275, 190) | 92 |
| 5 | (43385, 27388, 430) | (40557, 26070, 210) | 18.5 |
| 6 | (44786, 27578, 690) | (41226, 25985, 178) | 760 |
| 7 | (44248, 27454, 672) | (44610, 27458, 702) | 34 |
| 8 | (45133, 27520, 850) | (42744, 27531, 110) | 26 |

## For the build, after a yes
- Docks test copy only. The orcs' walk is a stand-in, kept separate so Tony can wipe it.
- Don't put the played character in the carry strip during the scene: the goals chart's Yard Zone trigger, centre (12050, 3900), is there.
- The goals chart starts the lines itself at the top of the stairs. The scene has to be started there instead, and goal 7 given when it ends.
- Gabe and Lu's walk down needs the stairs fix on [[Docks goals test: the walk and Gate 1]].
- The drawing uses the Dec 24 actor list. Check the strip for anything placed since.
- The scene has to put all three on the roof itself: Wren still waits at the foot when somebody else climbs.
- Trucks that use Gate 1 turn inland at about d 7000 in the entrance proposal, so none cross the carry strip.

## Files
`/mnt/project-files/docks-storyboards/gate1-orcs/`: both sheets, single boards, the art review and the drawing scripts.
