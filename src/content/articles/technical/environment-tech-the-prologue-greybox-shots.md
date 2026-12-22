---
title: "Environment tech: The prologue greybox shots"
type: "tdd"
canon: "Canon"
summary: "Eight Unreal viewport captures of the pilings bar (1548 x 554 each, in Downloadsmegavanprologueshots, plus a labelled contact sheet MegavanPrologueShots.png) were taken as paintover bases for the Gemini concept art. The..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Levels and materials", "part_of": "[[Environment tech]]", "order": 400, "updated": "2026-12-21"}
related: ["Environment tech"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1CKhwt20tsQaDL0g99PBu49N7Sho7AffYSxnxfpbo3a0/edit"
---
Eight Unreal viewport captures of the pilings bar (1548 x 554 each, in Downloads\\megavan\_prologue\_shots, plus a labelled contact sheet Megavan\_Prologue\_Shots.png) were taken as paintover bases for the Gemini concept art. The CineCameraActors in the level were the starting point; two were unusable and were reframed, and the actors themselves were **not** moved, so to make the shots permanent someone has to set these transforms and save:

| Shot | Camera actor | Location (x, y, z) | Pitch / yaw | Note   |
| :---- | :---- | :---- | :---- | :---- |
| S02 | CAM\_Scene1\_S02\_WaterLevel | \-900, 2400, \-230 | 18 / 0 | Moved: the actor sits under the dock and below the seabed, so it captured black; the new spot is open water west of the bar looking up at the pilings |
| S03 | CAM\_Scene1\_S03\_Approach | 175, 1650, 665 | \-3.289 / 73.3 | As set |
| S04 | CAM\_Scene1\_S04\_InteriorWide | 550, 2000, 650 | \-2 / 60 | Moved: the actor looks out over open deck and sky; the new spot is the south-west corner looking at the counter |
| S05 | CAM\_Scene1\_S05\_TV | 950, 2450, 690 | 6.399 / 90 | As set |
| S07 | CAM\_Scene1\_S07\_GabeAcrossCounter | 700, 2900, 645 | \-2 / \-54.5 | Moved: the actor was on top of the bartender, who filled a third of the frame |
| S08 | CAM\_Scene1\_S08\_OverShoulderToDoor | 950, 2520, 650 | \-3.051 / \-167.692 | As set |
| S09 | CAM\_Scene1\_S09\_TwoShotSide | 540, 2600, 640 | \-0.955 / 0 | Moved: the actor was outside the west wall (x \= 400\) and pressed against it |
| S12 | CAM\_Scene1\_S12\_WalkOut | 80, 2950, 620 | \-4.151 / \-86.359 | As set |

Eight CineCameraActors and eight Camera\_\* static-mesh survey markers (Camera\_W2, Camera\_S3, Camera\_Ramp, Camera\_Checkpoint, Camera\_DetectorGate, Camera\_E2, Camera\_S2, Camera\_Shore) were showing in the captures. What works over MCP: a CineCameraActor's visible editor mesh is not its cameraComponent; use ActorTools.get\_components and set bVisible false on CameraProxyMeshComponent\_0 and DrawFrustumComponent\_0; for static-mesh markers read staticMeshComponent with ObjectTools.get\_properties and set bVisible false on that component. All 24 components were set back to visible afterwards and the level was not saved, so nothing persisted.  
What the shots don't give the paintover: **daylight and no roof** (the level has a daytime sky and the bar is open at the top, so every shot reads as bright afternoon, while scene one is night and covered, so the paintover prompts must carry that and the greybox gives only layout, massing and camera); the TV screens read as blank white rectangles; the editor axis gizmo sits in the bottom-left of every capture and should be cropped; and the captures are wider than 16:9 and nothing was cropped. Next: Jordan reviews the eight and picks keepers, the keeper transforms get set on the CineCameraActors and saved, and each shot goes to Gemini as a paintover base with the night and interior lighting described, per the Art Bible's two-looks rule (oil concept art, not photographic).

## Cast in the lot

The walkers' positions are in the characters doc. The lot's greybox vehicles and the aisle at y \= \-700 are where the cast stands, and a check shot (Megavan\_ParkingLot\_Cast.png) exists. Walker speeds were corrected on Nov 17 (see the characters doc).
