---
title: "Docks stealth test build"
type: "build"
canon: "Draft"
summary: "Grey test levels for the docks stealth: a searchlight, security cameras and patrol guards you can knock out or kill. All are playable, one yard joins them, and the same pieces now stand in the docks."
aliases: ["Stealth test levels", "Grey stealth tests"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Docks, and grey test levels", "level": "LVL_MV_GB_Searchlight, LVL_MV_GB_Camera, LVL_MV_GB_Patrol, LVL_MV_GB_Yard, LVL_MV_GB_LuBox, LVL_MV_GB_Ride, LVL_MV_GB_RideLook, LVL_MV_GB_Tape, LVL_MV_GB_Catch, LVL_MV_Prologue_Docks_Stealth", "status": "Playable grey tests", "lead": "Gameplay Lead", "updated": "2026-12-29"}
related: ["Demo plan: Docks stealth and hacking (Dec 23)", "Docks kit build"]
unreal: {"assets": ["/Game/Megavan/Greybox/Stealth"]}
decisions: [{"date": "2026-12-24", "text": "Save the tidied docks lights: hide the five old searchlights and two glowing posts, darken two hiding places, add two warm floodlights.", "quote": "Save the tidied lights"}]
gallery: [{"src": "/images/docks-stealth-test-build/dwarf-guard.jpg", "caption": "The dwarf guard at his post in the docks, in the yard's own light.", "kind": "capture", "status": "Exploration", "date": "2026-12-25", "source": "/mnt/project-files/docks-stealth/dwarf-results/"}, {"src": "/images/docks-stealth-test-build/finished-cameras-and-spotlight.jpg", "caption": "The finished camera and spotlight in the docks: watching, noticed you, has you.", "kind": "capture", "status": "Exploration", "date": "2026-12-25", "source": "/mnt/project-files/docks-stealth/swap-results/"}, {"src": "/images/docks-stealth-test-build/tidied-lights.jpg", "caption": "The tidied docks lights, as Jordan approved them: Gate 2, a dark hiding place, the containers past Gate 2, the walk-in road.", "kind": "capture", "status": "Approved", "date": "2026-12-24", "source": "/mnt/project-files/docks-stealth/tidy-results/"}, {"src": "/images/docks-stealth-test-build/first-guard.jpg", "caption": "The first guard in the truck lot has seen Gabe and walks over with his torch.", "kind": "capture", "status": "Exploration", "date": "2026-12-24", "source": "/mnt/project-files/docks-stealth/first-guard-results/v2-saved/"}, {"src": "/images/docks-stealth-test-build/guard-hands-stretched.jpg", "caption": "For Tony: the guard's hands stretch into spikes that meet on the floor between his feet.", "kind": "capture", "status": "Exploration", "date": "2026-12-24", "source": "/mnt/project-files/docks-stealth/rules-results/"}, {"src": "/images/docks-stealth-test-build/yard-dark-corner.jpg", "caption": "Joined yard: in a dark corner on the quay while the light passes.", "kind": "capture", "status": "Exploration", "date": "2026-12-24", "source": "/mnt/project-files/docks-stealth/yard-results/"}, {"src": "/images/docks-stealth-test-build/yard-lus-box.jpg", "caption": "Joined yard: Lu's box and the gate.", "kind": "capture", "status": "Exploration", "date": "2026-12-24", "source": "/mnt/project-files/docks-stealth/yard-results/"}, {"src": "/images/docks-stealth-test-build/patrol-behind-guard.jpg", "caption": "Patrol test: Gabe behind Guard A.", "kind": "capture", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/patrol-results/"}, {"src": "/images/docks-stealth-test-build/patrol-body-in-dark.jpg", "caption": "Patrol test: a body in the dark, and Guard B walking past.", "kind": "capture", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/patrol-results/"}, {"src": "/images/docks-stealth-test-build/camera-zap.jpg", "caption": "Camera test: zapping a camera.", "kind": "capture", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/camera-results/"}, {"src": "/images/docks-stealth-test-build/searchlight-beam.jpg", "caption": "Searchlight test, with its beam.", "kind": "capture", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/patrol-results/"}]
---
Small grey levels to try the stealth in [[Demo plan: Docks stealth and hacking (Dec 23)]], one mechanic at a time, and the same pieces placed in the docks. Jordan approved the tidied lights on Dec 24; no feedback on playing it yet. On Dec 24 Jordan also approved the rules themselves ("seen heard hidden approved."); the numbers are starting points.

## Now

| Level | What to do | Checked |
|---|---|---|
| LVL_MV_GB_Searchlight | Reach the green light. Hide behind the boxes when the light comes. | 5 of 5 automatic checks pass |
| LVL_MV_GB_Camera | Get past two cameras. Hold H to zap, shoot, or go under. U turns a pretend silencer on. | 5 of 5 pass, and zap and shots with simulated input |
| LVL_MV_GB_Patrol | Tap F behind a guard to knock him out, keep holding to kill him. Leave him in the dark or in the open. | 4 of 4 pass, and the F key with simulated input |
| LVL_MV_GB_Yard | All of it together. Get to the box with the blue glow, hold L for 4 seconds to open the gate, reach the green light. C crouches. | 5 of 5 pass, and the hack, shots, zap and a jog with simulated input |
| LVL_MV_GB_LuBox | The yard with Wren, Lu and a third guard. As Lu, press L at the blue box: the cameras freeze and the light swings out over the water. Tab to Wren and cross. | 7 of 7 pass, and the whole crossing with simulated input |

The checks show that the rules work. Nobody has judged how they feel yet.

Saved in Unreal, not in Diversion.

## The joined yard
It copies the part of the port plan between Gate 1 and Lu's gate at full size. Jordan approved that plan on Dec 24.

- The searchlight's or a camera's alarm sends the nearest free guard to where you were.
- A silenced shot or a zap sends the nearest guard to check the camera. A loud shot brings every guard within 25 m to where you stood.
- A guard who is sure of you calls the other one.
- If the nearest guard is knocked out, the next one goes.

## In the docks
Placed and saved on Dec 24, after Jordan approved the layout and the placing. It is its own sublevel, `LVL_MV_Prologue_Docks_Stealth`, attached to the docks: five guards, four cameras, two searchlights and fourteen dark places. The docks Play test passes 7 of 7.

**How to play it.** Open `LVL_MV_Prologue_Docks` and press Play.
1. **Truck lot.** Follow the road from the landing. One guard with a torch crosses to the parked trucks. Crouch between the trucks until he passes, or crouch up behind him and tap F.
2. **Gate 1** opens by itself when Gabe reaches it.
3. **The yard.** Go west past the searchlight, two cameras and a guard to the box with the blue glow. Tab to Lu and hold L to clip on, then hack the gate (see "Lu's hack" under Next).
4. **Behind Lu's gate.** A second searchlight, two more cameras and more guards, then Gate 2, which falls as Gabe reaches it.

| Key | Does |
|---|---|
| C | Crouch, or take cover at a wall |
| F | Tap behind a guard to knock him out, keep holding to kill |
| Hold H as Lu, 2 seconds | Zap a camera |
| U | Pretend silencer on or off |
| Hold L as Lu at the box | Clip on and start the hack |
| Tab | Swap character |

- **The first guard**, in the truck lot before Gate 1, passes 9 of 9. He waits at the post until Gabe is about 75 m away, then walks a loop round the trucks. If he sees Gabe he calls out and walks over. He never raises an alarm and gives up when Gabe hides. He costs about 0.1 ms on the graphics card with his torch.
- Lu holding L at his box plugs him in, and his hack opens the gate. Anyone else sees a line that the box needs Lu.
- Cameras One and Two and the quay searchlight catch Gabe, and Guard One comes. So do Cameras Three and Four and the crossing light.
- Wren and Lu follow through Gate 2, Lu's gate and truck gate 2, there and back. At Gate 2 they go one after the other, and both are through within 0.8 seconds of Gabe stopping. All 42 checks at the three gates pass, and 14 of 14 at Gate 2 with the kicked door on the ground.
- Lu's gate is solid sheet metal, so Camera One only watches the ground in front of it until it opens.
- **Only the character you're playing gives you away.** In the docks and saved, Dec 24. Guards, cameras and searchlights look for that one character; swap to Wren and they look for Wren. All the older tests still pass, plus seven new checks and a real swap with Tab. This is Claude's test rule, and Jordan hasn't chosen it. Before it, with all three crouched by Guard One's patrol, Gabe was hidden but Wren and Lu stood just outside the dark, and the guard was sure within 11 seconds. The player can't steer where they stand. One switch, `CrewCounts`, brings the old rule back.
- `LVL_MV_GB_DocksRules` tests the rules made for the docks (7 of 7 pass): guards who stand still, one who never leaves his spot, one who can't be taken down, and seeing through chain-link.
- **The approved rules, completed.** Saved Dec 24 after Jordan's yes to the rules. Only Lu can zap a camera or open his gate. A guard who is shot counts as a body. A loud shot brings the guards within 25 m, a silenced one brings nobody until he is found. A guard found dead is called in to every free guard in that half of the yard. Both searchlights take 10 seconds across and back. All 26 old checks and 7 new ones pass, and so do the docks tests (crew hide 7, first guard 9, docks 7).
- **Wren on the containers can be seen.** Guards see somebody standing on a two-high stack. By an outside check of her planned route, only Guard One can: along about 22 of 97 m, and at any spot for at most a quarter of his 36 second loop, including where she takes the shot. Crouching helps little. So she waits until he walks away. The crossing searchlight also sweeps about 10 m of her route, which is where Lu is meant to bend it. Not played yet.
- **Tidied lights.** Saved Dec 24 on Jordan's yes. Five old searchlights that caught nobody (`Docks_Searchlight_02`, `_03`, `_04`, `_05`, `_07`) and the two glowing posts on the walk in are hidden, not deleted. The hiding places by Lu's second box and on the quay are dark now: `Practical_Bollard_11` and `_13` shone into them, so both cast shadows, and `_13` moved 5 m to the front of the stack beside the gap. Two more 8 m floodlights stand on the walk-in road (`Floodlight_12_Walk_In`, 390 candela) and past Gate 2 (`Floodlight_13_Past_Gate2`, 600). About 13 m of road before the first one stays dark. No measurable change in graphics cost. The docks test passes 7 of 7.

### Finished cameras and searchlights

Saved in the docks on Dec 25, on Jordan's card ("Yes, add a rear light"). The four cameras and two searchlights now use the models from [[Docks camera and spotlight build]].

- **What the player sees.** White is watching, orange has noticed you, red has you, and red breathes about once a second. The camera shows it on its collar and its rear light. Orange and red are easy to tell apart at 20 m.
- **Tests.** Every older test passes, and the docks test passes again after a reload. Input was simulated.
- **Zap and shots.** H or D-pad Down kills a camera: its head drops and its lights go out. Four shots at a pole did nothing; the first at the head killed it.
- **Cost.** No measurable change: 5.4 to 5.5 ms before and after, in one view.
- **One blind edge, left as it is.** 3.5 m from Camera One and well to the side, Lu's gate post blocks the lens, so Gabe is noticed but not caught. Claude's call: standing behind a post reads as fair.
- **Grey boxes.** `Finished` is a switch on both Blueprints. Test levels leave it off and keep the plain shapes. `docks_swap.py` has `undo()`; the backup is `Saved/Backups/DocksSwap_20261225_110705`.

## Next
- **Lu's box in the docks.** Lu freezing cameras and bending the light work in the test level `LVL_MV_GB_LuBox` only. They go into the docks with the camera riding, once Jordan has seen that in its test level.
- **The white beam behind the truck lot (Proposed).** `PacPrecinct_Waterfront_Beam` reads as a solid white pipe, and a light that sweeps but can't catch you teaches the wrong thing beside the first guard. The proposal is to hide it; the red beams on the far towers stay.
- **Lu's hacking.** Jordan said yes to the camera-riding mockup as a first pass on Dec 24. `LVL_MV_GB_Ride` runs since Dec 24: Lu clips on, rides the cameras in blue lines and matches the gate's tone while Gabe guards him. The view, jumps, gate, guard's grab and Gabe's rescue pass, and the blue view adds no measurable GPU time (1.90 ms against 1.88). Keys there: L clip on, mouse look, Enter jump, comma and period tune, Backspace unplug. Two faults: after a Tab away and back Lu can walk while plugged in, because Tony's swap sets walking again, and he doesn't crouch at the box, because a character with movement off ignores Crouch. The fix is written, not run. Results: `docks-stealth/ride-results/`. In 5.9, custom material code needs scene texture ids by name and `GetDefaultSceneTextureUV`. `GBRideLook_test.zip`, next, holds the fix, then guards show pale and the crew light blue, with names, tone bars and the guard warning. It needs `r.CustomDepth 3`, which it switches on only during Play; the docks would need that as a project setting.
- **Lu's hack of the gate, whole.** Runs since Dec 25 in `LVL_MV_GB_Catch`: Lu clips on, looks through the cameras, finds the gate panel by its pulse, cyberjumps in, catches four pieces of code, turns each the right way and presses it in, and the gate opens. Every check passed on keyboard and controller, all with simulated input, so nobody has judged the feel yet. A scripted player needs 10 to 18 seconds for the four pieces. Guards show pale and the crew light blue with names (`LVL_MV_GB_RideLook`); the tape picture drifts and is tuned back (`LVL_MV_GB_Tape`), about 0.1 ms of GPU time each. Not in the docks.
- **That hack, polished.** Saved Dec 25: the gate is an outline, screen buttons follow keys or controller, the tuner's keys are readable, and the panel costs the same game thread as the camera view (it was 1.5 ms more), because each bit of code is now one picture. The gate panel stands on the far side of the shut gate, so guards can't walk to it; after a wrong press they are sent to our side of the gate instead.
- **Play the old test level by hand.** Jordan asked for a playable prototype on Dec 25. Open `LVL_MV_GB_Catch` and press Play. Tab (R1) to Lu, go to the box with the blue glow, hold L (Square). Look for GATE PANEL, Enter (Cross) to cyberjump. Aim at a white bit and left click (Cross), flip it with right click (Square), click again to press it in. `<` and `>` (L2, R2) tune the picture, Backspace (Circle) backs out.
- **The earlier hack in the docks (replaced Dec 29).** Lu's whole hack was saved at his gate since Dec 26, 4:38 PM (UTC-7): a trial opened the gate in 6 of 6 full simulated walks, and a second version fixed its small faults. Jordan played it that day: "the visuals look really cool. And I like the gameplay of the hack, but right now I think that it's really hard to play." It wasn't clear what a piece covers or when it fits, and pieces kept coming that lay over finished places.
- **Lu's hack: "grab the code", saved in the docks on Dec 29.** Jordan played it there first: "played the hack - works for now." The design is on [[Demo plan: Docks stealth and hacking (Dec 23)]]. Keys: hold L to clip on, mouse to look, Q and E to tune the picture, Enter to jump to a camera or into the gate panel, hold the left mouse button to grab a piece and pull it in, Backspace to back out. The camera view smears more and trails longer. The docks test passed 7 of 7, the gates test 42 of 42, and all three of the crew can still shoot afterwards. The corner picture of the other camera costs no measurable frame time (20.2 ms with and without). `LVL_MV_GB_Catch` was not saved with it and still has the old setup, so judge the hack in the docks. Sources: `docks-stealth/scripts/grab-the-code/`; results: `docks-stealth/grab-code-results/`. The version with five turning pieces was dropped on Dec 26.
- **Guards who shout first (saved in Unreal Dec 29, on in the security test level only).** Jordan asked for it on Dec 29. New on `BP_MV_GB_Patrol`: a `Step` inside State 2 (1 shouts at you, 2 comes closer, 3 shouts to guards near him, 4 on the radio), `Radioed`, and the numbers `HailSeconds`, `InvestigateSeconds`, `ShoutSeconds`, `RadioSeconds`, `ShoutRange`, `BackupSeconds`, `CloseRange`. State 4 and the alarm fact come only after step 3 or 4. The switch `CallsFirst` is off for everybody; the security test level gets it first, the docks only after Jordan has played it. All its tests passed in Unreal. Package: `docks-stealth/GuardShout_v2.zip`, sources in `docks-stealth/scripts/guard-shout/`.
- **The shadow at your last known spot (saved in the security test level Dec 29).** Jordan asked for it on Dec 29. One actor, `BP_MV_GB_LastSeen`, reads guards and cameras ten times a second and changes nothing about them. While somebody has you it copies the player's body, clothes and gun, pose included, onto 14 hidden parts. Once a guard reached State 4 or a camera State 2, and none sees you, it shows them in `M_MV_GB_LastSeen` until nobody is in State 2 to 4. The same package sets the guards' `HailSeconds` and `ShoutSeconds` to 1.5, the length of the recorded shouts. Package `docks-stealth/LastSeen.zip`, sources in `scripts/last-seen/`. Three of three in the yard, all ten bays 86 of 86, no frame cost seen; the shadow stands about a metre from where the player got out of sight. Gotcha: Gabe's body and clothes follow a hidden mesh and keep no pose of their own, so the pose is copied from their `LeaderPoseComponent`. Still open: the shadow is bald, because hair is strands. `docks-stealth/LastSeenHair.zip` gives it a plain hair shape and waits until Jordan has replayed the level. Results: `docks-stealth/last-seen-results/`.
- **Room for subtitles in the hack (written, not in Unreal yet).** Once Lu's recorded lines played, the subtitles lay on the tuning bar, the gate panel's dark layer covered them, and GUARD NEAR LU and WRONG PIECE shared one spot. The bar now sits above two lines of subtitles (`WordRoom` on `BP_MV_GB_RideView`), the panel shows the same words itself just above the buttons (it reads `Lines` on `BP_PW_Subtitles`), and WRONG PIECE moves under the guard warning. The hack's design is otherwise unchanged. Package `docks-stealth/HackWords.zip`, sources in `scripts/hack-words/`.
- **How long Lu has (tested and saved in `LVL_MV_GB_Catch`, Dec 25; the numbers are Claude's, Jordan hasn't played it).** What counts is when a guard arrives, not when he sets off: the nearest free one leaves so that he reaches Lu about 31 seconds after the first cyberjump (`ArriveSeconds` 32), and up to 6 seconds sooner after a second wrong press. Looking through the cameras costs nothing. "THEY HEARD THAT" shows only when a guard can really come. Eight simulated walks from pressing Play: all four clean hacks opened the gate in 13 to 16 seconds, three of four with two wrong presses did in 16 to 21, and one was caught at 31. A player who does nothing is pulled off at 32.5. Gabe can knock the guard out from behind and Lu still finishes.
- **Judge this level by walks from Play.** Hacks started with Lu placed at the box looked fair while real walks were caught in 10 seconds, because the guards stood elsewhere. Two causes were in the level: Guard One's round passes the box, so he now waits until the player is within 30 m (`StartRange` 3000), and Camera Two's 15 m reach just touched the last corner, so it now sees 12 m.
- **Still open there:** The last 60 cm of the gate are probably out of its view. The older ride levels use the Blueprint's default of 26 seconds.
- **Small fixes, saved Dec 25.** "Clip on" shows Square on the controller, and "Look" is clear of the tuner. Proposed rule, now in the test level: the first wrong press is only a warning, and from the second the nearest guard sets off after 4 seconds (`FreeClunks`, `ClunkDelay` on `GB_Catch`). From about 30 m away he had Lu 19.9 seconds after the press. Only one guard hears the gate; a second one comes only when the first sees Lu and calls him over.
- **Written, not in Unreal yet:** the screen said THEY HEARD THAT even with both guards about 60 m away, when nobody came. It will say so only when a guard is near enough and free to come. It goes in with the next package.
- **Mouse reading in Play:** a small mouse move reads about 0.35 on MouseX, so a limit of 2 for "the mouse was used" is rarely reached. We use 0.3.

Saved in the docks on Dec 24: the searchlights now stand on the new crane and their beams read as light, the crew can follow from the landing to Gate 1, and three orc workers run to a phone and report you if you point a gun at them. Finished orc bodies replaced the stand-in figures on Dec 25: [[AI 3D models: Meshy and Tripo]].

### The dwarf guard
Saved at his post on Dec 25, as Jordan approved ("Yes, swap him in"). He stands at yard (25, 52), faces east and never leaves; you go round behind him. The finished dwarf (`BP_MV_GB_DwarfBody`) rides on our copy of Tony's guard, which still does the seeing, turning and health. He notices Gabe as fast as the old guard did: about 1.1 seconds at 7 m in front. A shot over his head misses, a headshot kills, a chest shot takes half his health. He turns right round in 1.5 seconds and falls cleanly. Frame time is unchanged, and the docks, crew hide and first guard tests pass.

At a loud shot within 25 m he turns to it, looks for about 4 seconds and turns back, without leaving his post (Jordan, Dec 26). A silenced shot he ignores. The meter over his head now sits just over his cap (`HeadUp` on `BP_MV_GB_Patrol`). Both were saved in the docks on Dec 26, with every docks test passing before and after a reload.

Still rough: his feet slide a little as he turns, and he has no gun or aiming pose. To undo: `undo()` in `docks_dwarf.py`, then save the stealth sublevel.

## What is only pretend
- "Killed" is a flag and a line of text. Guards say they would shoot; they don't.
- In the joined yard, holding L stands in for Lu's whole hack. In the older test levels any character can still zap and open the gate.
- The silencer is a switch on the camera, not on the gun. Only the pistol was tried.

## How it is built
Everything is ours and in `/Game/Megavan/Greybox/Stealth`: `BP_MV_GB_Searchlight`, `BP_MV_GB_Camera`, `BP_MV_GB_Patrol`, `BP_MV_GB_Caller` (makes the others call each other), `BP_MV_GB_GateNav` (opens and closes the path at a gate), and the materials `M_MV_GB_Beam` and `M_MV_GB_DarkFloor`. The guards are placed copies of Tony's `BP_Megavan_NPC_Guard_02`, unchanged. The patrol calls Tony's Brain during Play only. To remove the tests, delete the folder.

Dark places are hidden boxes tagged `GB_Dark`. Crouched inside one, a guard sees you only within 2 m, and a body there is never found.

## Gotchas
- **Never send `r.CustomDepth` during Play, not even with the value it already has.** Unreal then registers every component again (read in the engine source, Dec 27). Sleeping guards wake and fall, the game can drop to about 2 frames a second with error traces from Epic's GameplayCameras plugin, and the ability component loses its abilities, so nobody can shoot for the rest of that Play. The hack saved on Dec 26 had this fault: after Lu plugged in, Gabe couldn't shoot (4 of 4 in the real docks), and in the test copy Wren and Lu couldn't either. **Fixed and saved on Dec 27.** Setting it once at the start of Play is no better: then no gun fires at all (7 of 7). What works: the Blueprint never sends it, and the value is 3 before Play, from `r.CustomDepth=3` in `DefaultEngine.ini`. All three can shoot after the whole hack, with no camera errors. It costs about 0.2 ms a frame, close to the spread between runs. Jordan said yes to the project setting on Dec 27. Change the value with an empty level open, or the open maps are marked as changed. `docks-stealth/RideNoCommand.zip`, results in `docks-stealth/guard-hit-results/`.
- **A guard who is hit but not killed doesn't react in the docks today.** A reaction is built and saved, switched off for everybody (`FeelsHits` on `BP_MV_GB_Patrol`): he turns to where the shot came from, looks for 4 seconds and walks there. It passed 2 of 2 in the real docks on Dec 27. Proposed: turning it on there waits for Jordan's yes. With no way to the spot he looks, then goes back to work (saved and checked the same night, in the real docks with the switch on in Play only). Results: project files, `docks-stealth/guard-hit-results/`.
- **A random number behind a `bind` rolls again at every read.** Put it in a variable first. Finished puzzle pieces kept coming back because of this.
- Volumetric fog is off at the project's Medium shadow quality, so a light's beam doesn't show. The beam is a see-through cone instead (brightness 0.006; 0.05 is a solid cone).
- Dark boxes must have no collision and must not cut the nav mesh, or guards walk round them.
- Play marks 23 of Tony's charts as changed. Reload them; never save them. Tony fixed this on Dec 24, but it needs the MissionCharts plugin rebuilt first.
- Player shots reach an actor through the `MegavanVitalsSet` health, not Unreal's own damage event.

- J can't be a test key: it is already a debug key and a teleport.
- A Nav Modifier keeps the size its Blueprint registered with. A box size set on a placed one is ignored, so a wide gateway needs several of the default size.
- In Python, move a placed actor's part with `set_relative_location`. `set_editor_property` is lost on reload.
- Send a guard to the ground under a camera, not to the camera, or he stands still.
- **How a gate opens a path.** The docks' own nav mesh is set to Dynamic Modifiers Only, so nothing is rebuilt in Play. `BP_MV_GB_GateNav` markers close each gateway while something solid stands there and open it once it's clear, whatever opened the gate. The gate leaves themselves must not affect navigation. A navigation link is too narrow for this: two companions block each other at its single point. `BP_MV_GB_GateLink` is no longer used. Opening Gate 2 causes no slow frame of its own: with only a frame recorder running, the worst frame was 25 ms in the second before and 39 ms in the two seconds after, and that one came more than a second after the door opened. The 46 to 48 ms frames seen earlier were with the test script running.
- **Taking turns at a door.** At Gate 2 the same Blueprint makes the second companion wait, the way Tony's CompanionTick does at a climb. It sets `NextPathTime`, `LastPathTime` and `StuckTime` on the running component, in Play only. Tony's Blueprints aren't changed.
- To ask who a guard sees, ask his senses about each person. Tony's `NearestSeenCrew` gives the nearest one and `InvestigateSpot` the first one, so comparing them makes a "noise" out of nothing when two of the crew are in view.
- Tabbing away from a character gives him the follow order again, so Lu walked off his box after Wren. The box sets `CrewHold` on his companion component during Play, the same order the crew wheel gives.
- An actor hidden in Play can't see anybody: MissionCharts refuses sight to whoever is hidden. When a finished body rides on a stand-in who has to see, hide the stand-in's model, not the actor. The docks tests try only Guard One, so check each such guard's sight by hand.
- To take a guard down, crouch before you come close. Standing close behind him, he hears you and turns.
- The Blueprint text format has no `vec` or `array ObjectTypeQuery1`: use MakeVector and a variable.
- The yard's nav mesh was empty after its first build and fine after a second.

## For Tony
- Gabe's capsule half height is 85 at the start of Play and 90 for good after one crouch. In one try each, a guard saw him past the crane truck before the crouch and not after it. The cause is probably that standing up goes back to the class's own size; not checked. A note is written, not sent.
- **The guard's hands are stretched.** On `BP_Megavan_NPC_Guard_02` both hands pull out into long spikes that meet on the floor between his feet, standing and lying down. They look like two rifles from a distance; his real rifle is on his back. Our tests attach nothing to him and only move him, so it seems to come from the character. Likely cause, not checked in Unreal: the hands or gloves are weighted to finger bones the body doesn't have.
- He already has his own footstep sounds.
- **A hand-to-radio move and a shout, later.** Guards who call it in now only stand still while they do. We found no shout or radio call in Tony's guard pieces, so ours does the steps on top of Tony's senses and pace.
- **The dwarf guard's turn and fall are temporary**, and his to replace: `BS_DwarfGuard`, `PHYS_DwarfGuard` and `BP_MV_GB_DwarfBody`.
- Wren and Lu can stop following beside a big prop, for up to 20 seconds by the parked truck. The follow code picks a spot 3.2 m from the player on the companion's side without checking that it's walkable, and with the truck in between, that spot is inside the truck. This fits all seven stops measured beside the truck on Dec 26, and none of those spots has a full path to it (measured Dec 27). It's the same cause as Lu stopping along the quay edge. One more stop of Wren's, 22 seconds south of the truck, was the test's own doing: it had set Wren down inside the foot of rail crane A (yard s 4580, d 2820), which closes that lane to the crew. From beside the foot they walk round it without stopping, so nothing there needs changing. Tests should keep the crew's start spots off it. A note with a possible fix is written, not sent.

## Open
- In the joined yard, jogging along the quay sets off the light and a guard, but you still reach Lu's box. Rushing may be too cheap.
- Standing up at Lu's box, both guards can see you. The dark only hides you when you crouch.
- Jogging straight through the searchlight yard gets you caught, but by the outside check never reaches the 3 second alarm. It may be too forgiving.
- Climbing the yard walls wasn't tried.

## Files
Project files docks-stealth/: GBSearchlight_test.zip, GBCamera_test.zip, GBPatrol_test.zip, GBYard_test.zip, DocksStealth.zip, DocksRules_test.zip, DocksStealth_PartB.zip, DocksStealth_fix1.zip, DocksGates.zip, DocksFirstGuard.zip, DocksCrewHide.zip, DocksApprovedRules.zip (results in approved-results/) and DocksWorkersAndSounds.zip (scripts, logic as text, README), and the results in searchlight-results/, camera-results/, patrol-results/, yard-results/, docks-results/, rules-results/, docks-results-b/ and crew-hide-results/. The tidied lights are DocksTidy_v2.zip, with results in tidy-results/; its undo() puts the old lights back.
The dwarf guard's scripts are in scripts/dwarf/, results in dwarf-results/.
The logic text in the results folders is what runs in Unreal; it is newer than the ZIPs.
