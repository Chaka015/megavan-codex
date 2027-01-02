---
title: "Demo voices build"
type: "build"
canon: "Proposed"
summary: "One actor of ours, BP_MV_GB_Voices, that plays the recorded voices in the demo: story lines, guard and worker barks, and the rough films. In the docks since Dec 28; since Jan 1 with Jordan's new lines, the generator's guards, Ray's walk and the run to the boat."
aliases: ["BP_MV_GB_Voices", "DemoVoices", "Voices in the demo", "Guard barks build"]
tags: ["production", "audio", "wwise", "voice", "docks", "unreal"]
fields: {"area": "Audio (voice)", "level": "LVL_MV_GB_DocksGoals, LVL_MV_Prologue_Docks, and the linked prologue", "status": "Saved, playing in the demo and in Diversion (commit 134). 809 recordings are in Unreal; three new lines for Tony's scenes wait for their takes", "lead": "Audio Lead", "updated": "2027-01-02"}
related: ["Voice line pipeline build", "Declan's pitch voices build", "Prologue link: pier to boat in one Play"]
source: "Claude's build of Dec 28, 2026, after Jordan's playthrough notes"
unreal: {"assets": ["/Game/Megavan/Audio/DemoVoices/BP_MV_GB_Voices"], "notes": "In Diversion since commit 134 (Jan 2, 2027)."}
---
## Why
Jordan, Dec 28, playing the demo: "why can't I hear any VO?" The pier recordings were in Wwise, but no demo level played them. Only the voiced copy of Declan's pitch did.

## What you hear today
Checked on Dec 28, Lu's box on Dec 29, and the real docks again on Jan 1 with the new lines. 809 recordings are in Unreal. Three lines aren't: `CAR_NWS_001`, `DEC_OUT_006` and `LU_OUT_005`, new lines for Tony's scenes whose takes Jordan is choosing.

| Where | Heard | Still silent |
|---|---|---|
| Linked prologue, key 1 | The late news, the opening of Declan's pitch, the questions you pick | Nothing known |
| Linked prologue, key 2, the pier walk | Every line of the walk that has a recording | |
| The docks, `LVL_MV_Prologue_Docks` | The whole story from the walk in to the boat: Gate 1, the generator (crew, guards, workers), Ray's scene, his walk to the trucks, the truck, the headlights, the run and the getaway. Also guards, orc workers, the crew's short reactions and Lu's camera box (warp key 8) | Nothing known |
| Docks test copy, `LVL_MV_GB_DocksGoals` | The walk in, the truck lot, the Gate 1 cutscene and both ways through the gate, plus guards, orc workers and the crew's short reactions | Nothing known |
| Linked prologue, key 5 | Ray's scene, his quiet walk to the truck, the truck | |
| Linked prologue, key 6, the last run | The crew and Ray on the way to the boat | |

**Declan's pitch goes quiet after about 28 seconds on purpose.** The opening has ten lines, 27.6 s with their pauses, and the recording of the run holds 27.9 s of talk. Then the game waits for the player: hold E (L1), point at a question and let go.

## How it works
`BP_MV_GB_Voices` is the one place that starts a spoken line. There is one in each level; the prologue link makes one in levels without.

- **Story lines.** The level's subtitles (`BP_PW_Subtitles`) stay in charge and untouched. Ten times a second the voices read the words they have up, and play the recording with the same words. The mission charts don't change. When a line is reworded, its old and its new words both lead to the newest recording, so it is heard whichever version a scene still shows.
- **Where the sound comes from.** Gabe, Wren and Lu speak from their own bodies. More than 8 m from the camera, they are heard in the ear, as on a radio.
- **Guards and orc workers.** It watches `State` on `BP_MV_GB_Patrol` and `BP_MV_GB_Worker` and picks the least used bark for that moment. Goblins, dwarves and the first guard in the truck lot each have their own set. Chatter waits while the story talks.
- **Crew reactions.** A takedown, a kill, somebody down or helped up, a gun pointed at a worker, a searchlight, an order from the wheel. Each has subtitles too. A level without `BP_PW_Subtitles` gets one set during Play, the first time it is needed, and never a second.
- **Words over heads.** It writes the bark to `Line`, `LineId` and `LineUntil` on the guard or worker, recorded or not, and the debug text shows it.
- **Lu's camera box** (35 of the 38 lines of [[Riding the cameras]], Dec 29). It only reads `BP_MV_GB_Ride` and `BP_MV_GB_Catch`: walking up, plugging in, a wrong piece, the first one that fits, a guard near Lu's body, swapping to Gabe or Wren, being pulled off, the gate opening, walking through. Most play once. Three stay silent because the new hack has no second camera to look for and no tones: `LU_RID_005`, `LU_RID_009` and `LU_RID_013`.
- **Guards who shout first** (Dec 29). With `CallsFirst` on, a guard's lines follow `Step` on `BP_MV_GB_Patrol`: 1 shouts at you, 2 comes closer, 3 shouts to guards near him ("Intruders on the quay!", goblins also "Got one! Got one! Somebody come!"), 4 is on the radio. A guard who was called says "Where? Show me." or "How many?". It finds him by the words "another guard shouted" in `Why`. With `CallsFirst` off, nothing changed.
- **The worker's intercom call** (Dec 30, played in the security test level: every line comes at its step). With `Intercom` on, a worker's call follows `CallStep` on `BP_MV_GB_Worker`: security answers (3), he tells them (4), security confirms (5), or asks into the silence when he was stopped (6). Security speaks from the intercom itself. His last line and Lu's wait until the line is closed. Nine recordings were added for it, one new stand-in voice among them, which makes 746 in all.
- **Films.** The late news, the meeting outside the pub and the rough docks films start each line at a set time. Ray's scene and the truck work the same way: their lines sit in Level Sequences (`GT2_*_Edit`, `CTN_*_Edit`) and never reach the subtitles.
- **The run from the truck to the boat** (22 lines of [[The headlights]]). A chart of its own, `MC_GB_LastRunTalk`, in `LVL_MV_GB_LastRun`. It only listens to the facts `MC_GB_LastRun` sets, and one person talks at a time.
- **Ray's quiet walk** (27 lines of [[The quiet walk]]). A chart of its own, `MC_GB_QuietWalkTalk`, in `LVL_MV_GB_RayScene`. Tony's `BP_ChartDialogue` shows chart lines in that level, so ours sit in nine Level Sequences that hold only subtitles, no camera (`QUI_*_Edit`). The voices start from the sequence's name but come from the people's own bodies. Jogging misses the part about colleagues, which the script marks as the one to trim; sprinting should leave only the first two parts (simulated only).
- **The dead generator** (Jan 1). It reads `BP_MV_GB_Generator`: as the lights go out and afterwards, the guards and workers talk about it round the machine, and the dwarf mutters by the cooler before. They stop if one of them is on alert. On the far side Gabe and Lu say their two words.
- **Ray's walk and the run in the real docks** (Jan 1). The two charts above also run in `LVL_MV_Prologue_Docks`, from `LVL_MV_GB_DocksMission`. Ray's walk starts a second after the gate scene, is over for good when the truck's scene starts, and says nothing when you start at the last run.
- **Words during cutscenes** (Jan 1). Under Tony's subtitle rule of commit 131 a film shows only words spoken within 10 m of its camera. One fixed point in the docks, `DG_Voice`, speaks for the whole story chart, so the Gate 1 and generator cutscenes lost their words. The voices now tie every point with the tag `Voice.Near` to the player's camera. "Stay down." stays hidden in the film on purpose.
- **Refused orders.** "Move there" with no ground under the aim is refused by the game, and Wren and Lu then say nothing, because no recorded line fits.

## Which lines have a moment
A line needs a recording and something that triggers it. Counted Dec 28 from the scripts, the charts' data and the films:

- **Docks, landing to getaway:** 462 lines are on the recording list, and 110 of them have no moment yet: 145 on Dec 28, less the 35 at Lu's camera box.
- **The biggest groups:** barks that need a system or a rule (62, two of them now said by a called guard where `CallsFirst` is on) and the late news under the pitch (14).

## Gotchas
- **A choice by number must start at 0.** The editor refuses a `select int` whose first option is 1, so `Guards` has an empty option 0.
- **The same words twice.** Matching is by words, so when one person says the same thing in two scenes, only one take can be the match. "LU: Gabriel." belongs to the walk in; the one outside the pub is started by its film.
- **A Blueprint can't call `ShowLine` or `HideLine`** on a line presenter: Mission Charts declares them without `BlueprintCallable`. Standing in front of the subtitles therefore doesn't work. Reading their lists `Ids`, `Lines` and `EndsAt` does.
- `BP_PW_Subtitles` refuses to start if another presenter came first.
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

Dec 29: guards who shout first, 16 of 16 lines match their step (yard level). Lu's box: all 35 lines play, and four goes in the real docks, one of them a whole hack to the walk through the gate, had them at the right moments. The lines after taking down the guard near Lu (`GAB_RID_005`, `WRN_RID_003`, `LU_RID_019`) haven't been reached in play yet.

Jan 1, real docks, after Jordan's new lines went in: played in parts from the landing to the getaway. No line was missing or refused, and every scene's lines came one after the other at their times. The 12 Gate 1 lines and the generator cutscene's lines show their words again. Read from the log and pictures; nobody has judged the new takes by ear.

**In 5.9, Python reads a Level Sequence Actor's player as `sequence_player`.** `get_sequence_player()` doesn't exist.

## Open
- **Declan's pitch keeps its old takes.** Seven lines reworded on Dec 28 (`GAB_OTR_004`, `DEC_OTR_005`, `GAB_OTR_011`, `DEC_OTR_011`, `DEC_OTR_020`, `GAB_OTR_030`, `DEC_OTR_074`) and three of the meeting (`WRN_FOB_002`, `WRN_FOB_003`, `DEC_OUT_005`) are timed and lip-synced to the old recordings in Tony's scenes. See [[Declan's pitch voices build]].
- **The Gate 1 words after Tony's commit 133:** Tony changed the subtitles Blueprint again there. Whether the 12 lines of the Gate 1 cutscene still show hasn't been checked.
- **The flight:** the pilot, Wren and Lu (`PIL_FLY_001`, `GAB_FLY_001`, `LU_FLY_001`) are in since Jan 2. In a Play from the pier each started once, and the docks' own talk waited for the landing. Played straight from the pier, the pilot's line in the takeoff has no words on screen.
- **One clash seen:** jumping ahead to Gate 2, Gabe's "Next one's ours. Our guy should be there." started while Wren was still saying "One guard. Dwarf. Behind the cooler." Without the jump, Gabe's line came 7 s before Wren's.
- **Subtitles during Lu's hack:** in the camera view they lie on top of the tuning bar, and in the gate panel they can't be seen. The hack's screen has to make room for them.
- Files: `/mnt/project-files/demo-voices/` (packages, `source/`, `record/` with the recording list, `results/`).
