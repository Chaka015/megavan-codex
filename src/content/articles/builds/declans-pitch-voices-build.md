---
title: "Declan's pitch voices build"
type: "build"
canon: "Proposed"
summary: "Replacing the computer voices in Tony's staged Declan's pitch with our own through Wwise, in a separate copy: what matches, what was reworded, how the sound is hooked up, and how the other pier scenes would play their lines."
aliases: ["Pitch voices", "Real voices in Declan's pitch"]
tags: ["production", "audio", "wwise", "voice", "prologue", "unreal"]
fields: {"area": "Declan's pitch at the Flying Otter, then the other pier scenes", "level": "LVL_DeclanPitch_Voices, a copy of Tony's test map", "status": "The full copy works in Unreal. Next: Jordan plays it, then Jordan and Tony decide on the swap", "lead": "Audio Lead", "updated": "2026-12-29"}
related: ["The Flying Otter: Declan's pitch", "Voice line pipeline build", "Conversation player build", "Prologue link: pier to boat in one Play", "Pier walk build"]
source: "Tony's pitch assets and the Wwise plug-in source, read on Dec 26, 2026"
decisions: [{"date": "2026-12-26", "text": "Declan's pitch gets the real voices in place of the computer ones.", "quote": "is that scene the official scene? if so - it needs the real vo"}, {"date": "2026-12-26", "text": "The voiced copy of Declan's pitch uses the current script, not the older wording Tony staged. This doesn't mark the script as reviewed.", "quote": "current script."}]
---
Jordan, Dec 26, on Tony's staged pitch: "is that scene the official scene? if so - it needs the real vo". It is, and it still plays computer voices. The new voices go into a **separate copy**. Tony's scene stays as it is until Jordan and Tony decide to replace it. Everything below is a working plan.

## Where it stands
| Who | Voice | In the copy |
|---|---|---|
| [[Gabe]], Carrick, [[Declan]] | Approved and recorded Dec 26 | In, with new face animation |

Tony staged 45 lines. **33 match our current script word for word**, 11 have older wording and 1 has been cut. 8 of our lines aren't staged. The script itself is still an unreviewed draft.

**The full copy works in Unreal (Dec 26, Vancouver time).** All 52 lines play through Wwise in time and at full volume, five test skips cut the voice cleanly, and every speaker's mouth moves. Tony's files are unchanged. No person has judged the moving faces yet. Nothing of this is in Diversion.

**To play it:**
1. Open `/Game/Megavan/Audio/PitchVoices/Scene/LVL_DeclanPitch_Voices`.
2. Press Play. The talk starts by itself.
3. Hold E (L1), point at a reply and let go. Space (Cross) skips to the next line.
4. After taking the job, walk more than 3 m away and come back to hear the last lines.

**Waiting for new recordings.** Jordan reworded seven lines on Dec 28 and one on Dec 26, and is still working on this script. No line was added or cut, so the shots keep their order and only their lengths change. The copy keeps the old words and recordings of these eight until Jordan is done with the script. Then they are recorded and go in together with new faces and timing.

| Line | In the copy now | Script on Dec 29 |
|---|---|---|
| `GAB_OTR_004` | It's great to see you, Declan, but it's been a long time. This is a little weird. | It's great to see you too, Declan. It's been a long time. |
| `DEC_OTR_005` | Fair enough. I should have been around more, and I wasn't. That's on me. | Fair enough. I should have checked in. I didn't. |
| `DEC_OTR_071` | Prototype cyberware. Next-generation neural jacks. | Prototype cyberware. Next-gen neural jacks. (Recorded, not in Wwise yet) |
| `GAB_OTR_011` | Oh, more of that shit, eh. | Oh, more of that shit, eh? |
| `DEC_OTR_011` | I've an address in the city. You park it, you leave the keys, you walk away. | I've got an address in the city. Park it, leave the keys and walk away to a payday. |
| `DEC_OTR_020` | I had a driver lined up. He died a couple of hours ago. Went out a window. | I had a driver lined up. He died a few hours ago. Went out a window. |
| `GAB_OTR_030` | Why me? You know people. | Why me? You know reliable people. |
| `DEC_OTR_074` | They'll know you. That's enough. | He'll find you at the second gate. |

**For Tony:** when Carrick says "All of it?" (`OTR080_0070`), Gabe's shoulder hides most of Carrick's face. It's the framing of Tony's shot, so the copy leaves it alone.

**When a line or a recording changes,** the build runs again and leaves alone any sequence somebody has saved since.

## Wording that differs
This compares Tony's version with the script of Dec 26, which the copy uses now. The Dec 28 changes are in the list above.

Tony built the scene from the script before the truck story. **The copy follows the current script** (Jordan, Dec 26). The old lines describe a break-in and name Lu, who should surprise Gabe in [[Outside the Otter]].

| Question | Line | Staged now | Current script |
|---|---|---|---|
| What's the job? | `DEC_OTR_010` | A container on the Pac docks, over in Mega Van. Prototype cyberware. Next-generation neural jacks. | There's a truck on the Pac docks, over in Mega Van. Loaded and ready to go. You drive it out. |
| | `DEC_OTR_011` | It sits on the quay tonight and ships in the morning. You open it, you take the cases, you leave. | I've an address in the city. You park it, you leave the keys, you walk away. |
| Why tonight? | `DEC_OTR_020` | I had a decker lined up. | I had a driver lined up. |
| Why me? | `DEC_OTR_030` | I know people who can open a door. | I know people who can drive a truck. |
| Who's on it? | `DEC_OTR_060` | Lu. | Two. One gets you through the gates, going in and coming out. They check every truck that leaves. |
| | `DEC_OTR_061` | He asked after you. | The other's my shooter. Eyes on the way in, and a gun in the passenger seat on the way out. |
| | `GAB_OTR_061` | Oh, for... Lu? | And me? |
| | `DEC_OTR_062` | He asked if you were dead yet. | You drive, and you make the calls. |
| | `GAB_OTR_062` | Yeah? What'd he say? | Do I know them? |
| | `DEC_OTR_063` | Lu, and my shooter. That's your crew. | You'll get along. |
| Already took the job | `DEC_OTR_070` | You're still here? Your crew's outside, kid. | You're still here? They're outside, kid. |

- **Cut:** `DEC_OTR_052`, "Your crew's outside. The plane's waiting at the dock."
- **Not staged yet, in "What's the job?":** `GAB_OTR_131` "Loaded with what?" and `DEC_OTR_071` "Prototype cyberware. Next-generation neural jacks."
- **Not staged yet, after the yes:** `DEC_OTR_072` "I need you on this one, kid.", `DEC_OTR_073` "Somebody'll meet you down there and see you to the truck.", `GAB_OTR_132` "Somebody got a name?", `DEC_OTR_074` "They'll know you. That's enough.", `DEC_OTR_075` the warning to keep his nose out of the back, `DEC_OTR_076` "Great. Let's go and meet the team."
- "Who's on it?" also runs in a different order: in the current script, Gabe speaks after Declan's first two lines, not after each one.

Three beats get a new edit from Tony's existing angles: "What's the job?", "Who's on it?" and the yes. With the new recordings all nine beats together run about 143 s, against 134 s in Tony's version. The yes grows most, from 24 s to 37 s.

## How the copy works
- One chart state plays one master sequence, as Tony built it. Each line gets the Wwise event `Play_VO_<voice ID>` in place of the computer recording.
- **A Wwise track must sit on the character's actor, never on Tony's `Voice` component.** `WwiseEventTracking.cpp` treats anything that isn't an AkComponent as an actor, with a hard check. By our reading, an ordinary audio component there stops the editor. The sound then comes from the middle of the actor instead of the head.
- Each line's section ends with its recording and stops the event there, so a skip cuts the voice, as measured in Unreal.
- Wwise muffles a voice when a person or the bar stands between the speaker and the camera. In this copy each speaker has an AkComponent called `VoiceOut` with its occlusion refresh interval at 0, set before Play. Changing it during Play has no effect. Since commit 114 Wwise does this for all dialogue, so `VoiceOut` is no longer needed here: see [Keeping dialogue clear](/wiki/voice-line-pipeline-build/#keeping-dialogue-clear).
- Faces: MetaHuman audio-driven animation from each recording, Neutral mood, on the same face skeleton as Tony's, with `HeadControlSwitch` left at 0.
- Timing: every line starts as long after the one before as in Tony's version. Cuts move with the lines. The body idles are loops, so shots can grow. Camera angles stay Tony's.
- The masters and shots are bound to the people in Tony's test map by path, so a copied level needs copied sequences bound to its own people. Remove the old bindings first (`remove_all_bindings`), then add ours: `replace_binding_with_actors` kept the link to Tony's map.
- The copy keeps using Tony's shared cameras, so a new framing there shows in both. Two cameras are our own copies: the focus pull to Carrick waits for the longer line, and the last one lasts through the longer goodbye.
- Carrick's behaviour chart stays Tony's. Only the talk's chart and the level chart are copied.
- The recordings can be shorter or longer when a take changes, so the build has to be run again rather than edited by hand.

## The other pier scenes
None of these plays a voice today. The proposal changes nothing in the pier level.

| Piece | Now | How it would speak |
|---|---|---|
| The glow and the late news | Silent film | Wwise track in our own film. The four newsreader lines run about 21 s without pauses, and the film is 31 s |
| [[Outside the Otter]] | Silent film, 30 s | Wwise track in our own film, 11 lines |
| Pier walk and checkpoint | 64 lines as text | The prologue link creates one small actor when the pier opens. It takes over as the line presenter, passes each line on to the walk's own subtitles, and plays the matching event on the speaker |

- **All 64 lines of the walk still match the current script**, and all are recorded.
- The walk's charts hold each line for a set time. Two recordings are longer than that: `LU_WTC_006` by 0.8 s and `TON_WTC_001` by 0.5 s. The actor has to let those finish.
- The charts give the words and not the voice ID, so the actor needs a list from words to ID. Speaker and words together are unique.
- **No longer fits:** the walk's opening goodbye (`DEC_OUT_002`, `DEC_OUT_003`, `GAB_OUT_007`, `DEC_OUT_004`) now belongs at the security entrance. The link already hides it, so it must stay silent there too.
- **Missing from the walk:** the sniping between Gabe and Lu, Gabe asking Wren about the driver, and Declan walking along. They are recorded, and need the next version of the walk after Tony is done on the pier.
- The nine `[trim]` lines of the film argument play during the walk today. In the script they come after the goodbye.

## Files
`/mnt/project-files/pitch-voices/`: `declans-pitch-real-voices.mp4` (stills with the recorded sound), `PitchVoiceTrial_v2.zip` (the trial) and `results/`, `PitchVoicesScene.zip` (the full copy), `source/` (the new timing, worked out from the recordings' lengths) and `note-for-tony.txt`.
