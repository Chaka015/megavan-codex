---
title: "Prologue link: pier to boat in one Play"
type: "build"
canon: "Proposed"
summary: "Every piece of the prologue in play order, whether it plays today, what is missing at each handover, and a first rough way to join them so one Play goes from the pier to the boat."
aliases: ["Prologue chain", "One Play prologue", "Play-through test"]
tags: ["production", "gameplay", "cinematics", "prologue"]
fields: {"area": "Whole prologue, from a small start level", "level": "LVL_MV_PT_Start", "status": "Plays start to end in Unreal, rough, with Tony's pitch and Ray's scene in it", "lead": "Gameplay Lead", "updated": "2027-01-02"}
related: ["Prologue story", "Docks last run: truck to boat"]
unreal: {"assets": ["/Game/Megavan/Greybox/PlayThrough"]}
---
> [!note] **Version 11 is saved in Unreal (Jan 2) and in Diversion as commit 134,** together with the docks. Since Tony's commit 133 you can also just play the pier itself: boarding flies on into the docks. This link has been in Unreal since Dec 25. It follows Jordan's Dec 24 change: no booth, and the crew meets outside ([[Outside the Otter]]). Every scene now has at least a rough film, apart from the seafloor shot. The pier walk has the current talk since Dec 29 ([[Pier walk build]]). 
>
> **Voices since Dec 28.** The link now opens our copy of Tony's scene with the recorded voices, `/Game/Megavan/Audio/PitchVoices/Scene/LVL_DeclanPitch_Voices`, and makes the voices actor in levels that have none. 63 of 63 pass. What you hear where: [[Demo voices build]].

> **One docks level since the night of Dec 31.** From the landing to the boat you stay in the real docks. Ray's scene, the truck, the headlights and the last run no longer open levels of their own.

Before the link, the pier walk, the flight, the docks and the getaway were separate levels and tests. This page lists what exists and proposes the simplest way to join them. The link is Claude's proposal; Jordan hasn't seen it play.

## The pieces, in play order
As of Dec 24, before the docks became one level, from the build pages and the Unreal reports. "Plays today" means without the link. Since Dec 31 pieces 6 to 9 are one piece in `LVL_MV_Prologue_Docks`, on one mission chart.

| # | Piece | Level or sequence | Plays today? | Starts | Ends |
|---|---|---|---|---|---|
| 1 | Seafloor shot | none yet | No, waiting for first renders | | |
| 2 | The glow, Declan's pitch, the meeting outside | `LS_PRO_Glow_Master` (31 s), Tony's test map, `LS_PRO_Meeting_Master` (30 s) | The two films by hand, Tony's scene by itself | By hand | Gabe at the pub door with the crew |
| 3 | Pier walk | `LVL_MV_Prologue_Pier` | Yes, start to end, 2 to 3 minutes | Gabe comes within 3 m of the pub door | The fact `PW.Boarded`, on the plane's float. Then nothing happens |
| 4 | Takeoff | `LS_PRO_Flight_Pier`, 15 s, pier level | As a film, by hand | By hand | Plane leaves the harbour |
| 5 | Flight and landing | `LS_PRO_Flight_Docks`, 50 s, docks level | As a film, by hand. Wren and Lu's two lines come on the second cabin shot with version 9 | By hand | The crew on the landing |
| 6 | Docks to Gate 2 | `LVL_MV_Prologue_Docks` | Yes | As soon as the level opens | Gate 2 opens when Gabe walks up to it. After that nothing leads on |
| 7 | Ray's scene and the truck | `LVL_MV_GB_RayScene`, a grey test on Tony's mission charts  | Yes, in its test level | Its own start | The fact `Story.docks_moments_done` |
| 8 | The headlights | `LS_DF_HDL`, a rough film, 55 s: [[Docks rough films]] | As a film, in its test level | | |
| 9 | Last run to the boat | `LVL_MV_GB_LastRun`, a grey test on Tony's mission charts | Yes, in its test level | Gabe behind the cab | The fact `GB.Getaway.AtLadder` |
| 10 | Getaway, end scenes and name, Declan's phone | `LS_DF_GET`, `LS_DF_TRL` and `LS_DF_PHN`, rough films, 86, 25 and 21 s: [[Docks rough films]] | As films, in their test level | | |

## What is missing at each handover
| Handover | Missing today | What the link does |
|---|---|---|
| Films to pier walk | Play starts at Gabe's seat in the bar. The walk waits for him outside | Puts Gabe by the pub door. Play starts when he walks over to Declan, Wren and Lu |
| Boarding to takeoff | Nothing starts the film. Wren and Lu are walking characters here, not the playable crew | Waits for `PW.Boarded`, then plays it |
| Pier to docks | Nothing opens the docks. Facts are lost when a level closes | Opens the level behind a black screen and sends the needed facts along |
| Landing to play | The film parks the crew 100 m down while it plays | Holds the controls, checks that everybody is back, then hands over |
| Docks to Ray's scene | It is in another level | Opens the test level when Gabe reaches Gate 2 |
| Truck to last run | The headlights scene | The rough film, then the last run |
| Ladder to the end | Three scenes | The three rough films |

Also missing everywhere: objectives on screen, sound in the films, a loading picture, and saving.

**Checkpoints.** The docks have three, but they only catch a fall in the water. When all three crew are down, the whole level restarts. Jordan approved starting again at the last gate on Dec 24; that is built only in the screens test level. The link starts again on the landing, without the flight.

## The proposed link
One game mode of ours reads a list of steps: play a film, hand over control, wait for the end of a piece, open the next level. It is named in the address each time a level opens, so nothing is placed in the pier or the docks and no asset of Tony's changes. You press Play in a small start level, where keys 1 to 6 jump to a piece and Space skips a film.

It is saved on the "full" route, which plays every piece there is. Two shorter routes leave out Ray's scene, or that and the last run.

**This is only a stand-in.** Jordan asked on Dec 24 that our missions run on Tony's mission charts. So the link gets no more story steps. It is there to show whether the levels join up and how long that takes. The proposal is that one mission chart per level then takes over its list of steps, using Tony's Play Level Sequence and Open Level boxes, once Tony has said how facts should survive a level change. The whole move is on [[Moving our missions onto Tony's architecture]].

**Tony's pitch.** Tony's staged version, with all 35 lines on the charts, plays where our silent pitch film was. The link opened Tony's test map, `/Game/Developers/tdw12/Megavan_DeclanPitch_Test`, as it is, until Dec 28; now it opens our copy with the recorded voices. It leaves the scene's camera and controls alone. It goes on to the pier when `Conversation.Active` is false again and `Story.took_declans_job` is true. Until the scene moves into the pier, the player goes from Tony's grey bar to our finished one.

**Tony's commit 131 is on Jordan's PC (Jan 1).** It puts a redone pitch, the walk out and a blocked-out meeting into the pier itself, and that scene starts by itself whenever the pier opens. The link has been built for it since version 9, saved the same night, so all six keys work.

Version 7 of the link was built for it and played in Unreal on January 1. Starting at the pub door or the takeoff worked, and so did skipping his opening film. Skipping in the middle of his meeting didn't: the screen stayed black for about 14 seconds and the walk never began, so version 7 was taken out again. Two causes:

- A second, hidden Declan (`HB_Declan_Watching`) has the same class as `PW_Declan`, and the link moved that one.
- `PW_Door`, the point our walk waits for, was 50 m under the pier. Two of Tony's films bind it and keep its state: `LS_PRO_OTR090_Exit` and `LS_PRO_OUT030_Exit`. Most likely the first takes it down so the walk can't start early, and the second brings it back. A skip between them leaves it down.

**Version 9 puts both right and is saved (Jan 1).** In Unreal, X in the meeting, X while Declan walks ahead, X after 20 seconds and key 2 each put Gabe and the crew at the pub door in about 2 seconds, and the walk starts. Key 3 runs both flight films and reaches the docks.

**Tony's commit 133 (Jan 2)** carries the pier on into the docks without our start map. Two new pieces, `MC_PW_ToDocks` and `BP_PW_ToDocks`, play our takeoff film and then open the docks with our game mode at step 18, the landing film. They do nothing in the linked prologue. Step 18 is right for the older, longer list; since version 9 the landing film is step 12, and with a step that isn't in the list the docks would most likely stay black. Version 11 takes any such number in the docks as the landing film, so Tony's piece can stay as it is. Our own list must not grow past 18 steps (16 now), or 18 becomes another step; the build script stops if it does.

**Played in Unreal on Jan 2, from the pier through boarding:** the takeoff once, the landing film once, control back on the float, and the docks' talk about a second after the landing. Not tried yet with commit 133: the start map with key 2, and skipping the new goodbye film with X. On Tony's route the pilot's line in the takeoff is heard but not shown, because the link shows the words.

Version 11 also takes care of two leftovers of version 9. The first hasn't been looked at in Unreal yet; the second works:

- After a skip, the film figures of Declan, Wren and Lu stayed at the meeting spot. They are actors in the pier, parked under the bar, and a film that is cut short doesn't put them back. The link now does. The pub's street door can stay open after such a skip; that is left alone.
- The docks' own talk began while the flight film was still running, over Wren's and Lu's lines. Now the link sets the fact `Prologue.InFlight` when the docks open on the flight, and clears it when the film is over or skipped. The docks' chart waits for that (`DocksFlight.zip`, saved with version 11). Opened any other way, the docks start talking at once.

How the link treats Tony's scene:

- Key 1: the pier opens once and Tony's scene runs to its end, then the pier walk. Our copy of the pitch and our meeting film come out. Our glow film is out too, because Tony's opening seems to tell the same moment; it is one switch to put back, and Jordan's call.
- Keys 2 and 3, and X during Tony's scene: our game mode ends the scene on black, in Play only. Tony's actor isn't edited.
- The scene has no fact of its own for its end, and its chart never finishes. The link waits for `PW.Started`, which the pier walk sets when the crew sets off, right after the meeting's last film.
- Ending the scene early was tried in Unreal: camera and Gabe come back at once, controls within two seconds. `Conversation.Active` stays on and people stay where the scene had put them, so the link clears the fact and puts Declan, Lu and Wren back by the pub door. 
- Still open: whether the recorded voices are heard in Tony's version.

**The flight's talk** is in version 9. The pilot's first line, Wren's and Lu's show as words over the flight films at 0.3 s of the takeoff, and 20.0 s and 22.6 s of the flight. The voice tool starts the recordings at the same times (`flight_cues.json`). "I don't do pickups" is said at the landing by the docks' own chart. Changed a line or its recording? Run `captions.py` in `source-pier/link/`.

Plan and findings: `/mnt/project-files/prologue-chain/tony-131-plan.md`.

## How to play it
Open `/Game/Megavan/Greybox/PlayThrough/LVL_MV_PT_Start`, press Play and click into the picture. It starts by itself after 12 seconds. Allow about 25 minutes; the docks are the guess in that. Use the keyboard and mouse: our own spots in the docks don't listen to a controller yet.

**On the start card and in films**

| | Keyboard | Controller |
|---|---|---|
| Start, or skip a card or film | Space | Cross (A) |
| Pick a piece | 1 to 6, or left and right arrows | D-pad left and right, then Cross |

1 opening, 2 pier walk, 3 flight, 4 docks, 5 just before Gate 2, 6 last run. Tap the key. Until Jan 1 a 6 that was still held when the docks opened could send you to the landing; the fix is saved.

**What happens, and what you do**

| Piece | About | You |
|---|---|---|
| The glow and the late news | 35 s | Watch |
| Declan's pitch, Tony's scene | 2 to 3 min | Hold E, point with the mouse and let go to pick a question. "Take the job" comes up after a few. Space skips a line |
| The crew meets outside | 30 s | Watch |
| Pier walk to the plane | 2 to 3 min | Walk with Wren and Lu to security, go through the arch, down to the plane |
| Takeoff and flight | 65 s | Watch |
| Docks to Gate 2 | not timed | Follow the goals on screen and hide from guards, cameras and lights. Tab changes who you play. Lu opens his gate at the blue box: hold L |
| Ray and the truck | 5 to 6 min | Hold E at the tape and at the cases, then pick one answer the same way |
| The headlights | 55 s | Watch |
| The last run | 1 to 2 min | Stay behind the cab, Tab to Wren, shoot the gunner, then run to the green light |
| The getaway, the name, Declan's phone | 2 min 10 s | Watch |

**To get through faster:** X, or Options on the controller, skips to the next part anywhere in the prologue. In play, 4 makes the crew safe and 5 makes them fast. See [[Docks test keys: skip, safe, fast and warp]].

**Docks keys:** C crouch or cover, F tap behind a guard to knock him out (keep holding to kill), hold H as Lu to zap a camera, right mouse aim, left mouse fire, Shift sprint, Left Alt walk or jog (W alone walks, except in the last run).

**Two traps in the last run:** Left Ctrl rolls Gabe out from behind the cab, and O starts it again as the loud version.

If all three go down, the docks start again on the landing. In the last run you start again there.

**What is temporary**
- The films: held poses. The pier films are silent; the docks films have placeholder sounds and words on screen.
- Every line: no script has been reviewed. The recorded voices are temporary ones from ElevenLabs.
- Tony's bar is still a grey test room.
- Black for 3 to 10 seconds while a level loads, longer the first time.

After Play, don't save Tony's mission charts if Unreal says they changed.

## Checked, and not checked
**One docks level, Dec 31:** saved, with the same route as the docks' own chart. X was pressed from the landing to the boat, and keys 5 and 6 on the start card open the right places. Since then Claude has played two more parts in Unreal, and both work: the walk from Gate 2 through Ray's scene to the cases, up to the answer wheel, and everybody going down behind the cab, which starts again at the cab behind a black screen. Not played yet: from the answer into the last run on foot, and key 0 after everybody has gone down. Jordan hasn't played any of this version yet ([[Docks play guide]]). The notes below are from version 6, when Ray's scene and the last run were levels of their own.

**Version 6 ran in Unreal on Dec 25 and is saved.** The automatic run passes 63 of 63 on the full route, then 55 of 55 with the last run played to its end. That second run uses the last run's own test script, which takes the gunner away, so the fight wasn't tested there. Tony's pitch, the meeting, Ray's scene, the truck and the docks films were played whole with simulated keys in version 4. A scripted walk from the pub door to the plane boards and takes off. The long walk through the docks was skipped by moving Gabe. Nobody has played it by hand yet.

- **Loading:** start to pier 3 seconds, pier to docks 10, docks to last run 2. The screen is black meanwhile. All of them had been open earlier in that session, so a first load may take longer.
- **Handovers:** the player is Gabe with the controls and the crew display back every time, and all three crew stand on the landing after the flight.
- **All three down:** the docks start again on the landing without the flight. In the last run, going down after the split starts again at the split.
- **Seen in passing:** test text from the levels shows on the black cards. That is editor only.
- **Gate 2:** the link follows the docks' own mission chart, through its fact `Docks.Gate2.Open`.
- **Films and the crew display:** Tony's key list, the health and the pad picture are one display, `WBP_Megavan_HUD`. The link makes it invisible during films and cards and brings it back when play starts. A film played without the link shows it on top.
- **After Tony's last shot** it goes straight to black, and the card stays up until the pier opens. Then about a second of plain black.
- **Declan's old goodbye:** gone since pier walk version 6 (Dec 29). The step that let it pass unseen on black is still in the list, because removing it would renumber the later steps. It now ends at once.
- **No guns on the pier (Dec 29, saved).** Keys 1 to 3 on the start card are also the weapon keys, so holding 2 while the pier opened put the rifle in Gabe's hand. The link now puts his guns away there and blocks drawing, with Tony's own `SetDrawBlocked`. Checked with real keys; the docks still draw all three. The pier level played without the link still lets you draw. The link hides the crosshair there too, and the docks keep theirs. Holding aim still moves the camera in.
- **The ammo count** is a part of Gabe's own Blueprint, not of Tony's display. The link hides it too during films and cards.
- **For anyone testing one piece:** `Step` in a level's address is a line number in the link's list, and the link never looks at the level's name. The number moves when the list changes, so read it from the game mode's variable `I`. The last run is 26 in version 6.
- **In Tony's talk,** "Take the job" only appears after several questions have been asked.
- **For anyone testing the crew:** the docks hold seven hidden cutscene doubles of the same class as Gabe, named `Shot05_` and `Shot08_`. Leave them out when counting the crew.

## One docks level to the boat
In and saved on the night of Dec 31, together with step 6 of [[Moving the docks test work into the docks]].

- The link stays in the docks from the plane until `GB.Getaway.AtLadder`. It no longer opens the separate Ray and last run levels or plays its own headlights film. The old route stays as a fallback.
- On the start card, 5 opens the docks before Gate 2 (`?Warp=3`) and 6 opens them behind the cab (`?run=1`).
- Going down in the last run starts again there. The level opens again with the step number of the flight film, so the link moves on to the play step whenever the address holds `run` or `cp`.
- If the last run doesn't restart itself within 1.5 seconds, the link does, with `?run=1`.
- **Since Jan 1** the last three films are in the docks' own chart, so they also play when the docks are started on their own. The link waits for `Story.docks_boat_over` and shows only its end card. `DocksBoatScene.zip`; `source-boat/` is the newest source.

## Questions for Tony
The open ones (facts between levels, restarting at a named place, what starts the pitch) are in the list on [[Moving our missions onto Tony's architecture]].

## Files
`/mnt/project-files/prologue-chain/`: `DocksToBoat.zip` with `source-whole/` for the change above, which is what Unreal holds now; `PrologueLink_v6.zip` (with its README; the Dec 27 walk spawn is only in `source/` and in Unreal, so don't run this ZIP again), `results/`, and `source/` with the older step list, the logic and the rehearsal.
