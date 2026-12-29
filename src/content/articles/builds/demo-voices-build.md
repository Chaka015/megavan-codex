---
title: "Demo voices build"
type: "build"
canon: "Proposed"
summary: "One actor of ours, BP_MV_GB_Voices, that plays the recorded voices in the demo: story lines, guard and worker barks, and the rough films. Works in the docks, the docks test copy and the linked prologue since Dec 28."
aliases: ["BP_MV_GB_Voices", "DemoVoices", "Voices in the demo", "Guard barks build"]
tags: ["production", "audio", "wwise", "voice", "docks", "unreal"]
fields: {"area": "Audio (voice)", "level": "LVL_MV_GB_DocksGoals, LVL_MV_Prologue_Docks, and the linked prologue", "status": "Saved and playing in the demo, Dec 28. All 737 lines are recorded and in Unreal, and the talk on the quiet walk and the last run plays", "lead": "Audio Lead", "updated": "2026-12-28"}
related: ["Voice line pipeline build", "Declan's pitch voices build", "Prologue link: pier to boat in one Play"]
source: "Claude's build of Dec 28, 2026, after Jordan's playthrough notes"
unreal: {"assets": ["/Game/Megavan/Audio/DemoVoices/BP_MV_GB_Voices"], "notes": "Saved in Unreal since Dec 28. Not in Diversion."}
---
## Why
Jordan, Dec 28, playing the demo: "why can't I hear any VO?" The pier recordings were in Wwise, but no demo level played them. Only the voiced copy of Declan's pitch did.

## What you hear today
Checked on Dec 28, late evening. All 737 recordings on the list are in Unreal, and none is missing.

| Where | Heard | Still silent |
|---|---|---|
| Linked prologue, key 1 | The late news, the opening of Declan's pitch, the questions you pick | Nothing known |
| Linked prologue, key 2, the pier walk | Every line of the walk that has a recording | |
| The docks, `LVL_MV_Prologue_Docks` | Guards, orc workers, and the crew's short reactions | The crew's talk on the walk in and at Gate 1 isn't on a chart there yet |
| Docks test copy, `LVL_MV_GB_DocksGoals` | The walk in, the truck lot, the Gate 1 cutscene and both ways through the gate, plus guards, orc workers and the crew's short reactions | Nothing known |
| Linked prologue, key 5 | Ray's scene, his quiet walk to the truck, the truck | |
| Linked prologue, key 6, the last run | The crew and Ray on the way to the boat | |

**Declan's pitch goes quiet after about 28 seconds on purpose.** The opening has ten lines, 27.6 s with their pauses, and the recording of the run holds 27.9 s of talk. Then the game waits for the player: hold E (L1), point at a question and let go.

## How it works
`BP_MV_GB_Voices` is the one place that starts a spoken line. There is one in each level; the prologue link makes one in levels without.

- **Story lines.** The level's subtitles (`BP_PW_Subtitles`) stay in charge and untouched. Ten times a second the voices read the words they have up, and play the recording with the same words. The mission charts don't change. If a line is reworded, its old recording no longer matches and stays silent until it is redone.
- **Where the sound comes from.** Gabe, Wren and Lu speak from their own bodies. More than 8 m from the camera, they are heard in the ear, as on a radio.
- **Guards and orc workers.** It watches `State` on `BP_MV_GB_Patrol` and `BP_MV_GB_Worker` and picks the least used bark for that moment. Goblins, dwarves and the first guard in the truck lot each have their own set. Chatter waits while the story talks.
- **Crew reactions.** A takedown, a kill, somebody down or helped up, a gun pointed at a worker, a searchlight, an order from the wheel. Each has subtitles too. A level without `BP_PW_Subtitles` gets one set during Play, the first time it is needed, and never a second.
- **Words over heads.** It writes the bark to `Line`, `LineId` and `LineUntil` on the guard or worker, recorded or not, and the debug text shows it.
- **Films.** The late news, the meeting outside the pub and the rough docks films start each line at a set time. Ray's scene and the truck work the same way: their lines sit in Level Sequences (`GT2_*_Edit`, `CTN_*_Edit`) and never reach the subtitles.
- **The run from the truck to the boat** (22 lines of [[The headlights]]). A chart of its own, `MC_GB_LastRunTalk`, in `LVL_MV_GB_LastRun`. It only listens to the facts `MC_GB_LastRun` sets, and one person talks at a time.
- **Ray's quiet walk** (27 lines of [[The quiet walk]]). A chart of its own, `MC_GB_QuietWalkTalk`, in `LVL_MV_GB_RayScene`. Tony's `BP_ChartDialogue` shows chart lines in that level, so ours sit in nine Level Sequences that hold only subtitles, no camera (`QUI_*_Edit`). The voices start from the sequence's name but come from the people's own bodies. Jogging misses the part about colleagues, which the script marks as the one to trim; sprinting should leave only the first two parts (simulated only).
- **Refused orders.** "Move there" with no ground under the aim is refused by the game, and Wren and Lu then say nothing, because no recorded line fits.

## Which lines have a moment
A line needs a recording and something that triggers it. Counted Dec 28 from the scripts, the charts' data and the films:

- **Docks, landing to getaway:** 462 lines are on the recording list, and 145 of them have no moment yet. The crew's reactions, the last run and Ray's quiet walk count as in.
- **The biggest groups:** barks that need a system or a rule (62), riding the cameras (38, waits for Lu's new hack) and the late news under the pitch (14).

## Gotchas
- **The same words twice.** Matching is by words, so when one person says the same thing in two scenes, only one take can be the match. "LU: Gabriel." belongs to the walk in; the one outside the pub is started by its film.
- **A Blueprint can't call `ShowLine` or `HideLine`** on a line presenter: Mission Charts declares them without `BlueprintCallable`. Standing in front of the subtitles therefore doesn't work. Reading their lists `Ids`, `Lines` and `EndsAt` does.
- `BP_PW_Subtitles` refuses to start if another presenter came first.
- `LVL_MV_Prologue_Docks` has no `BP_PW_Subtitles`, because no chart there says a story line. The first test case fails there for that reason only.
- On the pier walk, Wren, Lu and Declan are figures of their own (`BP_Megavan_NPC_*`), not crew. The first version didn't know that and played their lines at the camera. Fixed on Dec 28: they now speak from their own figures when they are within 8 m.
- Never put a Wwise event track on Tony's Voice component. Post the event on the actor.
- `ANC_NWS_004` was redone on Dec 28 with its new words. `DEC_OTR_071` still says "Next-generation" where the script says "Next-gen"; a new take is recorded and waits outside Wwise for the scene.
- After new recordings, run `m.lines()` in `make_voices.py`. It reads Wwise's own assets and lists what is missing.
- Two pier lines run longer than their box on the chart: `LU_WTC_006` by 0.8 s and `TON_WTC_001` by 0.5 s. A line with under 1.2 s left is allowed to finish.

## Stand-in voices
Nine docks characters had no picked voice. Claude chose stand-ins from their species, and Jordan hasn't approved them: Ray, an older and a young orc worker, the dwarf guard, the human guard, Duff, the pilot, the reporter and the skipper. Duff's people aren't settled on the Codex, so the stand-in is a human voice for now.

## Tests
Dec 28 in Unreal: the docks test copy 10 of 10, the real docks 9 of 10 (the missing subtitles above), the linked prologue 63 of 63, and the docks' own tests as before. Wwise's own output was recorded and measured: each test line is heard, about 12 dB quieter at 25 m than at 1 m. No measurable frame cost. The crew's reactions, later that day: 25 of 25 in both docks levels, and the linked prologue 63 of 63 again.

With the last run and the quiet walk in: voices 12 of 12, the last run's talk 8 of 8 each way, the quiet walk 9 of 9, 10 of 10 and 10 of 10 (straight, slow, into the lane), all seven docks tests, the docks copy 21 of 21 and 28 of 28, and the linked prologue 63 of 63. The docks copy's test jumps past the long talk on the road, so 17 of its lines (`WRN_WLK_008` to `WRN_WLK_005`) and the reminder `WRN_GT1_021` have only been matched by their words, not heard in play. Nobody has judged how the 251 newest recordings sound.

**In 5.9, Python reads a Level Sequence Actor's player as `sequence_player`.** `get_sequence_player()` doesn't exist.

## Open
- `LU_CTN_002` isn't recorded, because it says the island's name, which isn't settled.
- **Declan's pitch still has the old recordings for six lines Jordan reworded on Dec 28:** `GAB_OTR_004`, `DEC_OTR_005`, `GAB_OTR_011`, `DEC_OTR_011`, `DEC_OTR_020` and `GAB_OTR_030`. The scene is timed to its recordings, so new takes go in together with it: see [[Declan's pitch voices build]].
- Files: `/mnt/project-files/demo-voices/` (packages, `source/`, `record/` with the recording list, `results/`).
