---
title: "Prologue link: pier to boat in one Play"
type: "build"
canon: "Proposed"
summary: "Every piece of the prologue in play order, whether it plays today, what is missing at each handover, and a first rough way to join them so one Play goes from the pier to the boat."
aliases: ["Prologue chain", "One Play prologue", "Play-through test"]
tags: ["production", "gameplay", "cinematics", "prologue"]
fields: {"area": "Whole prologue, from a small start level", "level": "LVL_MV_PT_Start", "status": "First test passed, the rest is waiting to run", "lead": "Gameplay Lead", "updated": "2026-12-25"}
related: ["Prologue story", "Docks last run: truck to boat"]
unreal: {"assets": ["/Game/Megavan/Greybox/PlayThrough"]}
---
Today the pier walk, the flight, the docks and the getaway are separate levels and tests. This page lists what exists and proposes the simplest way to join them. The link is Claude's proposal; Jordan hasn't seen it play.

## The pieces, in play order
As of Dec 24, from the build pages and the Unreal reports.

| # | Piece | Level or sequence | Plays today? | Starts | Ends |
|---|---|---|---|---|---|
| 1 | Seafloor shot | none yet | No, waiting for first renders | | |
| 2 | The glow, the pitch, the booth, outside | `LS_PRO_Glow_Master`, `Pitch`, `Booth`, `Outside` in `/Game/Cinematics/Prologue`; 31, 73, 95 and 30 s | As silent films, by hand. Nothing in the game starts them | By hand | The crew leave Declan at the pub door |
| 3 | Pier walk | `LVL_MV_Prologue_Pier` | Yes, start to end, 2 to 3 minutes | Gabe comes within 3 m of the pub door | The fact `PW.Boarded`, on the plane's float. Then nothing happens |
| 4 | Takeoff | `LS_PRO_Flight_Pier`, 15 s, pier level | As a film, by hand | By hand | Plane leaves the harbour |
| 5 | Flight and landing | `LS_PRO_Flight_Docks`, 50 s, docks level | As a film, by hand. Two shots are held for talk that isn't written | By hand | The crew on the landing |
| 6 | Docks to Gate 2 | `LVL_MV_Prologue_Docks` | Yes | As soon as the level opens | Gate 2 opens when Gabe walks up to it. After that nothing leads on |
| 7 | Ray's scene and the truck | `LVL_MV_GB_Moments`, a grey test | Written, not run yet | Its own start | The fact `Story.docks_moments_done` |
| 8 | The headlights | none yet | No, storyboards only | | |
| 9 | Last run to the boat | `LVL_MV_GB_Getaway`, a grey test | Written, not run yet | Gabe behind the cab | The fact `GB.Getaway.AtLadder` |
| 10 | Getaway, end scenes and name, Declan's phone | none yet | No | | |

## What is missing at each handover
| Handover | Missing today | What the link does |
|---|---|---|
| Films to pier walk | Play starts at Gabe's seat in the bar. The walk's own opening lines are the goodbye the last film also shows | Puts Gabe by the pub door 14 s before that film ends, so the goodbye should run under it once |
| Boarding to takeoff | Nothing starts the film. Wren and Lu are walking characters here, not the playable crew | Waits for `PW.Boarded`, then plays it |
| Pier to docks | Nothing opens the docks. Facts are lost when a level closes | Opens the level behind a black screen and sends the needed facts along |
| Landing to play | The film parks the crew 100 m down while it plays | Holds the controls, checks that everybody is back, then hands over |
| Docks to Ray's scene | It is in another level | Opens the test level when Gabe reaches Gate 2, or goes on to the ladder until that test works |
| Truck to last run | The headlights scene | A card, then the last run |
| Ladder to the end | Three scenes | A card for each, saying it isn't made yet |

Also missing everywhere: objectives on screen, sound in the films, a loading picture, and saving.

**Checkpoints.** The docks have three, but they only catch a fall in the water. When all three crew are down, the whole level restarts. Jordan approved starting again at the last gate on Dec 24; that is built only in the screens test level. The link starts again on the landing, without the flight.

## The proposed link
One game mode of ours reads a list of steps: play a film, hand over control, wait for the end of a piece, open the next level. It is named in the address each time a level opens, so nothing is placed in the pier or the docks and no asset of Tony's changes. You press Play in a small start level, where keys 1 to 6 jump to a piece and Space skips a film.

There are three routes. "Docks" uses only what is saved today. "Boat" adds the last run, and "full" adds Ray's scene and the truck too, once those tests have run.

**This is only a stand-in.** Jordan asked on Dec 24 that our missions run on Tony's mission charts. So the link gets no more story steps. It is there to show whether the levels join up and how long that takes. The proposal is that one mission chart per level then takes over its list of steps, using Tony's Play Level Sequence and Open Level boxes, once Tony has said how facts should survive a level change. The whole move is on [[Moving our missions onto Tony's architecture]].

Tony has finished moving Declan's pitch, in `Levels/LVL_MV_Prologue_Pier_Content/Missions/ProloguePier`. It should replace our silent pitch film in the chain. The link still plays the silent one.

## Checked, and not checked
- The logic ran start to end on every route outside Unreal, with stand-in levels. **The link itself has not run in Unreal.**
- **Passed in Unreal, Dec 24:** Play can open the World Partition pier from another level, then the docks, without a crash. The pier took 3.2 seconds and the docks 9.7. Both had been open earlier in that session, so a first load may take longer. Gabe was in the pub, then on the landing.
- Both levels ran `BP_ThirdPersonGameMode`, which has nothing on Begin Play, so our game mode can stand in for it.
- Not confirmed: whether the last film and the start of the walk line up.

## Questions for Tony
These go out together with the ones on [[Moving our missions onto Tony's architecture]].

1. Should the finished chain be one mission chart per level, joined with your Open Level box?
2. Facts end with the level. Do you plan to carry them over, or should we keep sending them ourselves?
3. When all three are down, your crew manager restarts the level. Could it start again at a place we name, so the films don't replay?
4. What should start Declan's pitch, and which fact says it is over?

## Files
`/mnt/project-files/prologue-chain/`: `PrologueLink.zip` with its README, and `source/` with the step list, the logic and the rehearsal.
