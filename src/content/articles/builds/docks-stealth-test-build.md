---
title: "Docks stealth test build"
type: "build"
canon: "Draft"
summary: "Grey test levels for the docks stealth: a searchlight, security cameras and patrol guards you can knock out or kill. All three are playable. A yard that joins them is built outside Unreal and waiting to be run."
aliases: ["Stealth test levels", "Grey stealth tests"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Docks (test levels only)", "level": "LVL_MV_GB_Searchlight, LVL_MV_GB_Camera, LVL_MV_GB_Patrol", "status": "Playable grey tests", "lead": "Gameplay Lead", "updated": "2026-12-23"}
related: ["Demo plan: Docks stealth and hacking (Dec 23)", "Docks kit build"]
unreal: {"assets": ["/Game/Megavan/Greybox/Stealth"]}
gallery: [{"src": "/images/docks-stealth-test-build/patrol-behind-guard.jpg", "caption": "Patrol test: Gabe behind Guard A.", "kind": "capture", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/patrol-results/"}, {"src": "/images/docks-stealth-test-build/patrol-body-in-dark.jpg", "caption": "Patrol test: a body in the dark, and Guard B walking past.", "kind": "capture", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/patrol-results/"}, {"src": "/images/docks-stealth-test-build/camera-zap.jpg", "caption": "Camera test: zapping a camera.", "kind": "capture", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/camera-results/"}, {"src": "/images/docks-stealth-test-build/searchlight-beam.jpg", "caption": "Searchlight test, with its beam.", "kind": "capture", "status": "Exploration", "date": "2026-12-23", "source": "/mnt/project-files/docks-stealth/patrol-results/"}]
---
Small grey levels to try the stealth in [[Demo plan: Docks stealth and hacking (Dec 23)]], one mechanic at a time. They aren't the docks and they aren't the docks layout. No feedback from Jordan yet. Every rule and number is a proposal.

## Now

| Level | What to do | Checked |
|---|---|---|
| LVL_MV_GB_Searchlight | Reach the green light. Hide behind the boxes when the light comes. | 5 of 5 automatic checks pass |
| LVL_MV_GB_Camera | Get past two cameras. Hold H to zap, shoot, or go under. U turns a pretend silencer on. | 5 of 5 pass, and zap and shots with simulated input |
| LVL_MV_GB_Patrol | Tap F behind a guard to knock him out, keep holding to kill him. Leave him in the dark or in the open. | 4 of 4 pass, and the F key with simulated input |

The checks show that the rules work. Nobody has judged how they feel yet.

Saved in Unreal, not in Diversion.

## Next
**LVL_MV_GB_Yard** joins the light, two cameras and two guards in one yard, so they call each other. It copies the part of the port plan between Gate 1 and Lu's gate, which Jordan hasn't approved. It is written and checked outside Unreal, not run yet. Holding J stands in for Lu's hack.

Lu's junction boxes and riding the cameras wait for Jordan's answer on how hacking should play.

## What is only pretend
- "Killed" is a flag and a line of text. Guards say they would shoot; they don't.
- Any character can zap. In the game it would be Lu.
- The silencer is a switch on the camera, not on the gun. Only the pistol was tried.

## How it is built
Everything is ours and in `/Game/Megavan/Greybox/Stealth`: `BP_MV_GB_Searchlight`, `BP_MV_GB_Camera`, `BP_MV_GB_Patrol`, and the materials `M_MV_GB_Beam` and `M_MV_GB_DarkFloor`. The guards are placed copies of Tony's `BP_Megavan_NPC_Guard_02`, unchanged. The patrol calls Tony's Brain during Play only. To remove the tests, delete the folder.

Dark places are hidden boxes tagged `GB_Dark`. Crouched inside one, a guard sees you only within 2 m, and a body there is never found.

## Gotchas
- Volumetric fog is off at the project's Medium shadow quality, so a light's beam doesn't show. The beam is a see-through cone instead (brightness 0.006; 0.05 is a solid cone).
- Dark boxes must have no collision and must not cut the nav mesh, or guards walk round them.
- Play marks 23 of Tony's charts as changed. Reload them; never save them.
- Player shots reach an actor through the `MegavanVitalsSet` health, not Unreal's own damage event.

## Open
- Jogging straight through the searchlight yard gets you caught, but by the outside check never reaches the 3 second alarm. It may be too forgiving.
- Climbing the yard walls wasn't tried.

## Files
Project files docks-stealth/: GBSearchlight_test.zip, GBCamera_test.zip, GBPatrol_test.zip and GBYard_test.zip (scripts, logic as text, README), and the results in searchlight-results/, camera-results/ and patrol-results/.
