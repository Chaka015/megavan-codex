---
title: "Demo voices build"
type: "build"
canon: "Proposed"
summary: "One actor of ours, BP_MV_GB_Voices, that plays the recorded voices in the demo: story lines, guard and worker barks, and the rough films. Built and checked outside Unreal; not run in Unreal yet."
aliases: ["BP_MV_GB_Voices", "DemoVoices", "Voices in the demo", "Guard barks build"]
tags: ["production", "audio", "wwise", "voice", "docks", "unreal"]
fields: {"area": "Audio (voice)", "level": "LVL_MV_GB_DocksGoals, LVL_MV_Prologue_Docks, and the linked prologue", "status": "Waiting for its first run in Unreal", "lead": "Audio Lead", "updated": "2026-12-28"}
related: ["Voice line pipeline build", "Declan's pitch voices build", "Prologue link: pier to boat in one Play"]
source: "Claude's build of Dec 28, 2026, after Jordan's playthrough notes"
unreal: {"assets": ["/Game/Megavan/Audio/DemoVoices/BP_MV_GB_Voices"], "notes": "Made by DemoVoices.zip. Not in Unreal or Diversion yet."}
---
## Why
Jordan, Dec 28, playing the demo: "why can't I hear any VO?" The pier recordings were in Wwise, but no demo level played them. Only the voiced copy of Declan's pitch did.

## How it works
`BP_MV_GB_Voices` is the one place that starts a spoken line. There is one in each level.

- **Story lines.** It stands in front of the level's subtitles (`BP_PW_Subtitles`), passes each line on unchanged, and plays the recording with the same words. The mission charts don't change. If a line is reworded, its old recording no longer matches and stays silent until it is redone.
- **Where the sound comes from.** Gabe, Wren and Lu speak from their own bodies. More than 8 m from the camera, they are heard in the ear, as on a radio.
- **Guards and orc workers.** It watches `State` on `BP_MV_GB_Patrol` and `BP_MV_GB_Worker` and picks the least used bark for that moment. Goblins, dwarves and the first guard in the truck lot each have their own set. Chatter waits while the story talks.
- **Words over heads.** It writes the bark to `Line`, `LineId` and `LineUntil` on the guard or worker, recorded or not, and the debug text shows it.
- **Films.** The late news, the meeting outside the pub and the rough docks films start each line at a set time.

## Which lines have a moment
A line needs a recording and something that triggers it. Counted Dec 28 from the scripts, the charts' data and the films:

| Scenes | Lines | Have a trigger |
|---|---|---|
| Docks, landing to getaway | 447 | 220 |
| Pier, without Declan's pitch | 96 | 79 |

Without a trigger so far: riding the cameras (38), Ray's quiet walk (27), 109 of the docks run barks (crew orders, hacks, takedowns, crew down, the split, reinforcements), and 22 of the headlights lines, which may be choices or alternatives.

## Gotchas
- `BP_PW_Subtitles` refuses to start if another presenter came first. So the voices wait until it is there, then step in front.
- Never put a Wwise event track on Tony's Voice component. Post the event on the actor.
- `ANC_NWS_004` was recorded before its words changed. It stays silent until it is redone.
- After new recordings, run `m.lines()` in `make_voices.py`. It reads Wwise's own assets and lists what is missing.
- Two pier lines run longer than their box on the chart: `LU_WTC_006` by 0.8 s and `TON_WTC_001` by 0.5 s. A line with under 1.2 s left is allowed to finish.

## Stand-in voices
Nine docks characters had no picked voice. Claude chose stand-ins from their species, and Jordan hasn't approved them: Ray, an older and a young orc worker, the dwarf guard, the human guard, Duff, the pilot, the reporter and the skipper. Duff's people aren't settled on the Codex, so the stand-in is a human voice for now.

## Open
- `LU_CTN_002` isn't recorded, because it says the island's name, which isn't settled.
