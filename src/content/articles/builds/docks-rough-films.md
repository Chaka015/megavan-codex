---
title: "Docks rough films"
type: "build"
canon: "Proposed"
summary: "Four temporary films that stand in for docks scenes nobody has made yet: the headlights, the getaway, the scenes from Mega Van with the name, and Declan's phone. Held poses with moving cameras, 3 minutes 7 seconds in all. Waiting on Jordan."
aliases: ["Docks films", "Rough docks cutscenes", "Headlights film", "Getaway film"]
tags: ["production", "cinematics", "prologue", "docks"]
fields: {"area": "Prologue: the docks, the boat and the end of the prologue", "status": "In Unreal and playing on time in a test level, with clear words. Waiting on Jordan", "lead": "Cinematics Lead (Claude); Tony directs the final cameras and all acting", "updated": "2027-01-01"}
related: ["The headlights", "The getaway", "Declan's phone", "Docks cutscene storyboards", "Prologue link: pier to boat in one Play"]
gallery: [{"src": "/images/docks-rough-films/the-headlights.jpg", "caption": "The headlights: one frame from each shot. Temporary, held poses.", "kind": "concept", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/docks-films/"}, {"src": "/images/docks-rough-films/the-getaway.jpg", "caption": "The getaway: one frame from each shot. Temporary, held poses.", "kind": "concept", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/docks-films/"}, {"src": "/images/docks-rough-films/scenes-from-mega-van.jpg", "caption": "Scenes from Mega Van, then the name. The lettering and the yellow S mark are stand-ins.", "kind": "concept", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/docks-films/"}, {"src": "/images/docks-rough-films/declans-phone.jpg", "caption": "Declan's phone: one frame from each shot. Temporary, held poses.", "kind": "concept", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/docks-films/"}]
unreal: {"notes": "Test level LVL_MV_DF_Test. The package made /Game/Megavan/Levels/LVL_MV_Prologue_Docks_Content/Missions/PrologueDocks/Sequences/RoughFilms and Content/Movies/DocksFilms, and nothing else."}
---
## What this is
The prologue plays from one press of Play, but some scenes only showed a card saying they aren't made yet. These films take the place of those cards. They are cut from the [[Docks cutscene storyboards]], so the docks, the truck and the boat are where they are in the level.

**They are temporary and easy to wipe.** People hold their poses. Only cameras, lights, rain and props move, and in a few shots a figure slides or swaps pose. The acting is Tony's to make, and nothing here should be kept as animation.

| Film | Length | Stands in for |
|---|---|---|
| The headlights | 55 s | [[The headlights]], between the truck and the last run |
| The getaway | 1 min 26 s | [[The getaway]], from the quay ladder to the city |
| Scenes from Mega Van, then the name | 25 s | The end scenes of the prologue |
| Declan's phone | 21 s | [[Declan's phone]], the last scene |

**A new cut of the first two is saved in the docks (Jan 1).** Jordan changed the docks lines that evening and asked for them in Unreal. The words are drawn into these films, so both were cut again and fitted to the new recordings: the headlights to 55.25 s, the getaway to 1 min 13 s. Gabe now stays silent when the soldiers appear, and the talk about a car is one short look at the water. Package: `docks-films/recut-jan1/DocksFilmsRecut.zip`. It went in with the new voices, because each voice starts at a set time inside a film.

## What isn't settled
- **The lines** are Jordan's of Jan 1 in the headlights and the getaway. The scene pages say which are reviewed. The voices are temporary and start from our own voice tool, not from the film; the other sounds are placeholders.
- **The headlights:** what Duff gives away on the phone, and the key left in the ignition, are Jordan's to decide. The film plays the draft as written. Without "No, I didn't see who" and "Bay four", shots HDL 015 and 017 go or get shorter.
- **The last run plan** isn't approved, so the place Gabe crouches at the end may move.
- **Shots that weren't on the boards are Claude's proposals:** Duff's close shots, the crew on the platform and Gabe running in the headlights; the run to the ladder and everything after the boat leaves the quay in the getaway; all of the phone scene; and which pictures the end scenes show.
- **Stand-ins:** faces and clothes, the lettering of the name, and the yellow S mark. There is no approved wordmark yet.

## Changing a cut
The lengths follow the words: each line stays up for a third of a second, plus 0.29 s a word, plus 0.1 s a pause, or as long as its recording if that is longer. The words come straight from the scene pages. After a new cut, `words.py` makes the movies with the words in the picture.

| Change | What to do |
|---|---|
| A line is reworded or recorded again | Render that film again, about ten minutes, then give the voices their new start times (`film_lines.json`) |
| Shots shorter, longer, in another order, or gone | One list per film in `cuts.py`, then render |
| A camera move or a light | The same list |
| Another pose, place or camera position | `build.py` draws the shot again, three to five minutes a shot |

Everything is in the project files under `docks-films/`: the films to watch in `view/`, the packages in `DocksFilms_v1.zip` and `DocksFilmsWords.zip`, the source in `source/`.

## In Unreal
Each film is one Level Sequence with the movie on a media track, the sound on an audio track, and the words as subtitle sections in the project's own style (switched off for now, see below). It has its own camera and nothing bound to a level, so a **Play Level Sequence** box on one of Tony's mission charts can play it in any level. A new cut keeps the same file names, so charts don't have to change.

**Result, Dec 25:** all four play in the empty test level `LVL_MV_DF_Test`, within 0.01 s of their length and with the right brightness. After a skip the plain level is back, with no words left. Nothing was changed in the pier, the docks or Tony's files.

| Found | What happens |
|---|---|
| The words were small white text with no box, hard to read over light pictures. That is Tony's project-wide look, which Jordan hasn't settled ([[Conversation player build]]) | These films carry their own words in the picture: larger, the speaker's name in bold, on a dark box. The project's subtitles stay in the sequences, switched off; `film_words.use("project")` brings them back. Works in Unreal |
| Tony's key list and Gabe's health show over the films | The linked prologue hides them while a film plays. A film played on its own still shows them |
| Does the sound stop at a skip? | Yes. The game's sound was recorded while the headlights and the getaway were skipped: silence after the skip |

To record the game's sound from a script: Unreal only writes recordings under `Saved/BouncedWavFiles`, and the editor mutes itself in the background unless background audio is on.

**Where they go afterwards.** In [[Prologue link: pier to boat in one Play]] each film takes the place of one card, with no new steps. When mission charts take over that list, the same sequences move into the charts.

**At the end of the docks: in and saved on Jan 1.** Jordan played the docks on their own, reached the boat, and no scene came: the docks' mission chart only printed a line there, and the films belonged to the linked prologue. Now the getaway, the end scenes and the phone are in the docks' own chart, one after the other, and no longer in the link (`DocksBoatScene.zip` in `/mnt/project-files/prologue-chain/`). So they play once, however you start. From the ladder on, nobody can hurt or move the crew and the display is off. The picture stays black after the last film. The chart then sets `Story.docks_boat_over`. Claude played it in Unreal from the docks and from the linked prologue: each film came once.

**Skipping with X:** fixed and saved on Jan 1. Each of the three films takes about 1.5 seconds to skip, without a freeze.

**The ten-second freeze as a film starts: fixed and in (Jan 1).** Unreal opens a movie paused on its first picture, which lasted 0.042 s. If the next frame took longer, Unreal waited ten seconds for a second picture that a paused player never brings ("Blocking media playback timed out"). Proven at 12 frames a second: the old headlights movie froze both times, and the four new movies never did. In the new ones the first black picture lasts half a second and the rest is the same (`docks-films/film-start/FilmStart.zip`). New cuts get it by themselves from `encode.py` and `words.py`. **Any movie played on a media track needs a first picture that lasts longer than one slow frame.**
