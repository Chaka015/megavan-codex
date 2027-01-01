---
title: "Docks security sound cues build"
type: "build"
canon: "Proposed"
summary: "One Blueprint that gives every security device in the docks its placeholder sound cues, made for the security test level: guards, radio, bodies, worker, alarm clock, camera, lights, Lu's hack. Lists what is still silent."
aliases: ["BP_MV_GB_SoundCues", "GBSoundCues", "Security sound cues", "Bay 5 alarm sound"]
tags: ["production", "prologue", "docks", "audio", "unreal"]
fields: {"area": "Security test level; the real docks next", "level": "LVL_MV_GB_Security", "status": "Saved in the security test level on Dec 29, waiting for Jordan's notes on the sound. Saved in the real docks on Dec 31, for Jordan to review by ear. The package for the 45-second clock is saved there too, but not played yet", "lead": "Audio Lead", "updated": "2026-12-31"}
related: ["Docks placeholder sound build", "Docks security test area", "Demo voices build", "Footsteps and cloth build"]
source: "Jordan's play notes of Dec 29, 2026; thread \"Give the docks their first sound\""
---

Jordan, Dec 29, after playing the security test level: "We're missing a lot of sound effects cues. I think sound is actually more and more becoming needed in these builds." For bay 5: "we need an alarm sound to go off, even just a temp one."

Jordan, Dec 31, after the review: "i think we're broadly there. i'm currently in a repear session with our sfx shot list and i'm making a ton of assets for implementation so we can swap out those sounds and get real stuff in there." Which real sound goes where is on the "Docks swaps" tab of the [[Sound shot list]].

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
| | The same call on an intercom (switch `Intercom` on the worker) | New: a harsh buzz, a high trill, a click and a low open line under both voices, a lower click at the end |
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
- The docks hold two sets of Lu's hack since the generator scene. `PickHack` follows the one Lu is plugged into, through that `BP_MV_GB_Catch`'s own `Ride` and `Tape`, so a new hack set needs those two filled in. Saved Dec 31 with a compile check only; nobody has heard it in Unreal.

## Checked so far
**In Unreal, Dec 29:** all ten bays 23 of 23, the whole hack 13 of 13, loudness 3 of 3, nothing clips. Bay 5 plays 4 sounds at once. Bays 2, 3, 7, 8 and 10 have no loudness reading. Nobody has judged it by ear yet.

**The bay 5 siren works as designed.** It is loud for 5 seconds, then about 10 dB lower for as long as they know where you are. After Enter in bay 5, if nobody sees you, it stops about 8 seconds in: the clock runs out at 5, and 3 seconds later the guards only search. An earlier note here called it broken. That was a mistake in the test, which walked out of the bay after 5 seconds and so stopped the siren itself. The test now stands still. If Jordan finds the low part too quiet, `SirenLow` 0.5 (now 0.3) makes it about 4 dB louder.

Outside Unreal, before that: every device by stand-ins, a bay thrown away in the middle of each loop, and four whole hacks against the hack's real text. A separate audio review gave twelve points, all dealt with. In the files, the bell's first ring is the loudest cue, about 28 dB over the rain (A-weighted), and the guard's open radio stands about 11 dB over it at 10 m.

## The intercom
Jordan replayed bay 4 on Dec 30 and wants the worker to call security on an intercom: he buzzes, it rings for half a second, security answers, he tells them. Five sounds follow the worker's `CallStep`. Nothing plays when the call gets through, because security is talking. Saved in Unreal on Dec 30: buzz, ring, pick-up, line and hang-up came in step, with none of the old phone sounds.

## In the real docks: saved Dec 31
Saved and checked after a reload. Its tests passed; the frame reading and the linked prologue were skipped, because Jordan said that day: "don't worry about sound testing right now. it's broadly working - but that's something i want to review." So no more sound test packages. A listening list for that review went to Jordan the same day (`review/docks-listening-list.md`).

Jordan, Dec 31: "i'd like all the docks work to be in the docks." The order is on [[Moving the docks test work into the docks]]: after the truck entrance, before the other security pieces. `docks/GBSoundCuesDocks.zip` puts one actor, `GB_SoundCues`, in `LVL_MV_Prologue_Docks_Sound` and takes every `BP_MV_GB_Sounds` listener out of `LVL_MV_Prologue_Docks_Stealth`. The looping first set stays.

What is different there:
- **Its own rain is off** (`Beds` empty), because the first set plays it.
- **Five horns** (`AlarmSpots`): over Gate 1, the middle of the first yard, both searchlights and Camera Three. The siren, bell and dead man's horn sound from the nearest, and change when another is 5 m nearer. No place where an alarm can start is more than about 41 m from one.
- **The gate buzzer** sounds at the gate the two guards use, and not when they come round by the quay.
- **Gates 1 and 2** have a sound each, by the facts `Docks.Gate1.Open` and `Docks.Gate2.Open`. No all clear plays after Gate 2. A gate that was open before the level loaded is silent.
- **Seen by a camera or light while the two guards walk out:** the siren sounds again. This changes the test level too, where it was silent.

`SirenLow` stays 0.3 until Jordan answers. It is a number on the actor. Before that, outside Unreal: 104 checks on the logic, plus placing, saving and undoing against stand-ins. A separate audio review found no blocker.

## The 45-second clock: saved in the real docks Dec 31
Jordan's clock of Dec 31 (see [[Demo plan: More guards on the alarm (Dec 24)]]) counts down to calm, not to more guards, so the alarm sounds change with it. `calm/GBCalmSounds.zip` changed only `BP_MV_GB_SoundCues`, so bay 5 of the test level has them too. The new sounds follow the switch `CalmDown`; with it off, the table above still holds. All of this is a proposal:

| The clock says | Sound |
|---|---|
| The guardroom is told | One bell ring and the siren, loud for 5 seconds, then low |
| High alert, up to 15 seconds | The siren, no bell |
| Low alert, 30 seconds | The siren stops, a slow bell runs. A worker's call on its own starts here |
| Seen again | Ring and loud siren again, but no second ring within 8 seconds. A guard who never loses Gabe makes it ring every 15 seconds |
| The two extra guards come in | One buzzer at their gate, once the ring is over |
| The alarm follows Gabe through Lu's gate | A fast bell for 10 seconds, no buzzer |
| Normal | The bell stops, two soft tones |
| A guard is stopped before his call, or only shouts to a friend | Nothing, because the guardroom never knew |

Checked outside Unreal only: 121 checks on the logic against the clock's real text, and the new docks test played through against stand-ins (13 of 13). A separate audio review gave six points, all dealt with. It went in with a compile and a save check only, so nobody has heard these sounds follow the clock in Unreal yet.

Files: `/mnt/project-files/docks-sound/security/`: `GBSoundCues.zip` (what is saved), `docks/` (for the real docks), `calm/` (for the 45-second clock), `intercom/`, `results/`, `security-sound-sketch.mp4` (76 seconds with captions, mixed outside Unreal) and `source/`.
