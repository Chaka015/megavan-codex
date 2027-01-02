---
title: "Voice line pipeline build"
type: "build"
canon: "Canon"
summary: "How a voice line gets from a recording through Wwise to a mission chart in Unreal, by its permanent voice ID. 748 lines, for the pier and the docks, are in Wwise since Dec 31; the pipeline was tested in Unreal on Dec 25, including swapping a recording."
aliases: ["VO pipeline", "Voice pipeline", "Qwen3-TTS", "Temp pier voices"]
tags: ["production", "audio", "wwise", "voice", "unreal"]
fields: {"area": "Audio (voice)", "level": "LVL_VO_Pipeline (test level, Jordan's PC only)", "status": "All 748 lines are in Wwise and in Diversion (commits 113 and 129)", "lead": "Audio Lead", "updated": "2026-12-31"}
related: ["Wwise integration build", "ElevenLabs voice setup", "Conversation player build"]
source: "Test results and Wwise plug-in source on Jordan's PC, Dec 25, 2026"
unreal: {"assets": ["/Game/Megavan/Audio/Wwise_Test/VOPipeline", "/Game/WwiseAudio/Events/VO"], "notes": "The pier events are in Diversion since commit 113, the docks events since commit 129. The test folder stays out."}
decisions: [{"date": "2026-12-24", "text": "Put the temp pier voices into Wwise and use them to test the voice pipeline, all five steps: set up, one line, one scene, a swap, then the rest (9:43 and 10:49 PM PT).", "quote": "i'm fine with all of these voices for now, just so they're in game"}, {"date": "2026-12-26", "text": "Gabe, Carrick and the goblins have approved temp voices. Their lines are remade and go into Wwise.", "quote": "Gabe - 5B. Goblins - B"}, {"date": "2026-12-26", "text": "Carrick's temp voice is approved.", "quote": "Carrick - B is approved."}, {"date": "2026-12-26", "text": "Declan's temp voice is approved: old, mid to low, with no accent.", "quote": "forget the accent - this is a mid to low register voice"}, {"date": "2026-12-28", "text": "Temp voices may be recorded for the docks lines Jordan hasn't reviewed yet. Any line that changes later is redone.", "quote": "yes you can"}, {"date": "2026-12-31", "text": "Wwise groups voices by the level they are heard in, keeps the playable and main cast apart from extras, and names people in full instead of with three letters.", "quote": "I'd like the dialogue to be contained within the level from which it sits. It's much better readability for me."}, {"date": "2027-01-01", "text": "All dialogue goes through Wwise. No voice plays as an Unreal sound, in gameplay or in a film (8:51 PM, Vancouver).", "quote": "all dialogue needs to go thru wwise"}]
---
## Now
All 148 lines of the pier scenes have a temp recording and a Wwise event. In Unreal, an 18-line scene run by a mission chart plays them in order with subtitles. Skipping a line cuts its voice, and a replaced recording plays with nothing rewired. The voices are AI placeholders and the scripts are still unreviewed drafts.

**The docks, Dec 28.** Every docks line on the recording list has a temp recording: 590 of them, because guards and workers share lines. 589 are new lines; the other replaces the anchor's `ANC_NWS_004`. They are in Wwise and in the built SoundBanks on Jordan's PC, which makes 737 voice lines in all. See [[Demo voices build]] for how the demo plays them.

- All 11 Gate 1 cutscene lines with a time limit fit it. The tightest are `WRN_GT1_004` (3.96 s of 4.0) and `LU_GT1_002` (2.95 s of 3.0).
- `DEC_OTR_071` has a new take with its new words. It stays out of Wwise until the pitch scene is ready for it, because the scene is timed to the old one.
- Checked by script: length, level, silence, pitch against the character's voice, and speed. Nobody has listened to them, and no script checks the words.

**Dec 30 and 31.** Nine temp lines for the workers' intercom call went in, with a new stand-in voice for the security desk. So did the newsstand man's two lines, the first voice recordings by Jordan. That makes 748 lines in Wwise and in the SoundBanks. The voices were also moved into new folders: see [below](#folders-in-wwise). All of it went to Diversion on Dec 31 (`dv.commit.129`), without the Wwise project file, which holds the licence key. Nobody has synced it on a second PC yet.

**Jan 1 and 2.** Jordan's new and changed docks lines were recorded: 109 recordings, 61 of them with a new event. The sounds, SoundBanks and events are in Diversion since `dv.commit.134` (Jan 2), again without the Wwise project file.

## How a line is named
The permanent voice ID ties everything together. For `WRN_WTC_009`:

| Where | Name |
|---|---|
| Recording | `VO_WRN_WTC_009.wav` in `Originals/Voices/English(US)/VO/WTC/` |
| Wwise sound | `WRN_WTC_009`, under Containers > VO, in the [folders below](#folders-in-wwise) |
| Wwise event | `Play_VO_WRN_WTC_009`, under Events > VO > WTC |
| Unreal event | `/Game/WwiseAudio/Events/VO/WTC/Play_VO_WRN_WTC_009` |

Dialogue goes to the bus `VO_Dialogue` and barks to `VO_Barks`, both under `VO`. Jordan added two more buses beside `VO` on Dec 26, `SFX` and `Music`, which are in Diversion since commit 129. Dialogue uses the attenuation `ATT_Dialogue` and barks use `ATT_Barks`. Both are at full level to 3 m and silent at 30 m, a starting guess for Jordan to tune. They differ only in [what happens when something is in the way](#keeping-dialogue-clear).

## Folders in Wwise
Set by Jordan on Dec 31. Under Containers > VO, the order is level, then Dialogue or Barks, then Main_Cast or Extras, then the person's full name. The IDs and the Wwise events keep their codes, because the game finds voices by them.

| Level | Kind | Main_Cast | Extras |
|---|---|---|---|
| Victoria - Pier | Dialogue | Gabe, Wren, Lu, Wren_and_Lu, Declan, Carrick | News_Anchor, TV_Reporter, TV_Skipper, Checkpoint_Goblin, Xray_Operator |
| Victoria - Pier | Barks | Wren, Lu, Declan | Newstand_Man, Noodle_Seller, Tonics_Seller, Fishmonger, Passer_By |
| Terminal City - Docks | Dialogue | Gabe, Wren, Lu, Ray | Duff, Shift_Lead, Pilot |
| Terminal City - Docks | Barks | none yet | Goblin_Guard, Human_Guard, Dwarf_Guard, Older_Orc_Worker, Young_Orc_Worker, Security_Desk |

- The seaplane flight is under Docks. [[Declan's phone]] is under Pier, because it is set in the Otter.
- The crew's short lines in the docks yard are under Dialogue, so they keep the dialogue sound settings.
- Each Dialogue and Barks folder sets the bus, distance and compression for everything in it. A new level needs both set up the same way.
- The newsstand man's sounds are `newstand_01` and `newstand_02`. Their events are `Play_VO_NEW_PPL_001` and `Play_VO_NEW_PPL_002`.
- Don't move or rename the events or their folders. That would silence lines in the game.

## Everything goes through Wwise
Jordan, Jan 1: all dialogue goes through Wwise. So:

- Give a chart line or a film its words, and play its voice with the event `Play_VO_<voice ID>`. Never put a voice on an Unreal audio track.
- Leave a chart line's Sound empty. Tony's `BP_ChartDialogue` plays whatever is there on Unreal's own audio, past Wwise.
- A line without a Wwise event shows its words and stays silent until it has one.

**Where it stands, Jan 1.** The demo's voices ([[Demo voices build]]) have no other way to play a sound. The docks, pier walk and prologue link scripts set no Sound on any line, and the four rough films carry only effects. A scan of the films' audio tracks on Jordan's PC found one film still in use that plays voices past Wwise: Tony's `LS_PRO_Opening_Master`, with the news anchor's four lines (`SW_ANC_NWS_001` to `004`). Tony gets a note about it. The old bar films do too, but they have been replaced. `demo-voices/WwiseOnly/wwise_only.py` in the project files lists every Unreal sound that looks like a voice and the levels it reaches. It hasn't run in Unreal yet.

## How a chart plays it
The mission chart's Play Lines box hands our presenter the voice ID. The presenter (`BP_VO_Presenter`, a copy of `BP_PW_Subtitles`) shows the subtitle, finds the event by its name and posts it on the speaker. Tony's plug-in doesn't change. The chart times each line from a normal Unreal sound, so the recording is also imported there for its length.

## The temp voices
- Made with Qwen3-TTS (Alibaba's Qwen team, [Apache 2.0](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign)) on Jordan's PC, in `E:\QWEN`. It runs on the processor, because the PC's graphics card is AMD.
- Each character's voice was designed from a written description. No real person's voice was copied.
- The species guides the voice: see the rules in [[ElevenLabs voice setup]].
- To make a voice by hand: open `E:\QWEN\start_voice_designer.bat`, make a clip on its page, download it, and drag the file onto `E:\QWEN\pier\use_this_voice.bat`. The recorded lines keep the old voice until they are made again.
- The lines and scripts are in `E:\QWEN\pier`: `4_wwise_import.py` brought the first lines in but uses the old folders, so it no longer imports. `5_wwise_check.py` checks them, and `7_wwise_swap.py` replaces one recording and keeps its IDs. They talk to the open Wwise app, on port 8090.
- The docks lines are in `E:\QWEN\docks`: `to_record.json` is the list, `make.py` records what is missing, `retake.py` makes several takes and keeps the best, `finish.py` treats, trims, levels and checks, and `import.py` puts them in Wwise. `vo_folders.py` decides the folder, so a new scene code has to be added there first. `raw/` holds the untreated takes.
- A second copy of the voice work, without the voice engine, is in `C:\Users\jorda\MegavanVoiceSafety`, because the USB drive E: has dropped out under load. It stays on that PC: the Wwise backup in it holds the licence key.
- To swap a take by hand, import the new file over the same sound in Wwise, then generate the SoundBanks again.

## Approved voices
The temp voices Jordan has picked so far. The others are still placeholders.

| Character | Species | Approved | Made from |
|---|---|---|---|
| [[Gabe]] | Human | Dec 26 | Man, 48, naturally low baritone speaking voice, rough and gravelly from years of smoking and drinking. North American accent. Relaxed, deadpan and self-assured, a washed-up hotshot with an easy, half-amused manner. Soft-spoken and dry, never angry, normal conversational pace. |
| [[Declan]] | Human | Dec 26 | Elderly man, 76, deep, worn, weathered old voice, low register. Audibly aged, a little breathy and gravelly, with the slight unsteadiness of an old man. Neutral North American English. Warm, fatherly, unhurried, speaking quietly to someone he loves like a son. Low pitch throughout. |
| Carrick | Orc | Dec 26 | A deep, husky, gravel-throated bass voice. Large man, 60, lost half his voice years ago. Gruff but fond, low and rumbling, speaking softly and naturally to an old friend. Low pitch throughout. |
| Goblin guard | Goblin | Dec 26 | Adult man, 40, harsh, scratchy, pinched nasal voice, rough East London accent. A small, mean, snarling thug with a petty bit of power. Gravelly, sneering, spitting his consonants, fast and aggressive. Then raised 8 semitones, so the body sounds small. |
| X-ray operator | Goblin | Dec 26 | The guard's description from a different take, raised 7 semitones. |

**Stand-ins, not approved.** Ten docks characters had no picked voice, so Claude chose one for each from the character's people. Ages only steer the voice.

| Character | People | Stand-in |
|---|---|---|
| Ray | Orc | Very deep, thick and gravelly, tired, warm underneath. Fuller and less hoarse than Carrick |
| Older orc worker | Orc | Deep, rough, slow and dazed |
| Young orc worker | Orc | Deep and husky, nervous, words tumbling |
| Dwarf guard | Dwarf | Low, hard and gravelly, blunt, clipped |
| Human guard | Human | Flat, tired, mid register |
| Duff | Not settled; human for now | Mid to low, hoarse from shouting, bossy |
| Pilot | Elf | A cool, low, dry woman's voice |
| Reporter | Human | A clear, practised woman's voice, a little too smooth |
| Skipper | Human | Weathered, dry and flat |
| Security desk | Human | A bored woman of about 50, low to mid, heard through a small, boxy speaker |

Jordan's notes behind them: Gabe is a Han Solo type and not aggressive. Declan must sound old, in a mid to low register, with no accent. Carrick is natural, deep and hoarse. Goblins must not sound like children or like men. The ages in these descriptions only steer the voice and are not lore.

The goblins are recorded dry and treated by `2b_effects.py`. `2c_retake_lines.py` redoes lines that drift from a voice's pitch, and `7b_wwise_swap_many.py` puts many new recordings into Wwise at once. The new lines went into Wwise, Unreal and Diversion (`dv.commit.113`) on Dec 26. `11_generate_banks.py` rebuilds the sounds Unreal plays after a change. Nobody has listened to the new lines in Unreal yet.

## Keeping dialogue clear
**Decided by Jordan, Dec 27:** story dialogue is never muffled by people or objects. Barks still are, but gently: 6 dB quieter behind a wall, never silent. World sounds keep the full effect. Guards' footsteps are the one exception (Jordan, Dec 28): [[Footsteps and cloth build]].

It passed in Unreal on Dec 26 and is in Diversion from commit 114 (Dec 27). Commit 113 still muffles dialogue.

**The problem.** The Wwise plug-in checks five times a second whether anything stands between the camera and a sound. If so, it muffles the sound. In our copy of Declan's pitch this made one of Carrick's lines silent and another about 27 dB too quiet. Any scene that plays a voice through Wwise can hit it.

**The ways we compared.** We use the first.

| Where to do it | For | Against |
|---|---|---|
| **In Wwise, on the dialogue's distance settings (chosen)** | One change covers every dialogue line, in our scenes and Tony's, including lines added later. Nobody has to set up a character. World sounds aren't touched | Changing it needs a SoundBank rebuild and a commit |
| A project setting in Unreal (Default Collision Channel) | One place | It changes world sounds too. It picks what counts as a blocker, so it can't tell dialogue from an engine |
| A shared component on each speaker, with Refresh Interval 0 | Proven: it fixed all three lines in our copy | Every speaker needs one. Miss it and the plug-in makes its own with the check on. It also clears that character's barks |

**How it works.** Since Wwise 2022.1, each attenuation can [inherit the project's obstruction and occlusion curves, use its own, or use none](https://www.audiokinetic.com/en/community/blog/wwise2022.1-whats-new/). Dialogue and barks used to share one attenuation, `ATT_VO`, which inherits them. Now each has its own.
1. `ATT_Dialogue`, for the Dialogue container: the same distance curve as `ATT_VO`, with obstruction, occlusion, diffraction and transmission all set to None. Set up on Dec 26.
2. `ATT_Barks`, for the Barks container: the same distance curve, and at most 6 dB quieter with a low-pass of 30 when fully blocked. Set up on Dec 26. Jordan approved the 6 dB on Dec 27.

**Test, Dec 26,** in our copy of Declan's pitch, with the line-of-sight check back on for Gabe, Declan and Carrick:

| Check | Result |
|---|---|
| Dialogue | all 52 lines play, each within 1 dB of the run with the check off |
| `CAR_OTR_050`, `CAR_OTR_051`, `DEC_OTR_055` | 0.0 dB different. Before, the first was silent |
| A bark behind a solid wall, 8 m from the camera | 6.0 dB quieter. The same up to 6 kHz and 9.6 dB down above that, so only slightly duller |

Not tested: world sounds, because Wwise has none yet. Their settings weren't changed.

`12_dialogue_clear.py` in `E:\QWEN\pier` makes both. Two traps in Wwise 2026.1.5: its API checks these 0 to 100% curves against the radius, so the script sets the radius to 100 for a moment. It also can't switch off the dual-shelf curve (`DSF`), which we set to None in the work unit file with the project closed. To undo it all, point both containers back at `ATT_VO`, which is unchanged.

**On a PC without commit 114,** give each speaker an AkComponent on the actor's root with Refresh Interval 0, set in the editor. The Blueprint node Set Occlusion Refresh Interval doesn't work during Play in this version: it changes the component but doesn't pass the value on.

## Test results, Dec 25
| Check | Result |
|---|---|
| Events in Unreal | 148 of 148 good |
| Play the scene | all 18 lines heard, in order |
| Skip a line | the voice stops |
| Swap a recording | passed on the second try. The first failed because the script named the wrong kind of Wwise object; the script is fixed |
| Level | the recordings of the test peak at -3.9 dBFS, so no change is needed |

Nobody has listened to the five newest takes yet.

The docks lines have not been played in Unreal yet.

## Open
- Jordan's verdict on the nine stand-in voices.
- Tony has everything needed for the pier lines since `dv.commit.113` (Dec 26) and for the docks lines since `dv.commit.129` (Dec 31; the new ones since `dv.commit.134`, Jan 2), without installing Wwise. It hasn't been tried on Tony's PC yet: see [Giving Tony Wwise](/wiki/wwise-integration-build/#giving-tony-wwise).
- Declan's pitch as staged in Unreal has older wording in 11 lines. Its new voices are planned on [[Declan's pitch voices build]].
