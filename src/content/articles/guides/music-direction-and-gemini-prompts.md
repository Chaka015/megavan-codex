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
decisions: [{"date": "2026-12-26", "text": "Music is made in Gemini from our own written descriptions, instead of searching for existing tracks. The influences are HEALTH, Nine Inch Nails, Hans Zimmer, Jóhann Jóhannsson, Max Richter, Jon Hopkins and Howard Shore.", "quote": "I would rather be coming up with the right descriptions rather than trying to find already written music."}, {"date": "2026-12-26", "text": "The music has to be able to reach the grand heights of an epic fantasy score, beyond what industrial music reaches alone.", "quote": "because this is an epic fantasy, ultimately, we need to hit the grand heights of things of music beyond Health."}, {"date": "2026-12-26", "text": "Jordan already has a temp piece for the opening shot. The talk between Gabe and Declan is the first piece to make.", "quote": "I have a little piece of music that is fine for temp for the opening shot, but I need something for the conversation between Gabe and Declan"}, {"date": "2026-12-26", "text": "The Gemini music work uses a notebook, with any extra material that helps put in it.", "quote": "gemini is going to work better if we use 'notebooks' - so if there's additional materials you think we should put in there, we should."}, {"date": "2026-12-26", "text": "Declan's pitch should sound like someone being asked to do a heist, not sorrowful or longing. No guitar. The industrial and electronic direction is the better start; a little piano is fine.", "quote": "2 is the better start. i don't hate piano being in there - but i'm getting too much guitar in these. remove that. all of them are too sorrowful and longing. it's not the right tone at all. it's not asking someone to do a heist."}, {"date": "2026-12-26", "text": "Music prompts stay under 1,000 characters.", "quote": "keep these descriptions under 1000 chars"}, {"date": "2026-12-26", "text": "The second set of pitch prompts (groove-led, swaggering) came out much too aggressive and playful.", "quote": "they're coming off as way too agressive and playful now"}]
---
The influences, the goal and the tone of the pitch are Jordan's. The settings and the prompts are proposals. On Dec 26 Jordan found the first set too sorrowful and the second too aggressive and playful. The third set, below, aims between them and hasn't been heard yet.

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
Prologue pieces ask for **D minor, 4/4**, so separate pieces have a chance of crossfading. The pitch runs at **80 BPM**, where one bar is exactly three seconds, so loops are easy to cut. Slower scenes can use 60 BPM, which is four seconds a bar. Gemini may not hit these exactly, so check each result.

## The scene: Declan's pitch
- **It's a heist proposition** (Jordan, Dec 26), made quietly and seriously. Not sorrowful or longing, and not aggressive or playful. Working target: calm, watchful tension, emotionally neutral.
- **No guitar.** No drums or distortion here either; the industrial side is hum, soft pulse and texture.
- **Don't point at Declan's lie.** The danger belongs to the job, not to him.
- **The one shift** is Gabe saying yes: the music gets more focused, not louder.
- **It has to loop.** The player asks the questions in any order. Each prompt has a short start, a long steady middle to loop, and a more focused section with an ending to play when Gabe says yes.
- **It sits under two low male voices**, so there is no lead melody and the middle of the sound stays open.

### 1. Under the table (soft pulse; start here)
```text
Instrumental, 2:30. Quiet, serious electronic underscore for a hushed conversation where a dangerous job is offered. Low, calm, watchful, tense beneath the surface. Emotionally neutral: neither sad nor fun. 80 BPM, 4/4, D minor.

A soft, deep analogue synth pulse, rounded and muted, repeats one low note and barely changes. A warm sub-bass moves slowly beneath it. Fine-grained electronic texture and faint electrical hum drift at the edges. A dampened piano plays a single quiet low note every few bars and lets it ring.

0:00 hum and soft pulse only. 0:18 sub-bass and piano enter, then everything stays level, patient and hypnotic. 1:48 a second quiet pulse joins and the bass drops lower: more focus, not more volume. 2:18 the pulse stops, leaving the hum.

Restrained, intimate, controlled, minimal. Soft attacks, low volume throughout, open midrange. No drums, no guitar, no strings, no riff, no funk, no distortion, no melody, no big build, no vocals.
```
**Listen for:** calm with something underneath it.

### 2. The quiet offer (piano leads)
```text
Instrumental, 2:30. Sparse, cool, minimal underscore for piano and electronics: a serious offer made quietly across a bar late at night. Composed, intelligent, uneasy, holding its breath. Emotionally neutral: neither sad nor fun. 80 BPM, 4/4, D minor.

A soft, dampened piano repeats a plain three-note pattern in its low register, even and unhurried, using open intervals rather than emotional chords. A muted analogue synth pulse sits just under it like a slow clock. A deep, smooth sub-bass note changes every four bars. Faint tape hiss and room hum.

0:00 piano pattern alone. 0:18 pulse and sub-bass enter, then stay level and steady. 1:48 the piano drops an octave and the pulse doubles in speed, still quiet, with a sense of commitment. 2:18 the piano stops and the pulse fades to hum.

Restrained, close, precise. Soft attacks, low volume throughout, open midrange. No drums, no guitar, no strings, no romantic melody, no jazz, no swing, no distortion, no vocals.
```
**Listen for:** cool and even. If it turns wistful, it has failed.

### 3. Low light (darkest, no piano)
```text
Instrumental, 2:30. Dark, still, industrial ambient underscore: calm voices discussing something dangerous. Heavy air, low light, slow certainty. Serious and controlled. Emotionally neutral: neither sad nor fun. 80 BPM, 4/4, D minor.

A deep, smooth synth drone breathes slowly in and out. A very soft heartbeat-like low thud marks every other bar, felt more than heard. Distant machinery hums behind walls, with an occasional long, gentle metallic resonance. A grainy, muted synth tone pulses quietly near the edge of hearing.

0:00 drone alone. 0:18 low thud and machinery enter, then stay level, with only tiny changes in texture. 1:48 the muted pulse comes forward and steadies into a quiet, even rhythm, as if a decision has been made. 2:18 all rhythm stops, leaving the drone.

Restrained, spacious, tense, minimal. Low volume throughout, open midrange. No drum beat, no guitar, no strings, no piano, no melody, no harsh noise, no jump scares, no big build, no vocals.
```
**Listen for:** stillness that still feels like a decision is coming.

### Not for this scene: the same palette at full height
This tests whether the ingredients can carry the epic moments later.

```text
Instrumental, 3:00. Epic fantasy orchestral score fused with slow industrial music. Vast, ominous, then triumphant: an ancient power waking under a modern harbour city. 60 BPM, 4/4, D minor, ending in D major.

0:00 solo cello plays a slow rising three-note phrase that falls back before it arrives. 0:32 low strings and pipe organ take it up over a dark sixteenth-note analogue synth pulse. 1:04 huge slow drums and struck steel enter, with overdriven synth bass under the double basses. 1:36 French horns carry the phrase in full, strings surging. 2:08 full orchestra, organ, wordless choir and a wall of distorted synthesizers; the phrase finally completes in D major. 2:48 sudden silence, then cello alone.

One theme throughout, growing by adding layers. Majestic, dangerous, physical. No guitar, no lyrics, no solo singer, no rapid string clichés, no dubstep drops.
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

Keep every music prompt under 1,000 characters, spaces included. Every prompt must state: length, mood in plain words, tempo, key, each instrument and how it is played, what happens at which time, what to leave out, and whether it is instrumental. Default to D minor, 4/4 and "Instrumental only, no vocals". Do not use guitar, and do not write music that is sad, longing, aggressive or playful unless I ask for it.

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
| Guitar | Change "gritty" and "overdriven" to "analogue synthesizer"; repeat "no guitar" in the first line |
| Sadness | Take out chords and melody; add "emotionally neutral, open intervals" |
| Aggression or swagger | Take out "riff", "groove", "strut", "stabs", "driving", "dirty"; add "soft attacks, low volume throughout" |
| It makes Declan a villain | Add "calm, no menace" |
| It won't loop | Add "same volume and same instruments from 0:18 to 1:48" |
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
