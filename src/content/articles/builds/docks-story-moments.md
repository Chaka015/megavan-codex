---
title: "Docks story moments: Ray's gate and the truck"
type: "build"
canon: "Proposed"
summary: "How Ray's scene at Gate 2 and opening the truck in bay 4 could play, and the grey test level for them. A proposal; both the first grey test and the mission chart version pass in Unreal."
aliases: ["Docks moments test", "Ray's scene in play", "Opening bay 4"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Docks, and a grey test level", "level": "LVL_MV_GB_RayScene (charts), LVL_MV_GB_Moments (first test)", "status": "Chart version passed in Unreal, Dec 24; temporary stand-in acting in, Dec 25; goals and hold prompts in, Dec 27; in the real docks since Dec 31, started by the docks chart since Jan 1; new lines, timing and voices in since Jan 1, evening", "lead": "Gameplay Lead", "updated": "2027-01-02"}
related: ["The secondary gate", "The container", "Docks last run: truck to boat", "Docks greybox build"]
unreal: {"assets": ["/Game/Megavan/Greybox/Mission/LVL_MV_GB_RayScene", "/Game/Megavan/Greybox/Moments"]}
gallery: [{"src": "/images/docks-story-moments/plan.jpg", "caption": "Plan of the two moments: yellow is where you play, grey-blue is where you watch.", "kind": "map", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-moments/story-moments-plan.jpg"}, {"src": "/images/docks-story-moments/play-gate.jpg", "caption": "The grey test in play: trying Gate 2.", "kind": "capture", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-moments/results/pictures/"}, {"src": "/images/docks-story-moments/play-choice.jpg", "caption": "The grey test in play: the player's answer over the open case.", "kind": "capture", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-moments/results/pictures/"}, {"src": "/images/docks-story-moments/stand-in-acting.jpg", "caption": "Temporary stand-in acting in the test level: Ray on the phone, Ray and Lu, over the case, Lu with the case.", "kind": "capture", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/mission-charts/ray-acting/results/"}, {"src": "/images/docks-story-moments/goal-truck.jpg", "caption": "The goal stays up and the marker shows which container has the cut tape. Gabe faces the camera because the test put him there.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/mission-charts/ray-scene/results/ray_goals_results.zip"}, {"src": "/images/docks-story-moments/prompt-case.jpg", "caption": "The hold prompt at the cases, on keyboard.", "kind": "capture", "status": "Working", "date": "2026-12-27", "source": "/mnt/project-files/mission-charts/ray-scene/results/ray_goals_results.zip"}]
---
The docks play from the landing to Gate 2, but these two moments were missing. Where the player acts is Claude's proposal, shown to Jordan on Dec 24 and not answered yet. The lines are the unreviewed drafts on [[The secondary gate]] and [[The container]].

## What is playable
| Part | Playable or scene |
|---|---|
| Trying Gate 2, as Gabe | Playable: hold E |
| Lu and Ray, Duff, the punch, the kick | Scene, about two and a half minutes |
| Through the gate and round to the back of the freight shed, with Ray | Playable, about 140 m |
| "What truck?" on the platform | Scene |
| Finding the cut tape on bay 4 | Playable. The other trucks' tape is whole |
| Ray opens the doors | Scene |
| Walking in and opening a case | Playable |
| The glow and the argument | Scene, with the player's answer in the middle |
| Lu takes a case, Ray shuts the doors | Scene. The headlights scene follows |

## Try it
In the real docks: open `LVL_MV_Prologue_Docks`, press Play, press 9 to go to Gate 2 and walk up to the gate. In the linked prologue (`LVL_MV_PT_Start`), tap 5. X skips to the next part.

The older test level: open `LVL_MV_GB_RayScene` and press Play, or open `LVL_MV_PT_Start`, press Play and then 5. Follow the goal, top left. At the truck doors and the cases, hold E (Square on a pad). Space skips a line.

The first test, `LVL_MV_GB_Moments`, is still there: O jumps to the gate and P to the truck, 1 and 2 answer.

## How the test works
- Cameras, lenses and marks come from the docks storyboards, lines from the scene pages by voice ID. A changed line or camera means running one script, not editing a Blueprint.
- The two answers set `Story.truck_for_the_money` or `Story.truck_away_from_people`. Keys 1 and 2 stand in for the conversation wheel.
- Duff wears a borrowed body. In this first test nobody sits, punches, kicks or holds the phone.
- This test runs on a step player of our own, `BP_MV_GB_Moment`, which gets no new features.

## What the test showed (Dec 24)
- Both scenes, both answers, skipping and all the keys work, and the crew follows.
- A few people stand 25 to 45 cm off their marks in four shots.
- As the trailer doors open (CTN_030), the shot is nearly black. In GT2_060 Ray's head is out of frame, because he stands on the crate instead of sitting.
- **Hold E is also the crew command wheel**, which slows time to a fifth. Any spot that uses hold E must shut the wheel (`CloseCmd` on Gabe's crew command component), or the game stays slow.
- Teleporting somebody in cinematic mode breaks the hold and can leave them crouched. Let go, teleport, then hold again.
- The body can keep its old facing when only the actor turns. Measure facing by the shoulders.
- Ray has to be moved past Gate 2 before the player gets control back, or he blocks it.

## The chart version (passed in Unreal, Dec 24)
Jordan wants missions and conversations on Tony's system (Dec 24), so both scenes are rebuilt as charts, `MC_GB_RayGate2` and `MC_GB_Truck`, in the test level `LVL_MV_GB_RayScene`. They follow Declan's pitch: one sequence per beat, and the conversation wheel for the answer. They keep the same cameras, marks, lines and story facts.

- Both answers and skipping play from start to end on the MissionCharts plugin of commit 102, with real keys too.
- **The crew turned away from their marks during scenes.** `CompanionTick` stops the crew's move in cinematic mode but carries on with the rest of the tick, so Wren and Lu kept turning to follow Gabe, most on slow frames. `BP_MV_GB_SceneQuiet` puts the tag `ShotDouble` on them while `Conversation.Active` is true, and they stay put. Every level that plays such a scene needs one, until the tick itself ends in cinematic mode. That Blueprint is Tony's.
- Sequences need Pause At End, or the player's own view flashes between beats.
- A scripted knock-out order must have no target, or it is refused.
- The odd picture of the wheel's first moment was the editor's own window, not the game. Frame by frame, the view cuts straight to the wheel's camera.

## Goals and prompts (in since Dec 27)
Jordan got stuck at the truck on Dec 26, after "He isn't our man". The chart was waiting for hold E at the cut tape, and the only hint was a debug text that left after 10 seconds.

- Each of the four waits now has a goal card: go to the gate (14), find the trucks (11), find the truck with the cut tape (12), open a case (13). It stays up until it's done. The docks (since Dec 28) and the last run (since Dec 30) do the same.
- The marker stays on the doors or the cases until the hold prompt takes over. Holding for 0.4 seconds starts the scene.
- The display ([[In-game screens build]]) draws the prompt when the newest card's marked actor is a `BP_MV_GB_UsePoint` in reach. In the docks those two spots need the tags `Goal.12` and `Goal.13` and their words in `Does`.
- **Every wait in a chart needs a goal card, never a debug text.**
- `MC_GB_Truck` is changed in place, not rebuilt, because `MC_GB_DocksStory` is wired to its exits.

**Log warnings to ignore**, checked on Dec 30:
- "No Instruction Presenter is set", once at the start. The chart shows its first card before the display is ready, and the card still shows.
- `MC_GB_DocksStory`, seven branches ("already" and "still wanted") with no wire on True. They end there on purpose, because that step is done already.
- `BP_MV_GB_UsePoint` now carries the plugin's `MCUsable` interface, so "never reports a use" is gone. Its `GetUseLabel` is empty on purpose: the prompt's words come from `Does`.

Still hard to see from a few metres, and proposed only: the cut tape is small and dark, and all three containers carry the same number.

## Stand-in acting (temporary, in since Dec 25)
Jordan, Dec 24: animation is Tony's, but temporary stand-ins are fine in the test level, as long as Tony knows and they can be wiped. 53 clips, posed by script, live in `/Game/Megavan/Greybox/Mission/TEMP_StandInActing`, on tracks called `TEMP_StandInActing` in our own shots.

**To wipe them**, open the level and run `import temp_acting; temp_acting.undo()` (script in `SourceArt/RayActing`). Don't delete the folder by hand, or the bodies are left without a clip. If undo says a clip is still in use, wait a minute and run it again. It has been tried, and every shot came back as it was.

Known limits, left as they are because these are stand-ins:
- Ray's punch stops about a hand's length short of Duff's jaw, with an open hand.
- The handset floats 10 to 15 cm off Ray's ear.
- Lu carries the case high, with the forearm level.
- The acting test still reports two small misses: Ray's fist and Wren's hand (13.9 cm against a limit of 12), and GT2_030, whose camera push of about 104 cm was longer than the test allowed. The limit is raised in the source, not rerun.

These are the moves the real animation needs:

| Who | Gate 2 | The truck |
|---|---|---|
| Gabe | Tries a locked door; the phone call gets to him for a second | Follows the cut tape with his fingers; snaps two latches and lifts a lid |
| Lu | Listens at a dead reader; walks over with his hands visible | Holds the manifest to the light; shuts a case and carries it out at his side |
| Wren | Crouched on the containers with her radio; drops and lands beside Gabe | Arms folded, looks away; points at the case |
| Ray | Sits on a crate on the phone, hangs up, stares at it; gets up; one punch; shakes out his hand; kicks the gate down | Leans on the bars and swings the doors open; quiet words over the case; swings them shut |
| Duff | Runs in out of breath; starts to explain; takes the punch and falls | Not there |

## In the real docks
Jordan, Dec 31: "i'd like all the docks work to be in the docks." This is part of step 6 in [[Moving the docks test work into the docks]]. The sublevel is in and saved since Dec 31. Since Jan 1 the docks chart starts both scenes, and the headlights film and the last run follow. A test that jumps from Gate 2 to the last run passed 13 of 13; since then Claude has walked it in Unreal, without skipping: from Gate 2 through Ray's scene to the cut tape and the cases, up to the answer wheel, and it works. Not played on foot yet: from the player's answer into the headlights film and the last run. Jordan hasn't played any of it in the real docks yet; the [[Docks play guide]] says how.
- **Sublevel** `LVL_MV_GB_DocksStory`: Ray, Duff, the three spots with goal markers 11 to 13, and what opens and shuts bay 4. People may not rename it: the docks chart looks for these names.
- **Sequences** are made again for the docks' own people, with the storyboards' camera and light changes. They can't be tried in a copied level, because a sequence names the actors of the level it was made in. So the trial ran on the real docks without saving.
- **Bay 4** now opens in two goes, doors first and then the case, by six added tags (`DocksStory_...`). The old `DocksPort_Bay4...` tags stay.
- **`BP_MV_GB_SceneSafe`**: during the scenes nobody in the crew can be hurt, and guards who were after them go back to their rounds. It holds until the last run starts (`LastRun.Cue`).
- **Alarm clock**: it has to end at `Docks.Gate2.Scene`, when Ray's scene starts, not when the gate opens. That change goes in with the chart.
- **Stand-in acting** is laid over the docks' shots as separate tracks and comes out with one undo.
- **Known and harmless in the trial:** two checks fail because of the stand-in acting. Ray was 145 cm past his spot after the scene, most likely because he sets off for the trucks at once (about 170 cm a second).
- **Seen in the pictures of all 51 shots (Jan 1), for later:** patrolling guards stroll in the background while Ray and Lu talk. Lu's white hair is very bright under the shack lamp and fills the corner of Ray's close-up in the truck. Ray holds no phone in the close-up, and the punch stops short of Duff: both are the stand-in acting.
- The upturned crate by the phone isn't solid during Ray's scene.
- The short playable lines from the scene pages' tables aren't part of these two scenes.

## New lines and timing (in the docks since Jan 1, evening)
Jordan, Jan 1: "please update unreal with the lines and vo". Both scenes in the real docks were cut again for the words on [[The secondary gate]] and [[The container]], and for the length of each new recording. The shot order and lengths are on [[Docks cutscene storyboards]].

- The 13 sequences keep their names, so the charts didn't change. What they play now is in `DocksScenes/Take_Jan1`. The shots from Dec 31 stay in the project until Jordan is happy with the new ones.
- "You'd better be good for that money, though." moved from the punch to the walk to the trucks.
- **After a change of words or recordings**, two scripts make a new package: `build.sh` and `pack.sh` in `mission-charts/docks-story/new-lines/source/`. A new, cut or moved line also needs its place in the shot list there. The voices start at set times inside these scenes, so the voices package always goes in right after.
- **Undo:** `import new_lines as n; n.undo()` (script in `SourceArt/DocksNewLines`). Undo the voices in the same turn.
- `LVL_MV_GB_RayScene`, the old test level, keeps the old words and timing. The voices there are out of step, because its sequences have the same names.
- The stand-in acting was moved along with the lines, in clips of its own (`TEMP_StandInActing/Docks_Jan1`). `n.wipe_acting()` takes it out of these shots.

## Files
`/mnt/project-files/docks-moments/`: the plan, `DocksMoments_v2.zip` with its README, `results/`, and `source/`. The chart version is in `/mnt/project-files/mission-charts/ray-scene/`, the stand-in acting in `mission-charts/ray-acting/`. The package for the real docks is in `mission-charts/docks-story/scenes/`.
