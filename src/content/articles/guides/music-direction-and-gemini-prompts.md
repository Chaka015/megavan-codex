---
title: "Music direction and Gemini prompts"
type: "guide"
canon: "Proposed"
summary: "Jordan's musical influences turned into words Gemini can use, ready-to-paste prompts for Gabe and Declan's talk at the Flying Otter, and what Gemini's music tool can and can't do."
aliases: ["Music", "Music direction", "Score", "Soundtrack", "Gemini music", "Lyria", "Music prompts"]
tags: ["studio", "audio", "music", "prologue", "tools"]
fields: {"topic": "Music", "applies_to": "Any music made for the game with Gemini; first use is Declan's pitch", "updated": "2026-12-26"}
related: ["The Flying Otter: Declan's pitch", "The glow and the late news", "Sound shot list", "Wwise integration build"]
source: "Jordan, Dec 26, 2026; Google's Gemini and Lyria pages, read the same day"
source_url: "https://support.google.com/gemini/answer/16901237"
decisions: [{"date": "2026-12-26", "text": "Music is made in Gemini from our own written descriptions, instead of searching for existing tracks. The influences are HEALTH, Nine Inch Nails, Hans Zimmer, Jóhann Jóhannsson, Max Richter, Jon Hopkins and Howard Shore.", "quote": "I would rather be coming up with the right descriptions rather than trying to find already written music."}, {"date": "2026-12-26", "text": "The music has to be able to reach the grand heights of an epic fantasy score, beyond what industrial music reaches alone.", "quote": "because this is an epic fantasy, ultimately, we need to hit the grand heights of things of music beyond Health."}, {"date": "2026-12-26", "text": "Jordan already has a temp piece for the opening shot. The talk between Gabe and Declan is the first piece to make.", "quote": "I have a little piece of music that is fine for temp for the opening shot, but I need something for the conversation between Gabe and Declan"}, {"date": "2026-12-26", "text": "The Gemini music work uses a notebook, with any extra material that helps put in it.", "quote": "gemini is going to work better if we use 'notebooks' - so if there's additional materials you think we should put in there, we should."}]
---
The influences and the goal are Jordan's. The scene reading, the shared settings and every prompt are proposals, and none of the prompts has been run yet.

## Influences, in words Gemini can use
Google's own guide says to describe the sound instead of naming artists, so the names stay out of the prompts.

| Influence | What to describe |
|---|---|
| HEALTH | Heavily distorted guitar and bass moving slowly, huge and soft at the same time, beautiful chords under the noise |
| Nine Inch Nails | Machine rhythm, hum and metal, a lonely detuned piano over something broken |
| Hans Zimmer | One simple idea repeated and layered until it is enormous, low brass, pipe organ, a steady pulse |
| Jóhann Jóhannsson | Slow low strings, drones, worn tape, sadness that never explains itself |
| Max Richter | A small repeating piano and string pattern, tender and plain, that gathers feeling by staying put |
| Jon Hopkins | Soft pulsing synths made of tiny gritty textures, opening slowly from dark to bright |
| Howard Shore | Themes that start small on one instrument and return for full orchestra, horns and choir |

## Shared settings
Every prologue piece asks for **D minor, 60 BPM, 4/4**. One bar is then exactly four seconds, so loops are easy to cut, and separate pieces have a chance of crossfading. Gemini may not hit them exactly, so check each result. If the opening's temp piece turns out to be in another key, change these to match it.

## The scene: Declan's pitch
- **Play Gabe's regret, not Declan's lie.** Nothing in Declan's manner gives him away, so the music shouldn't either. At most, one low note is slightly wrong, for a second viewing.
- **Declan's warmth is real.** He means it about being around more.
- **The one lift** is "I need you on this one, kid". It lands somewhere the money didn't, then Gabe covers it.
- **It has to loop.** The player asks the questions in any order. Each prompt asks for a short start, a long steady middle to loop, and a lift with an ending to cut off and play when Gabe says yes.
- **It sits under two low male voices**, so there is no lead melody and the middle of the sound stays open.

### 1. The old friend (piano and strings; try first)
```text
Compose a full-length instrumental track, about 2 minutes 30 seconds. Intimate modern classical underscore for a quiet late-night scene: a warm harbour bar in the rain, two old friends, one worn down by regret. 60 BPM, 4/4, D minor.

A felt-dampened upright piano, recorded so close that the hammers and pedal creak are audible, plays a sparse four-note figure with long gaps between phrases. A small string group holds slow, quiet chords with barely moving bows, worn by tape wobble and hiss. Far beneath, one sustained low synth note sits very slightly out of tune.

0:00 piano alone. 0:16 strings and low note enter, then stay level, with no build. 1:52 the strings swell gently into one warm, open major chord. 2:16 everything falls away except the piano and the low note.

Tender, tired, restrained. Keep the middle of the sound sparse and open. No drums, no lead melody, no suspense effects, no fade-out. Instrumental only, no vocals.
```
**Listen for:** sadness without sentimentality. If it sounds like a commercial, it has failed.

### 2. The job (industrial and electronic)
```text
Compose a full-length instrumental track, about 2 minutes 30 seconds. Slow, hushed industrial electronic music with a human ache underneath: a late-night harbour bar in the rain, and a tired man being pulled back into his old life. 60 BPM, 4/4, D minor.

A muffled kick like a heartbeat through a wall. A soft analogue synth pulse in sixteenth notes, dark and filtered, opening and closing very slowly, made of small gritty textures. Bowed steel, a groaning ship's hull and electrical hum, all distant. A heavily distorted guitar holds long chords, played very quietly and far away. A warm, slightly detuned synth pad glows above it.

0:00 hum and heartbeat only. 0:16 the pulse and pad enter, then stay level and hypnotic. 1:52 the distorted guitar and bass bloom into a slow, wide, beautiful wall of sound. 2:16 it cuts back to hum and heartbeat.

Heavy but gentle, intimate, worn. Keep the middle of the sound sparse and open. No snare, no hi-hats, no dance beat, no lead melody, no fade-out. Instrumental only, no vocals.
```
**Listen for:** weight at low volume. The lift at 1:52 is the test of whether the noise can be beautiful.

### 3. The weight (low strings and organ)
```text
Compose a full-length instrumental track, about 2 minutes 30 seconds. Slow, solemn orchestral chamber music, dark and close, like the first quiet pages of a very large story. A man at a bar window at night, looking at black water, thinking about what he has lost. 60 BPM, 4/4, D minor.

A solo cello in its low register plays a slow rising three-note phrase that always falls back before it arrives, with long silences between. Violas and double basses hold a rough, breathing drone. A pipe organ plays its lowest pipes very quietly, with audible air. Large wooden room, natural reverb.

0:00 drone alone. 0:16 cello and organ enter, then stay level and patient. 1:52 a single distant French horn answers and finally completes the cello's phrase, over a warm major chord. 2:16 it falls back to the drone.

Grave, noble, restrained. Keep the middle of the sound sparse and open. No percussion, no choir, no fast strings, no trailer-style build, no fade-out. Instrumental only, no vocals.
```
**Listen for:** the horn at 1:52. If that phrase stays in your head, it could become the game's theme.

### Not for this scene: the same palette at full height
This tests whether the ingredients can carry the epic moments later.

```text
Compose a full-length instrumental track, about 3 minutes. Epic fantasy orchestral score fused with slow industrial music. Vast, tragic, then triumphant: an ancient power waking under a modern harbour city. 60 BPM, 4/4, D minor, ending in D major.

0:00 a solo cello plays a slow rising three-note phrase that falls back before it arrives. 0:32 low strings and pipe organ take up the phrase, over a dark sixteenth-note analogue synth pulse. 1:04 huge slow drums and struck steel enter, with distorted bass guitar under the double basses. 1:36 French horns carry the phrase in full, strings surging around them. 2:08 full orchestra, organ, wordless choir and a wall of distorted guitar together, and the phrase finally completes in D major. 2:48 sudden silence, then the cello alone.

One theme throughout, growing by adding layers. Majestic, sorrowful, physical. No lyrics, no solo singer, no rapid string clichés, no dubstep drops.
```

## The Gemini notebook
Jordan, Dec 26: the music work goes in a Gemini notebook, with any material that helps. The files are ready in `/mnt/project-files/music/notebook/`: a score brief with the whole prologue's feelings, the pitch scene, the starting prompts, and three pictures (the bar, the pitch storyboard, the glow).

- **Tracks can't be sources.** A notebook turns audio into a transcript and doesn't accept audio without speech. [Source types](https://support.google.com/gemininotebook/answer/16215270) To use a melody or track as a reference, attach it in Create music itself, which needs Google AI Ultra.
- **The music tool may not read the notebook.** Google says any Gemini tool can be used there, but not whether Create music sees the sources. [Notebooks help](https://support.google.com/gemini/answer/16972047) So the notebook writes a complete prompt first, and that prompt makes the track.
- The files are copies. When a scene or this page changes, replace the matching file.

Paste this into the notebook's custom instructions:

```text
You help the director of the game Megavan write prompts for the Create music tool. Use the score brief, the scene file and the starting prompts in this notebook.

When I describe a scene or give notes on a track, write one complete, standalone music prompt that I can paste into Create music. Do not refer to the notebook or its files inside the prompt, because the music tool may not see them.

Every prompt must state: length, mood in plain words, tempo, key, each instrument and how it is played, what happens at which time, what to leave out, and whether it is instrumental. Default to D minor, 60 BPM, 4/4 and "Instrumental only, no vocals".

Never name an artist, band, composer, film or song in a music prompt. Describe the sound instead.

When I give notes on a result, change as little of the prompt as possible, then tell me in one line what you changed. Do not make music until I say go.
```

## If the result is wrong
Change one thing in the prompt and run it again. Keep the prompt with every result worth keeping. These fixes are our judgment, not Google's.

| You hear | Do this |
|---|---|
| Retro synthwave | Leave out "1980s", "neon" and "cyberpunk"; add "no arpeggio melody, no gated drums" |
| A film trailer | Leave out "epic" and "cinematic"; add "stays at one quiet level throughout" |
| It fights the voices | Add "fewer notes, longer silences, nothing in the vocal range" |
| It gives Declan away | Remove the low out-of-tune note; add "warm, sincere, no menace" |
| It won't loop | Add "same volume and same instruments from 0:16 to 1:52" |
| Voices or singing | Take people talking out of the scene description; repeat "no vocals" at the start |

## What the tool does (checked Dec 26)
- In the Gemini app: switch to the **Pro** model for a full track, then **Upload and tools > Create music**, and pick **Full** and **Instrumental**. Full is about two to three minutes; Short is about one. [Gemini help](https://support.google.com/gemini/answer/16901237)
- Downloads are MP3, or MP4 with cover art. The help page mentions no separate instrument tracks and no WAV. Google's developer version can give WAV. [Developer page](https://ai.google.dev/gemini-api/docs/generate-content/music-generation)
- It reads tempo, key, instruments and timings in seconds, and usually sings unless told not to. [Google's prompt guide](https://deepmind.google/models/lyria/prompt-guide/)
- Google AI Ultra subscribers can upload an audio reference, such as a melody played or hummed by Jordan.
- Convert the MP3 to WAV and cut the loop from the WAV before it goes into Wwise.

## Using it in the game
Treat everything from Gemini as temp until Jordan says otherwise.

- Google's terms say it doesn't claim ownership of what you make, and state no ban on selling it. [Terms](https://policies.google.com/terms) We found no page where Google plainly grants commercial use for music from the app.
- Every track carries an inaudible watermark that marks it as AI-made.
- Steam asks developers to declare AI-made content that players see or hear. [PC Gamer](https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/)
- The US Copyright Office says prompts alone don't make you the author, so a purely generated track may not be protected from copying. [Copyright Office](https://www.copyright.gov/newsnet/2025/1060.html) A theme Jordan writes himself is on firmer ground. Get a lawyer's view before shipping any of it.
