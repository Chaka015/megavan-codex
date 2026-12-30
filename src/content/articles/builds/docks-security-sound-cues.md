---
title: "Docks security sound cues build"
type: "build"
canon: "Proposed"
summary: "One Blueprint that gives every security device in the docks its placeholder sound cues, made for the security test level: guards, radio, bodies, worker, alarm clock, camera, lights, Lu's hack. Lists what is still silent."
aliases: ["BP_MV_GB_SoundCues", "GBSoundCues", "Security sound cues", "Bay 5 alarm sound"]
tags: ["production", "prologue", "docks", "audio", "unreal"]
fields: {"area": "Grey test level only", "level": "LVL_MV_GB_Security", "status": "Saved in the security test level on Dec 29, waiting for Jordan to hear it. Not in the docks: that needs Jordan's yes after hearing it", "lead": "Audio Lead", "updated": "2026-12-30"}
related: ["Docks placeholder sound build", "Docks security test area", "Demo voices build", "Footsteps and cloth build"]
source: "Jordan's play notes of Dec 29, 2026; thread \"Give the docks their first sound\""
---

Jordan, Dec 29, after playing the security test level: "We're missing a lot of sound effects cues. I think sound is actually more and more becoming needed in these builds." For bay 5: "we need an alarm sound to go off, even just a temp one."

It is saved in `LVL_MV_GB_Security` since Dec 29. Every sound and level below is a proposal for Jordan to judge.

## What each moment gets

"New" is a sound made for this package. The rest were in the project already.

| Bay | Moment | Sound |
|---|---|---|
| All | The yard | Rain and the docks bed, at their docks level |
| 1, 2, 9 | Enter, "a loud shot" | New: a dull bang that stands for a shot |
| Guards | Is making you out | Two rising plucks |
| | Has seen you and shouts | New: the same figure, going higher |
| | Heard something or was sent | New: one muted note and his coat |
| | Shouts to a friend | New: a high double call |
| | On the radio | New: opens, hisses while he talks, then "sent", or "cut off" if you take him down in time |
| | Is sure of you; gives up | Two deep notes; the plucks walking down |
| | Brings his gun up (bay 9) | New: leather and metal. He waits a second before he fires |
| 3 | Finds somebody on the floor | New. A dead man also starts the horn |
| | Killed on the floor | New |
| 4 | Worker saw the gun; on the phone; told them; stopped | New: a dropped crate, dialling and ringing, a hang-up, a dangling handset |
| | The same call on an intercom (switch `Intercom` on the worker) | New, waiting to run: a harsh buzz, a high trill, a click and a low open line under both voices, a lower click at the end |
| 5 | Alarm called in | A bell rings and a new two-note siren starts, loud for 5 seconds, then low |
| | The clock | A slow bell, then a fast one in the last 10 seconds. It stops when the clock stops |
| | Two more guards; all clear | A gate buzzer; two soft tones |
| 6 | Camera notices; has you; lost you | Beep; new: four sharp tones; new: two falling tones |
| | Being zapped, while you hold the key | New |
| 7 | Searchlight stops on you, calls it in, loses you, back to its sweep | The last is new |
| 8 | Lu's hack, "Grab the code" | New: it fits, it doesn't fit, let go, a tick as the guard's bar passes half. The rest from Dec 25 |
| 10 | Boss light: hum, notices, has you, searches, its switch, off | All new |

## Still silent
- Footsteps in this level: they come from [[Footsteps and cloth build]].
- The takedown itself, and holding the key to kill.
- Clipping on, while the key is held.
- Hits on you. Shots are Tony's pistol.

## How it works
- `BP_MV_GB_SoundCues` does what `BP_MV_GB_Sounds` and `BP_MV_GB_MoreSounds` did, plus the new cues. **Never put it in a level that has those two**, or everything sounds twice.
- One actor, in the main level. Bays are loaded and thrown away as you walk, so it looks for people and devices three times a second and stops a loop when its owner is gone.
- It only reads the other Blueprints. Anything below z -3000 is a test dummy and stays silent, and so is a guard who is asleep.
- `Heard` on the actor lists what has been asked to play.
- `BP_MV_GB_MoreSounds` was made for the old hack. After "Grab the code" it reads things that no longer mean anything, so don't use it.
- Dead man's horn and siren never sound together. The horn wins.

## Checked so far
**In Unreal, Dec 29:** all ten bays 23 of 23, the whole hack 13 of 13, loudness 3 of 3, nothing clips. Bay 5 plays 4 sounds at once. Bays 2, 3, 7, 8 and 10 have no loudness reading. Nobody has judged it by ear yet.

**The bay 5 siren works as designed.** It is loud for 5 seconds, then about 10 dB lower for as long as they know where you are. After Enter in bay 5, if nobody sees you, it stops about 8 seconds in: the clock runs out at 5, and 3 seconds later the guards only search. An earlier note here called it broken. That was a mistake in the test, which walked out of the bay after 5 seconds and so stopped the siren itself. The test now stands still. If Jordan finds the low part too quiet, `SirenLow` 0.5 (now 0.3) makes it about 4 dB louder.

Outside Unreal, before that: every device by stand-ins, a bay thrown away in the middle of each loop, and four whole hacks against the hack's real text. A separate audio review gave twelve points, all dealt with. In the files, the bell's first ring is the loudest cue, about 28 dB over the rain (A-weighted), and the guard's open radio stands about 11 dB over it at 10 m.

## The intercom, waiting to run
Jordan replayed bay 4 on Dec 30 and wants the worker to call security on an intercom: he buzzes, it rings for half a second, security answers, he tells them. `GBIntercomSounds.zip` adds five sounds and makes `BP_MV_GB_SoundCues` follow the worker's `CallStep`. Nothing plays when the call gets through, because security is talking. Tested outside Unreal only.

## Before the docks
Needs Jordan's yes, then two changes: use `Doors[0]` for the gate buzzer and none while `Ahead` is true, and give it Gates 1 and 2 as facts ([[Docks placeholder sound build]]). The two older sound Blueprints come out at the same time.

Files: `/mnt/project-files/docks-sound/security/`: `GBSoundCues.zip` (what is saved), `intercom/`, `results/`, `security-sound-sketch.mp4` (76 seconds with captions, mixed outside Unreal) and `source/`.
