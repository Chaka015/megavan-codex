---
title: "AI build process: ideas to trial"
type: "guide"
canon: "Proposed"
summary: "Four steps worth trying from Max Blade's Opus 5.6 shooter video: talk through playtests, paint over the greybox, matched prop views, and animation from video. Also what we already do and what to skip."
aliases: ["Max Blade video", "Winterkill process", "Playtest notes"]
tags: ["studio", "pipeline", "tools", "claude"]
fields: {"topic": "Working method", "applies_to": "Docks, props, gameplay animation, playtests", "updated": "2026-12-23"}
related: ["How we work", "AI 3D models: Meshy and Tripo", "Docks greybox build", "Demo plan: Docks research and four spaces (Dec 23)", "Character tech: Animation"]
source: "Max Blade, 'I Built an ARC Raiders-Style Shooter With Opus 5.6'"
source_url: "https://www.youtube.com/watch?v=UpYEYiMtwP4"
decisions: [{"date": "2026-12-23", "text": "Try this video's process ideas in our workflow, where we think they help us.", "quote": "I would like to trial them into our workflows where we think it could benefit us"}]
---
The decision above is Jordan's. Everything below is Claude's proposal.

The video shows a small team deathmatch game made in Unreal 5.9 in about 33 hours. It is sponsored by Tripo, so treat its praise of Tripo as advertising. Its maker says the movement still has "jank" and that it runs at about 40 frames a second on medium settings.

## Trial these, in this order

| Step | What changes for us | First trial | Needs |
|---|---|---|---|
| 1. Talk through playtests | Jordan plays, records the screen and says what's wrong. Claude returns timed notes, each with a picture, and sorts them into fixes | The next docks run | A recording with the microphone on |
| 2. Paint over the greybox | Capture 15 to 20 player-height views of the greybox, then have Gemini paint the final look on top. The art then fits a space that already plays well | The docks, starting with one view in each of the four spaces | Jordan's docks route pick, then the greybox changed to match |
| 3. Matched prop views | From an approved picture, draw front, back and both sides at one scale before any 3D work | The three soft props in the Meshy trial | Jordan's yes to the pictures; Meshy connected |
| 4. Animation from video | Film a person doing the move, and turn the video into animation | One cover move, such as leaning out to look | A short clip, Epic's free plugin, and a heads-up to Tony |

### 1. Playtests
`scripts/playtest-notes.py` does the first half: `python3 scripts/playtest-notes.py recording.mp4 out-folder`. It writes `notes.md` with the time, the words and a frame for each remark. Tested on Dec 23 with a made-up 20-second clip: three remarks in, three notes out, one word misheard. It hasn't had a real recording yet, with game sound under the voice. Record the microphone louder than the game.

Only the sound goes to ElevenLabs, whose key we already have. The video stays in Claude's machine.

### 2. Greybox paintovers
We already greybox and research layouts first. Three parts are new: a side-on cut through the level that shows height, a full set of player-height captures, and painting over those captures instead of over a separate drawing. The paintover sets the look only. If it moves a wall or cover, the greybox wins.

### 3. Prop views
A model maker guesses whatever a single picture doesn't show. Meshy accepts two to four pictures of one object ([its tools](https://docs.meshy.ai/en/api/remote-mcp)). If one view is drawn larger than another, the shape comes out wrong, so check that heights match before sending. The same sheet helps a Blender build.

### 4. Animation
The video's maker generates clips with a paid video tool and has Claude copy the poses. Our route is simpler: Epic's MetaHuman Animator does full-body capture from one ordinary camera, free, and its 5.9 version can be run by Claude. It is in beta: one performer, a camera that doesn't move, Windows only ([release notes](https://dev.epicgames.com/documentation/metahuman/metahuman-5-9-release-notes-in-unreal-engine?lang=en-US)). It can also retarget to the Game Animation Sample skeleton. How well it handles someone crouched behind cover or holding a prop is not known, which is what the trial is for.

## Already how we work
- One place for all references and decisions: the Codex.
- Greybox before art, and target art before modelling.
- Hard-edged things in Blender, soft and lumpy things in Meshy.
- Weapons and props with separate moving parts.

## Skip these
- **12 to 30 agents at once.** The video used about 7 billion tokens. We share one Unreal editor, and agents working in it together have clashed before.
- **Generated characters.** Characters are Tony's and use MetaHumans.
- **Paying for Tripo now.** The Meshy trial comes first.
- **Leaving frame rate until the end.** Keep measuring as each piece goes in.
