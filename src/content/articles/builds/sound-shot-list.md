---
title: "Sound shot list"
type: "build"
canon: "Proposed"
summary: "The list of every sound to collect for the prologue: 320 sounds in a Google Sheet, with priorities, variations, collecting sessions, proposed Wwise event names and licence tracking."
aliases: ["Audio asset list", "Sound list", "Audio shot list"]
tags: ["production", "audio", "wwise"]
fields: {"area": "Audio (whole prologue)", "status": "Jordan is making the sounds (Dec 31)", "lead": "Audio Lead", "updated": "2026-12-31"}
related: ["Wwise integration build", "Demo plan: Beat map"]
source: "Drafted Dec 21, 2026 by the Audio Lead from the prologue scenes, beat map, gameplay design and level builds"
source_url: "https://docs.google.com/spreadsheets/d/1slhXCP20y_JCUUqD9oB2kE1eU2ysV0BBGbLpkq3Mdnk/edit"
decisions: [{"date": "2026-12-21", "text": "The sound shot list lives in a Google Sheet (7:54 PM PT).", "quote": "build that in a sheet in google. that's the best place for a worksheet."}, {"date": "2026-12-21", "text": "Build a longer audio asset list for a deeper dive on collecting; Jordan pulls the sounds later (7:51 PM PT).", "quote": "i'd like a longer shot list for a deeper dive on the audio collecting."}]
---
## Where it is
The working list is a Google Sheet: [Megavan: Sound shot list](https://docs.google.com/spreadsheets/d/1slhXCP20y_JCUUqD9oB2kE1eU2ysV0BBGbLpkq3Mdnk/edit). Edit the list there, not here.

- **Shot list:** one row per sound, with what to capture, priority, status, collecting session, variations, length, channels, where it plays, a proposed Wwise event, source and licence.
- **Docks swaps** (added Dec 31): 81 placeholder sounds that play in the docks or the boss light's test level, each with the shot list row that replaces it, a file name, loop or one-shot, and the placeholder's length. 30 have a row, 20 have a close one and 31 have none yet. File names for sounds without their own row are proposed.
- **Progress:** counts by collecting session and by category. They update as statuses change.
- **Collecting guide:** how to read the list, file rules, sessions, and which free sources can be used.

## What it covers (Dec 21)
320 sounds, about 2,380 finished variations: 113 Core (work in the build today or play nearly all the time), 168 Prologue (a scripted scene or planned system needs them), 39 Extra depth.

Dialogue and barks are left out because the scripts are unreviewed drafts. Only efforts and breaths are listed.

## Rules
- WAV, 48 kHz, 24-bit. Mono for anything with a position in the world.
- Files are named after the event without `Play_`, plus a number: `Fol_Step_Wood_Walk_01.wav`.
- Every sound gets its source and licence in the sheet before it goes into Wwise. CC-BY credits also go on [[Asset credits]].
- Usable free sources: own recordings, Freesound CC0 and CC-BY, and the [Sonniss GDC bundles](https://sonniss.com/gdc-bundle-license/). Not usable: Freesound CC-BY-NC and the BBC archive's free licence, which bar commercial use.

## Open
- Jordan's review of the priorities and the event names.
- Shoes for Wren and Lu, and whether the dwarf heavy wears armour, change those rows.
