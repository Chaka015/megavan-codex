---
title: "Pier placeholder sound build"
type: "build"
canon: "Proposed"
summary: "Rough placeholder sound for the pier walk, from the Flying Otter's bar to the seaplane: 36 looping sounds from 23 files, on Unreal's own audio and their own layer. Packaged, not yet in the level."
aliases: ["Pier sound", "Pier ambience", "Placeholder pier sound"]
tags: ["production", "prologue", "pier", "audio"]
fields: {"area": "The pier, from the Flying Otter to the seaplane float", "level": "LVL_MV_Prologue_Pier", "status": "Packaged on Dec 24, not run in Unreal, waiting on Jordan", "lead": "Audio Lead", "updated": "2026-12-24"}
related: ["Pier walk build", "Sound shot list", "Wwise integration build"]
source: "Thread \"Give the pier placeholder sound\" (Dec 24)"
---

Placeholders so the walk isn't silent in a playtest. Jordan directs the audio and hasn't approved any of these; every sound, level and spot is a proposal.

## What plays where

| Place | Sounds |
|---|---|
| Inside the Otter | Pub murmur, glasses |
| Outside its door | Muffled pub, neon buzz, gutter, rain, far harbour with a foghorn, bell and gulls |
| Forecourt and market | Fountain, three crowd murmurs, two carts frying, rain on three stall awnings |
| Deck | Rain on planks, water on the pilings |
| Security | Neon sign, rain on the roof, tube lights, x-ray belt, a two-note chime every 43 seconds |
| Ramp, float and plane | Rain on water, waves on the float and the plane's floats, rope and dock creaks |

The market fades out behind security, because [[The seaplane checkpoint]] has the noise stop when the door shuts. The scanner arch has no sound, also from the script. The plane's engine is off.

## How it's built

- Actors are named `PS_*`, in the folder `PierSound_TMP`, on the runtime layer `DL_PierSound_TMP`. Assets go in `/Game/Megavan/Audio/TMP_PierWalk/`.
- File names follow the events in the [[Sound shot list]], with `SW_TMP_` in front, so real recordings can replace them.
- `SCL_TMP_PierWalk` turns all of it up or down. `ps_build.py` has `switch(False)` and `undo()`.
- Rain and room sounds fill boxes that stop at the walls, so no audio volumes or extra plug-ins are needed.

## Source and licence

Every file was made in code for this project on Dec 24, 2026. There are no recordings, samples or AI-generated audio in them, so there is nothing to credit.

## Not done

- Gabe's footsteps: the project has the sample project's foley, and the package checks whether he already uses it.
- The busker is silent. The music is Jordan's call.
- Nothing has been listened to or run in Unreal. Levels were measured along a route recorded in Play.

Files: `/mnt/project-files/pier-sound/` (`job/` for the scripts and the full list, `tools/` for the scripts that make the sounds and the preview mix).
