---
title: "Docks placeholder sound build"
type: "build"
canon: "Proposed"
summary: "Rough placeholder sound for the docks, from the landing float to the getaway boat: 25 looping sounds in their own sublevel, and 25 event files for guards, lights, cameras and the alarm. Saved in the level. A second set of 29 sounds fills the gaps in the warnings and Lu's hack, for test levels only."
aliases: ["Docks sound", "Docks ambience", "Placeholder docks sound"]
tags: ["production", "prologue", "docks", "audio"]
fields: {"area": "The docks, from the landing float to the getaway boat", "level": "LVL_MV_Prologue_Docks", "status": "Saved in the level on Dec 24, not in Diversion; waiting for Jordan's notes on the sound. The second set (Dec 25) is saved in two test levels, not in the docks", "lead": "Audio Lead", "updated": "2026-12-25"}
related: ["Pier placeholder sound build", "Docks greybox build", "Docks stealth test build", "Sound shot list"]
source: "Thread \"Give the pier and docks placeholder sound\" (Dec 24); thread \"Give the docks their first sound\" (Dec 25)"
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

Don't use `Fol_Goblin_Step` (6 files): Tony's guards already make their own footsteps, so these would double them. Since Dec 28 the plan is to replace those with Wwise steps for everybody: [[Footsteps and cloth build]].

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
- The two crane hums moved to the new cranes, (35899, 22287) and (20601, 15153), on Dec 24, and everything still checks out after a reload.

## Gotchas

- The docks level isn't World Partition, so it can't have data layers. Use a sublevel.
- During Play, `EditorAssetLibrary.load_asset` returns nothing. Use `unreal.load_asset`.

## The second set, Dec 25

**Newer, Dec 29:** [[Docks security sound cues build]] replaces both sound Blueprints below with one, for the security test level. `BP_MV_GB_MoreSounds` no longer fits Lu's new hack.

The event files above are played in the docks by `BP_MV_GB_Sounds`, saved on Dec 24. What stayed silent was a guard being sure of you, the end of a search, the clock to more guards, the worker's phone and all of Lu's hack. Twenty-nine more sounds fill those gaps. They are proposals, saved in two test levels only. Nobody has judged them by ear.

| Moment | File, after `SW_TMP_` |
|---|---|
| A guard is sure of you; gives up and goes back | `Sec_Guard_Sure`, `Sec_Guard_GiveUp` |
| The searchlight had you and lost you | `Sec_Searchlight_Lost` |
| The alarm is called in, the clock runs, its last 10 seconds | `Sec_Report_Ring`, `Sec_Count_Slow` (loop), `Sec_Count_Fast` (loop) |
| The two extra guards come in; the alarm is over | `Sec_Gate_Buzzer`, `Sec_All_Clear` |
| A worker on the phone, no words. Stops if he is stopped | `Sec_Worker_Call` |
| Gate 1 opens, Gate 2 falls | `Door_Gate1_Open`, `Door_Gate2_Fall` |
| Lu clips on, looks through a camera, changes camera, unplugs | `Hack_Clip_On`, `_Camera_Bed` (loop), `_Tape_Loss` (loop), `_Camera_Cut`, `_Unplug` |
| The panel's pulse, the cyberjump, inside, backing out | `Hack_Pulse`, `_Cyberjump`, `_Panel_Bed` (loop), `_Back_Out` |
| Catch, junk, nothing there, turn, press in, complete | `Hack_Catch`, `_Junk`, `_Miss`, `_Turn`, `_Press`, `_Complete` |
| A guard is close to Lu's body | `Hack_Guard_Near`, every 1.5 seconds |
| A wrong press nobody heard; one that brings a guard | `Hack_Clunk_Small`, `Hack_Gate_Clunk` (in the yard, at the gate) |

How it works:

- `BP_MV_GB_MoreSounds`, one per level, stands at the light tower. It only reads the other stealth Blueprints and sets nothing in them. `BP_MV_GB_Sounds` stays as it is.
- Lu's sounds are flat and only play while the player looks through Lu's view. The yard is heard from the camera.
- The slow bell waits for the ring to end, and stays quiet while a dead guard's horn sounds. The horn is only ever for a dead guard.
- Test levels: `LVL_MV_GB_SoundAlarm` (from `LVL_MV_GB_MoreGuards`) and `LVL_MV_GB_SoundHack` (from `LVL_MV_GB_Catch`). It needs `FreeClunks` from the `GBSmall_test` package.
- Checked in Unreal on Dec 25: all 9 alarm sounds and 14 hack sounds asked for played, at most 9 voices at once, under 0.2 ms.
- The alarm bell has to be the loudest warning, apart from a dead guard's horn. In the first run the guard's "sure of you" was about 11 dB louder than the bell, so a small package (`GBSoundBalance.zip`) turned the bells up and that sound down. Measured again in Unreal and saved on Dec 25, the bell leads by 2.4 dB.
- No gun sound and no footsteps were added. Tony's guards bring both.

For the docks, both points are in the package on [[Docks security sound cues build]] (Dec 31, not run yet):

- Gates 1 and 2 are given to it as `FactNames` (`Docks.Gate1.Open`, `Docks.Gate2.Open`), `FactSounds` and `FactSpots`. Set `QuietFact` to `Docks.Gate2.Open`, so no all clear plays over the last scene.
- Use the docks version of `BP_MV_GB_MoreGuards`: play the gate buzzer at `Doors[0]`, not `DoorSpots[0]`, and no buzzer while `Ahead` is true. There, `Dead` is also true when the alarm is carried through Lu's gate, with no horn.

For Jordan to judge:

- When a guard is sure of you, `BP_MV_GB_Sounds` plays a radio click at the same moment, and the new sound, turned down under the alarm bell, may be hard to hear beneath it, most of all on small speakers. Delaying the click by a second would fix it.
- The slow bell strikes about 23 times in 45 seconds. It could drop in level after the first few.
- "Sure of you" uses the same two notes as "is making you out", only deeper.

Files: `/mnt/project-files/docks-sound/more/`: `GBMoreSounds.zip` (the Unreal package), `docks-sound-sketch.mp4` (one minute over docks pictures and the hack film) and `source/`.

Files: `/mnt/project-files/docks-sound/` (`job/` for the scripts and the full list, `tools/` for the scripts that make the sounds, `results-v2/` for the recording).
