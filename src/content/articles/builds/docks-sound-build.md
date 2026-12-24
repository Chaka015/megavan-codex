---
title: "Docks placeholder sound build"
type: "build"
canon: "Proposed"
summary: "Rough placeholder sound for the docks, from the landing float to the getaway boat: 25 looping sounds in their own sublevel, and 25 event files for guards, lights, cameras and the alarm. Saved in the level."
aliases: ["Docks sound", "Docks ambience", "Placeholder docks sound"]
tags: ["production", "prologue", "docks", "audio"]
fields: {"area": "The docks, from the landing float to the getaway boat", "level": "LVL_MV_Prologue_Docks", "status": "Saved in the level on Dec 24, not in Diversion; waiting for Jordan's notes on the sound", "lead": "Audio Lead", "updated": "2026-12-24"}
related: ["Pier placeholder sound build", "Docks greybox build", "Docks stealth test build", "Sound shot list"]
source: "Thread \"Give the pier and docks placeholder sound\" (Dec 24)"
---

One of the level review's docks fixes, which Jordan approved on Dec 24. On Dec 24 Jordan was sent a recording from the game and chose to keep the sound as a placeholder. Jordan directs the audio, so every sound, level and spot here is still a proposal.

## What plays by itself

| Place | Sounds |
|---|---|
| Everywhere | Rain, and a yard bed: low plant hum, far city, containers landing, a far reversing beep |
| Landing float | Harbour with a foghorn and gulls, water on the float |
| Pac posts 1 and 2, Gate 1 tower | A guard on the spot: boots shifting, kit, a radio with no words |
| Yard | Rain on containers, steel settling, a generator, two crane hums, lamp hum |
| Quay | Ship's hull and thrum, water on the wall, water on the boat |

The third Pac post has no sound, because it is being hidden.

## What the stealth Blueprints play

These never play by themselves. Each file carries its own level and distance, so playing it at a spot is enough. The rules are agreed with the stealth work ([[Docks stealth test build]]) and are proposals too.

| Moment | File, after `SW_TMP_` |
|---|---|
| Guard's radio, every 12 to 25 seconds and when he calls another guard | `Sec_Radio_Squelch` (4) |
| Guard stops to look, is making you out, falls | `Fol_GuardKit_Move` (3), `Sec_Guard_Notice`, `Fol_Body_Drop` |
| Searchlight moves, stops on you, has had you for 3 seconds, dies | `Sec_Searchlight_Sweep` (loop), `_Lock`, `_Alarm`, `_Off` |
| Camera turns, has you, is shot, is zapped | `Sec_Camera_Pan`, `Sec_Camera_Alert`, `Sec_Camera_Break`, `Hack_Device_Kill` |
| A dead guard is found, until the search ends | `Sec_Alarm_Klaxon` (loop) |
| Lu's gate opens | `Door_Gate2_Slide` |

Don't use `Fol_Goblin_Step` (6 files): Tony's guards already make their own footsteps, so these would double them.

## How it's built

- Everything is in `/Game/Megavan/Audio/TMP_Docks/`, saved in the project. That includes the sublevel, `LVL_MV_Prologue_Docks_Sound`. Actors are named `DS_*`.
- `ds_build.py`: `attach()` adds the sublevel to the docks, `keep()` saves the docks level with it, `detach()` and `undo()` take it out. `switch(False)` silences all of it.
- Unreal's own audio only. Every file was made in code for this project, with no recordings, samples or AI-generated audio, so there is nothing to credit.

## Measured in Unreal, Dec 24

- Every sound in reach was playing at each of 12 stops, at most 8 at once. Frame time doesn't change.
- Switched off, it is completely silent.
- Worked out from the files, a guard's radio stands clear of the rain to about 20 m. A guard's sight is 16 m.
- The horn was much quieter than the searchlight alarm in the recording, so it was raised by 6 dB before saving. The louder horn hasn't been played in the level.
- After a reload, all 25 sounds and 25 event files are there with the right settings.

## Gotchas

- The docks level isn't World Partition, so it can't have data layers. Use a sublevel.
- During Play, `EditorAssetLibrary.load_asset` returns nothing. Use `unreal.load_asset`.

## Not done

- The two crane hums sit at the old cranes. They move to the new ones, (35899, 22287) and (20601, 15153), once those are saved in the level.
- Nothing plays the event files in the game yet.

Files: `/mnt/project-files/docks-sound/` (`job/` for the scripts and the full list, `tools/` for the scripts that make the sounds, `results-v2/` for the recording).
