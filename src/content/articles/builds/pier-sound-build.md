---
title: "Pier placeholder sound build"
type: "build"
canon: "Proposed"
summary: "Rough placeholder sound for the pier walk, from the Flying Otter's bar to the seaplane: 36 looping sounds from 23 files, on Unreal's own audio and their own layer. Saved in the level."
aliases: ["Pier sound", "Pier ambience", "Placeholder pier sound"]
tags: ["production", "prologue", "pier", "audio"]
fields: {"area": "The pier, from the Flying Otter to the seaplane float", "level": "LVL_MV_Prologue_Pier", "status": "Saved in the level on Dec 24, not in Diversion; waiting for Jordan's notes on the sound", "lead": "Audio Lead", "updated": "2026-12-24"}
related: ["Pier walk build", "Sound shot list", "Wwise integration build"]
source: "Thread \"Give the pier placeholder sound\" (Dec 24)"
---

Placeholders so the walk isn't silent in a playtest. Jordan directs the audio. On Dec 24 Jordan agreed to save it as a rough placeholder; every sound, level and spot is still a proposal.

## What plays where

| Place | Sounds |
|---|---|
| Inside the Otter | Pub murmur, glasses |
| Outside its door | Muffled pub, neon buzz, gutter, rain, far harbour with a foghorn, bell and gulls |
| Forecourt and market | Fountain, three crowd murmurs, two carts frying, rain on three stall awnings |
| Deck | Rain on planks, water on the pilings |
| Security | Neon sign, rain on the roof, tube lights, x-ray belt, a two-note chime every 43 seconds |
| Ramp, float and plane | Rain on water, waves on the float and the plane's floats, rope and dock creaks |

The market is gone by the top of the ramp, because [[The seaplane checkpoint]] has the noise stop when the door shuts. It fades with distance; the door itself doesn't cut it. The scanner arch has no sound, also from the script. The plane's engine is off.

## How it's built

- Actors are named `PS_*`, on the runtime layer `DL_PierSound_TMP`. Assets go in `/Game/Megavan/Audio/TMP_PierWalk/`.
- File names follow the events in the [[Sound shot list]], with `SW_TMP_` in front, so real recordings can replace them.
- `SCL_TMP_PierWalk` turns all of it up or down. `ps_build.py` has `switch(False)` and `undo()`.
- Rain and room sounds fill boxes that stop at the walls, so no audio volumes or extra plug-ins are needed.

## Source and licence

Every file was made in code for this project on Dec 24, 2026. There are no recordings, samples or AI-generated audio in them, so there is nothing to credit.

## Measured in Unreal, Dec 24

- The pub's inside sound is silent outside its door, and there is no rain inside the Otter.
- At most 18 sounds play at once, Gabe's own included, of the 32 allowed. Frame time doesn't change.
- After a reload, all 36 sounds are there and the volumes match the first test. Rain holds to the forecourt's edges (X -11500, Y 5000), then fades out over 3.5 m.
- Gabe already has footsteps on the deck and the paving, from the sample project's foley (`MSS_FoleySound_*`).

## Gotchas

- Turning off `allow_spatialization` on an audio component also turns off its fade with distance, so the sound plays everywhere at full volume. For a flat sound that still fades, leave it on and turn off `spatialize` in the attenuation settings.
- Unreal 5.9 records its sound only into `Saved/BouncedWavFiles`, and is silent when its window isn't in front.

- Placing actors in a new outliner folder from Python makes an extra file of its own. `save_all()` missed it, so it was saved by hand, and `undo()` won't remove it. The sounds show outside that folder after a reload, which changes nothing in the game.

## Not done

- The busker is silent. The music is Jordan's call.

Files: `/mnt/project-files/pier-sound/` (`job/` for the scripts and the full list, `tools/` for the scripts that make the sounds and the preview mix).
