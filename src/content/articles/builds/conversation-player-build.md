---
title: "Conversation player build"
type: "build"
canon: "Proposed"
summary: "How the game will play the Codex conversations: the choice wheel, cinematic cameras, voice and subtitles, how it fits with Tony's MissionCharts, and the build tickets. The wheel and subtitles work in a test level; cameras and voice are next."
aliases: ["Conversation player", "Dialogue wheel", "Conversation system in Unreal"]
tags: ["production", "dialogue", "ui", "cameras", "unreal"]
fields: {"area": "Conversations (whole game)", "level": "LVL_DialogueTest; next the Otter in LVL_MV_Prologue_Pier", "status": "First version in a test level, not tried by hand", "lead": "Gameplay Lead (Claude builds); Tony directs the cameras", "updated": "2026-12-24"}
related: ["Gameplay design: Roles", "ElevenLabs voice setup", "Wwise integration build"]
unreal: {"level": "LVL_DialogueTest", "assets": ["/Game/Megavan/Dialogue/game", "/Game/Megavan/Dialogue/BP_DialogueDirector", "/Game/Megavan/Dialogue/WBP_Dialogue", "/Game/Megavan/Dialogue/IMC_Dialogue", "/Game/Megavan/Dialogue/LVL_DialogueTest"], "notes": "The story asset is imported from SourceArt/Dialogue/game.ink. Reimport it; never import a second copy."}
decisions: [{"date": "2026-12-21", "text": "Choices are a dialogue wheel in the Mass Effect style, up to six spokes.", "quote": "a dialogue wheel like Mass Effect, a wheel with up to 6 spokes"}, {"date": "2026-12-21", "text": "Any character can speak a choice, not only Gabe.", "quote": "Everybody can speak choices. It's not only Gabe."}, {"date": "2026-12-21", "text": "Conversations are cinematic: camera work is a significant part of the game, and Tony, a cinematic director by trade, leads it.", "quote": "moving the camera around and being very cinematic is going to be a significant part of this game"}, {"date": "2026-12-21", "text": "The player can't move in a full conversation. They can in walk-and-talks."}, {"date": "2026-12-21", "text": "No timed choices right now."}, {"date": "2026-12-21", "text": "The January 1 version has voices, good enough to shape the cinematics.", "quote": "we definitely need real good dialogue in there for us to be able to shape our cinematics"}, {"date": "2026-12-21", "text": "Voices come from ElevenLabs for now and real actors one day. ReadSpeaker is out. Free open models are being considered as another option.", "quote": "real actors one day. eleven labs for now. or other options."}, {"date": "2026-12-21", "text": "Subtitles are always on, with the speaker's name in bold."}, {"date": "2026-12-21", "text": "Claude builds it.", "quote": "yes, it'll be you"}, {"date": "2026-12-21", "text": "Build only on top of what Tony has in the project, mostly by reference, with no conflicts. His work isn't finished.", "quote": "make sure you're only building off what tony has in there and not introducing conflicts. and referencing mostly - he's not entirely done his work yet. so be safe."}, {"date": "2026-12-21", "text": "Tony agrees with the split: Tony's charts run the mission, the Codex scripts hold the words, Tony builds the camera shots in Sequencer, and lines without a shot get a simple automatic camera.", "quote": "tonys down with that - we spoke earlier."}, {"date": "2026-12-22", "text": "Mission charts will run conversations in the game, instead of Inkpot. The words are still written in the Codex. Inkpot and BP_DialogueDirector stay until a chart can play all of Declan's pitch, with its branches, loops and remembered choices.", "source": "Jordan's yes to the five answers to Tony's voiced dialogue plan"}, {"date": "2026-12-22", "text": "Every spoken line gets a permanent voice ID and every scene goes into the game export. An ID stays with its line when the words change and is never reused.", "source": "Jordan's yes to the five answers to Tony's voiced dialogue plan"}, {"date": "2026-12-22", "text": "Tony may change the shared characters (the crew pawn and BP_Megavan_NPC) to add a voice and face animation. Tony locks them in Diversion first and says when, and our side stays out of those files.", "source": "Jordan's yes to the five answers to Tony's voiced dialogue plan"}, {"date": "2026-12-22", "text": "The conversation wheel (WBP_Dialogue) gets connected to charts, so player replies can come from a chart.", "source": "Jordan's yes to the five answers to Tony's voiced dialogue plan"}, {"date": "2026-12-22", "text": "MetaHuman Animator gets turned on for the project. The Subtitles and Closed Captions plugin, still in beta, is tried on Tony's branch first.", "source": "Jordan's yes to the five answers to Tony's voiced dialogue plan"}]
---
## Changing: charts will run conversations (Dec 22)
Jordan agreed to Tony's plan: one mission chart runs a whole scene, with the talk, guards, player replies and cameras together. The words are still written here in the Codex.

- **Nothing is switched off yet.** Inkpot and `BP_DialogueDirector` stay until a chart can play all of Declan's pitch, with its branches, loops and remembered choices. Tony's first test is one line with no choices.
- **Tony's planned import** brings each scene into Unreal as a dialogue asset beside its chart, and sequences pick lines by voice ID. It isn't built yet. The file for it is [voice-lines.json](/dialogue/voice-lines.json).
- **Voice IDs:** every spoken line has one, and saving a scene adds any that are missing.
- **The wheel** (`WBP_Dialogue`) gets connected to charts.
- **Shared characters:** Tony adds voice and face animation to the crew pawn and `BP_Megavan_NPC`, locked in Diversion first. Our side stays out of those files.
- **Plugins:** MetaHuman Animator yes. Subtitles and Closed Captions is tried on Tony's branch first.
- Tony's test is on the Diversion branch `voiced-beat-demo`, not merged.

Where a section below says Ink runs the branching or a chart hands over to Ink, this section wins.

## Now
The wheel and subtitles work (Dec 21). Declan's pitch plays from the first line to the ending in `LVL_DialogueTest`, and every branch passed with simulated input and direct calls. Nobody has played it by hand yet. It's checked in to Diversion on main (commit 54, Dec 21).

**To try it:** open `/Game/Megavan/Dialogue/LVL_DialogueTest` and press Play. Hold E or L1, point with the mouse or right stick, release to pick. Space or the bottom face button skips a line.

**On a fresh copy:** Unreal asks to rebuild Inkpot, because plugin binaries aren't in Diversion. Say yes. It needs the same C++ tools as MissionCharts. Importing a script also needs the .NET runtime, version 6 or newer (x64).

**To bring in a changed script:** download [game.ink](/ink/game.ink) over `SourceArt/Dialogue/game.ink`, then right-click `/Game/Megavan/Dialogue/game` in Unreal and choose Reimport. To play another scene, set `StartKnot` on `BP_DialogueDirector` in the test level, for example `scene_the_first_gate`.

- `BP_DialogueDirector` runs a scene from its knot name and holds the one story for the session. `WBP_Dialogue` is only the display, because our tools can't edit widget graphs.
- `IMC_Dialogue` (hold, look, skip) is added only while a scene runs. Move and look are blocked and come back after.
- A line stays up for 1.5 s plus 0.06 s per character, between 2 and 8 s.
- Without tags, choices fill right middle, right upper, right lower, then the left side in the same order. A choice keeps its place for the whole scene.
- The look of the wheel is a grey-box proposal.

The [plan is on Miro](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694070023371). Below, anything that isn't in the decisions list is Claude's proposal.

## How it fits with MissionCharts
*The split from Dec 21. It describes what is built today; charts take over the branching once they pass the Declan's pitch test above.*

Tony's MissionCharts plugin already has Conversation Choice, Say and Play Level Sequence boxes. It leaves the drawing to the game. So there is one split and one screen:

- **Ink holds the words and the branching.** **Charts hold the mission:** who walks where, what unlocks, what happens next.
- **A chart starts a conversation** with a new "Run Conversation" box that names a scene, and moves on when it ends.
- **One wheel and one subtitle line** draw both Ink conversations and Tony's own Conversation Choice and Say boxes (they plug in through his MCChoicePresenter and MCLinePresenter interfaces). It is meant to become the wheel on Tony's card "Conversation choice wheel". His stand-ins stay in place until he says to switch.
- **Story flags are shared:** a flag set in Ink is copied into the MissionCharts facts, so a chart can react to a choice.

## Staying clear of Tony's work
- Everything new goes in our own folder, `/Game/Megavan/Dialogue`. No edits to the MissionCharts plugin, his charts, his stand-ins or his `BP_Tony_` assets.
- We only call what his plugin offers the game: its presenter interfaces, facts and Blueprint base classes. The "Run Conversation" box is our own Blueprint made from his base class.
- MissionCharts shows choices through one presenter at a time. So ours is switched on only in our own test level, and his levels keep his.
- The first version runs Ink scenes alone, with no MissionCharts hookup. That comes once Tony's work on it is finished.
- Shared files (HUD, crew pawn, input) are left alone where possible. If one has to change, it gets a HANDOFF.md claim, a lock and a backup first.

## The wheel
Follows the design on Tony's card: replies on the right (warm, neutral, hard), questions on the left, always in the same place. A tag on the choice in the script picks the spoke; untagged choices fill in order. Picking works like the command wheel: hold E or L1, look, release (Tony, Dec 20, for now). When a choice belongs to someone other than the character being played, the spoke shows their name.

## Cameras
- Tony makes the shots in Sequencer. The script calls one by its number, for example `# shot: OTR_010`. Several scenes already carry shot numbers. Shot names start with the scene's voice code: see [[TDD: Where things live in the Unreal project]].
- A shot is built around the place the conversation happens, so moving the table moves its cameras.
- A line with no shot gets a simple automatic one (two-shot, or over the shoulder of whoever is listening), so every scene can be watched before its shots exist.
- Big moments can hand over to a full cutscene and come back.

## Subtitle look (Tony, Dec 23, waiting on Jordan)
Tony picked one look for the whole project while Jordan was away, and asked Jordan to say if anything should change. It's in the project now.

| | |
|---|---|
| Widget | `/Game/Megavan/UI/WBP_Megavan_Subtitles` |
| Text | Small and white, size 18, regular weight, centred |
| Outline | Black, 1 px |
| Background | None |
| Place | Bottom centre, 60 px up. A line wraps at 1200 px |
| Speaker | The name is typed into the line, in the same weight: "Gabe: Oh, I'm just getting started." |
| Switched on by | `SubtitleWidgetToUse` under `[/Script/SubtitlesAndClosedCaptions.SubtitlesSettings]` in `Config/DefaultGame.ini`. Without it the look is lost |

The sizes were read from the saved widget file, not measured on screen.

- **It covers** every subtitle played by the engine's own subtitle system, which is how staged Level Sequences show them.
- **It doesn't cover** lines drawn by `WBP_Dialogue` (Inkpot, and a chart's Play Lines box), or the pier walk's own larger text, which has a dark box (`BP_PW_Subtitles`).
- **Low on the screen on purpose:** in Tony's scenes the wheel is never up during a line. A scene that shows both at once needs the subtitles moved.
- **Open:** Jordan's Dec 21 rule is that subtitles are always on, with the speaker's name in bold. Here the name isn't bold. The rule stands until Jordan says otherwise.
- **Seen in Unreal, Dec 30:** over the pier's wet deck the text is hard to read. Proposed to Tony, not sent yet: a dark see-through box, larger text, and the name in bold.

## Tony's defaults (Dec 23, proposed)
Tony has staged all of Declan's pitch as a chart playing Level Sequences, in the test map `Megavan_DeclanPitch_Test`. Since Dec 24 its charts and sequences are in the pier's mission folder, `Missions/ProloguePier`, and all 35 lines play in an automated run. `CONVERSATIONS.md` in the Unreal project says how to build one. Tony set these four along the way. None clashes with a decision here, so they stand as Tony's proposals until Jordan changes one.

- **Fact names:** `Story.<ink variable>` for anything a script remembers, and `Conversation.Active` while a conversation holds the controls. Ink variables are already unique across the game, so the names can't collide.
- **Declan killed mid-pitch,** or while the wheel is up: the conversation ends and the player gets control back. Whether the player should be able to kill Declan at all isn't decided.
- **A downed crew member stops talking mid-line,** the same as a dead one.
- **Carrick's stand-in is a Brannock dwarf,** because Carrick has no finished character. It's only for the test: Carrick is an orc ([[GDD: The cast]]).

## Voice
- Each line's `# vo:` id finds its sound. With no sound yet, the line stays up for a time based on its length.
- The player asks one small "play this line" component for audio, so it can start on normal Unreal sounds and switch to Wwise without touching the rest.
- The source is swappable: ElevenLabs, an open model or an actor's recording fills the same line id, so replacing a placeholder means replacing one sound file.
- Faces: MetaHuman Animator can make lip sync from each sound file offline ([Epic](https://dev.epicgames.com/documentation/metahuman/audio-driven-animation)).
- Size: the prologue's spoken lines come to about 6,900 characters, plus about 2,000 for barks (counted Dec 21).
- Lines are only made from scenes a person has marked Reviewed.

## Tickets
1. Choice wheel and subtitle screen, driven by a manager Blueprint like the HUD.
2. Conversation director: starts a scene, holds the one story for the session, shares flags with MissionCharts facts, saves with the checkpoints.
3. Run Conversation box for charts, and a talk component for characters.
4. Camera shots: find by number, automatic fallback, hand over to a cutscene.
5. Voice component, subtitle timing, skip a line.
6. Walk-and-talk and barks alongside play, with priorities and cooldowns.
7. Lip sync from the voice files.
8. Test: every branch of Declan's pitch in Play.

Version 1 is done when Declan's pitch plays start to finish in the Otter with the wheel, subtitles, voices and shots.

## Known gaps
- Stopping a scene halfway and starting it again keeps the flags, but the remaining choices can move to other spokes.
- In scenes that don't lock movement, pointing with the mouse also turns the camera. This has to be fixed before walk-and-talks have choices.
- Not seen on screen yet: six choices at once, and a choice with another character's name. The gamepad skip button is untested. Script tags don't pick a spoke yet.
- Harmless log line: Inkpot says the story "is not running" once per Play session, when the director checks for one.

## Open
- Whether to compare free open voice models with ElevenLabs. Its [free plan doesn't allow commercial use](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform.md), so free-plan lines are private placeholders only.
- When Tony's MissionCharts work is far enough along to connect the two.
- Lines that several voices share, such as the shared guard barks, have one voice ID each. How to name the separate recordings isn't decided.
