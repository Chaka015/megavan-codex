---
title: "Docks stealth test build"
type: "build"
canon: "Draft"
summary: "Grey test levels for the docks stealth: a searchlight, security cameras and patrol guards you can knock out or kill. All are playable, one yard joins them, and the same pieces now stand in the docks."
aliases: ["Stealth test levels", "Grey stealth tests"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Docks, and grey test levels", "level": "LVL_MV_GB_Searchlight, LVL_MV_GB_Camera, LVL_MV_GB_Patrol, LVL_MV_GB_Yard, LVL_MV_Prologue_Docks_Stealth", "status": "Playable grey tests", "lead": "Gameplay Lead", "updated": "2026-12-24"}
related: ["Demo plan: Docks stealth and hacking (Dec 23)", "Docks kit build"]
unreal: {"assets": ["/Game/Megavan/Greybox/Stealth"]}
gallery: [{"src": "/images/docks-stealth-test-build/guard-hands-stretched.jpg", "caption": "For Tony: the guard's hands stretch into spikes that meet on the floor between his feet.", "kind": "capture", "status": "Exploration", "date": "2026-12-24", "source": "/mnt/project-files/docks-stealth/rules-results/"}, {"src": "/images/docks-stealth-test-build/yard-dark-corner.jpg", "caption": "Joined yard: in a dark corner on the quay while the light passes.", "kind": "capture", "status": "Exploration", "date": "2026-12-24", "source": "/mnt/project-files/docks-stealth/yard-results/"}, {"src": "/images/docks-stealth-test-build/yard-lus-box.jpg", "caption": "Joined yard: Lu's box and the gate.", "kind": "capture", "status": "Exploration", "date": "2026-12-24", "source": "/mnt/project-files/docks-stealth/yard-results/"}, {"src": "/images/docks-stealth-test-build/patrol-behind-guard.jpg", "caption": "Patrol test: Gabe behind Guard A.", "kind": "capture", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/patrol-results/"}, {"src": "/images/docks-stealth-test-build/patrol-body-in-dark.jpg", "caption": "Patrol test: a body in the dark, and Guard B walking past.", "kind": "capture", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/patrol-results/"}, {"src": "/images/docks-stealth-test-build/camera-zap.jpg", "caption": "Camera test: zapping a camera.", "kind": "capture", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/camera-results/"}, {"src": "/images/docks-stealth-test-build/searchlight-beam.jpg", "caption": "Searchlight test, with its beam.", "kind": "capture", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/patrol-results/"}]
---
Small grey levels to try the stealth in [[Demo plan: Docks stealth and hacking (Dec 23)]], one mechanic at a time, and the same pieces placed in the docks. No feedback from Jordan yet. Every rule and number is a proposal.

## Now

| Level | What to do | Checked |
|---|---|---|
| LVL_MV_GB_Searchlight | Reach the green light. Hide behind the boxes when the light comes. | 5 of 5 automatic checks pass |
| LVL_MV_GB_Camera | Get past two cameras. Hold H to zap, shoot, or go under. U turns a pretend silencer on. | 5 of 5 pass, and zap and shots with simulated input |
| LVL_MV_GB_Patrol | Tap F behind a guard to knock him out, keep holding to kill him. Leave him in the dark or in the open. | 4 of 4 pass, and the F key with simulated input |
| LVL_MV_GB_Yard | All of it together. Get to the box with the blue glow, hold L for 4 seconds to open the gate, reach the green light. C crouches. | 5 of 5 pass, and the hack, shots, zap and a jog with simulated input |

The checks show that the rules work. Nobody has judged how they feel yet.

Saved in Unreal, not in Diversion.

## The joined yard
It copies the part of the port plan between Gate 1 and Lu's gate at full size. Jordan approved that plan on Dec 24.

- The searchlight's or a camera's alarm sends the nearest free guard to where you were.
- A silenced shot or a zap sends the nearest guard to check the camera. A loud shot brings every guard within 25 m to where you stood.
- A guard who is sure of you calls the other one.
- If the nearest guard is knocked out, the next one goes.

## In the docks
Placed and saved on Dec 24, after Jordan approved the layout and the placing. It is its own sublevel, `LVL_MV_Prologue_Docks_Stealth`, attached to the docks: four guards, four cameras, two searchlights and eleven dark places. The docks Play test passes 7 of 7.

- Holding L at Lu's box opens Lu's gate, as a stand-in for his hack.
- Cameras One and Two and the quay searchlight catch Gabe, and Guard One comes. So do Cameras Three and Four and the crossing light.
- Wren and Lu follow through Gate 2 once it opens.
- Lu's gate is solid sheet metal, so Camera One only watches the ground in front of it until it opens.
- `LVL_MV_GB_DocksRules` tests the rules made for the docks (7 of 7 pass): guards who stand still, one who never leaves his spot, one who can't be taken down, and seeing through chain-link.

## Next
- **Wren and Lu jam at Gate 2.** They stand in front of it for up to 13 seconds, because the navigation link is a single point. The fix replaces the links with navigation markers across each gateway. Three versions were stopped by their own checks and undone; version 4 hasn't run yet.
- **One easy guard before Gate 1.** Approved by Jordan on Dec 24. Written, not in the docks yet.
- **Lu's hacking.** Jordan chose riding the cameras on Dec 24. Mockups are with Jordan; nothing is built.

Saved in the docks on Dec 24: the searchlights now stand on the new crane and their beams read as light, the crew can follow from the landing to Gate 1, and three orc workers run to a phone and report you if you point a gun at them (stand-in figures).

## What is only pretend
- "Killed" is a flag and a line of text. Guards say they would shoot; they don't.
- Any character can zap or open the gate. In the game it would be Lu. Holding L stands in for his whole hack.
- The silencer is a switch on the camera, not on the gun. Only the pistol was tried.

## How it is built
Everything is ours and in `/Game/Megavan/Greybox/Stealth`: `BP_MV_GB_Searchlight`, `BP_MV_GB_Camera`, `BP_MV_GB_Patrol`, `BP_MV_GB_Caller` (makes the others call each other), `BP_MV_GB_GateLink`, and the materials `M_MV_GB_Beam` and `M_MV_GB_DarkFloor`. The guards are placed copies of Tony's `BP_Megavan_NPC_Guard_02`, unchanged. The patrol calls Tony's Brain during Play only. To remove the tests, delete the folder.

Dark places are hidden boxes tagged `GB_Dark`. Crouched inside one, a guard sees you only within 2 m, and a body there is never found.

## Gotchas
- Volumetric fog is off at the project's Medium shadow quality, so a light's beam doesn't show. The beam is a see-through cone instead (brightness 0.006; 0.05 is a solid cone).
- Dark boxes must have no collision and must not cut the nav mesh, or guards walk round them.
- Play marks 23 of Tony's charts as changed. Reload them; never save them.
- Player shots reach an actor through the `MegavanVitalsSet` health, not Unreal's own damage event.

- J can't be a test key: it is already a debug key and a teleport.
- A Nav Modifier keeps the size its Blueprint registered with. A box size set on a placed one is ignored, so a wide gateway needs several of the default size.
- In Python, move a placed actor's part with `set_relative_location`. `set_editor_property` is lost on reload.
- Send a guard to the ground under a camera, not to the camera, or he stands still.
- The docks' navigation is Static, so a gate that opens in play doesn't open a path by itself. `BP_MV_GB_GateLink` is a navigation link in each gateway that is on only while nothing solid stands there. No rebuild is needed, and it works whatever opens the gate.
- The Blueprint text format has no `vec` or `array ObjectTypeQuery1`: use MakeVector and a variable.
- The yard's nav mesh was empty after its first build and fine after a second.

## For Tony
- **The guard's hands are stretched.** On `BP_Megavan_NPC_Guard_02` both hands pull out into long spikes that meet on the floor between his feet, standing and lying down. They look like two rifles from a distance; his real rifle is on his back. Our tests attach nothing to him and only move him, so it seems to come from the character. Likely cause, not checked in Unreal: the hands or gloves are weighted to finger bones the body doesn't have.
- He already has his own footstep sounds.

## Open
- In the joined yard, jogging along the quay sets off the light and a guard, but you still reach Lu's box. Rushing may be too cheap.
- Standing up at Lu's box, both guards can see you. The dark only hides you when you crouch.
- Jogging straight through the searchlight yard gets you caught, but by the outside check never reaches the 3 second alarm. It may be too forgiving.
- Climbing the yard walls wasn't tried.

## Files
Project files docks-stealth/: GBSearchlight_test.zip, GBCamera_test.zip, GBPatrol_test.zip, GBYard_test.zip, DocksStealth.zip, DocksRules_test.zip, DocksStealth_PartB.zip, DocksStealth_fix1.zip and DocksWorkersAndSounds.zip (scripts, logic as text, README), and the results in searchlight-results/, camera-results/, patrol-results/, yard-results/, docks-results/, rules-results/ and docks-results-b/.
The logic text in the results folders is what runs in Unreal; it is newer than the ZIPs.
