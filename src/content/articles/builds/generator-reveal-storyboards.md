---
title: "Generator reveal storyboards"
type: "build"
canon: "Proposed"
summary: "Eleven boards for the generator scene before Gate 2: a 35 second film as the crew walks out into a lit lane, between the played takedown and the played run. Waiting on Jordan. Nothing is in Unreal."
aliases: ["Generator boards", "Generator reveal film"]
tags: ["production", "cinematics", "storyboards", "prologue", "docks"]
fields: {"area": "Prologue: the docks", "level": "LVL_MV_Prologue_Docks", "status": "Boards drawn, waiting on Jordan. The lines are not reviewed", "lead": "Cinematics Lead (Claude); Tony directs the cameras; Jordan frames the final ones", "updated": "2027-01-01"}
related: ["The generator", "Demo plan: The generator before Gate 2", "Docks cutscene storyboards"]
gallery: [{"src": "/images/generator-reveal-storyboards/film-or-play.jpg", "caption": "The same beat as a film and in play, to choose between.", "kind": "concept", "status": "Working", "date": "2027-01-01", "source": "/mnt/project-files/docks-storyboards/generator/"}, {"src": "/images/generator-reveal-storyboards/boards.jpg", "caption": "Eleven boards: eight of film, three of play.", "kind": "concept", "status": "Working", "date": "2027-01-01", "source": "/mnt/project-files/docks-storyboards/generator/"}, {"src": "/images/generator-reveal-storyboards/the-lit-lane.jpg", "caption": "Board 030: the whole lane runs off one generator.", "kind": "concept", "status": "Working", "date": "2027-01-01", "source": "/mnt/project-files/docks-storyboards/generator/"}]
---
## What this is
Jordan asked for a larger set piece where the crew is surprised and Lu knows the fix and "jumps up" ([[Demo plan: The generator before Gate 2]]). **Showing that as a short film is Claude's pick, not Jordan's.** In play, the camera sits behind the crew, so nobody would see the surprise or Lu stepping up.

The lines are in [[The generator]], a draft nobody has reviewed. On Miro: [Docks 8](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694573985917).

## Film or play: open for Jordan
The same beat is drawn both ways, [on Miro as Docks 9](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694574093003). Claude's pick is the film.

| | As a film | In play |
|---|---|---|
| Length | 35 seconds, can be skipped | The talk takes about 20 seconds, the rest is up to the player |
| Gains | Their surprise, Lu stepping up, and a clear look at the camera and the one generator | The player never loses control and finds the lane alone |
| Gives up | 35 seconds of control, right after the takedown | The faces and the cable. Some players walk out or miss Camera Four |
| Needs | Body acting for all three, cameras, the orange cable | Lines that wait for the player, a few seconds of grace from Camera Four, Lu walking to the box |

In play, Gabe's "All of it?" and Lu's "Even the crane" drop out, because they need the picture of the cable. The player's views, lens 22 to 24:

| View | Camera | Looks at |
|---|---|---|
| The light ahead | (32026, 23648, 182) | (32384, 23164, 140) |
| The lane | (32216, 23229, 186) | (33250, 22409, 135) |
| Towards Camera Four | (32319, 23310, 180) | (32297, 22086, 250) |
| Lu at the box | (31891, 23596, 178) | (32434, 23496, 125) |

**Timed cut:** `docks-storyboards/generator/generator-film-timed-cut.mp4`, 44 seconds: 3 of play, the 35 second film, 6 of play. Subtitles and temporary sounds, no voices.

## Shots
Unreal cm in the docks, where the camera starts. Lens as full-frame mm; multiply by 0.66 for the project's Cine Camera back.

| GNR | | What happens | Camera move | Seconds | Camera | Looks at | Lens |
|---|---|---|---|---|---|---|---|
| 005 | Play | The dwarf in the dark behind the cooler, his torch on the fence | As in play |  | (32424, 23778, 142) | (31967, 23267, 112) | 33 |
| 010 | Film | The crew slips along the dark side of the cooler, towards the light | Follows them about 1 m | 3 | (31557, 23330, 128) | (32245, 23308, 128) | 30 |
| 020 | Film | Light hits Gabe. He stops dead, his arm goes out | Still | 3 | (32632, 22987, 160) | (32404, 23090, 157) | 44 |
| 030 | Film | The whole lane, lit like a stage, and they are standing in it | Back and up 50 cm | 4 | (32138, 23159, 345) | (33550, 22450, 165) | 20 |
| 040 | Film | Camera Four starts to turn their way | Still; Camera Four turns | 3 | (32303, 22166, 330) | (32182, 21751, 452) | 62 |
| 050 | Film | Gabe and Wren flat to the container. Lu looks up at the lamps | In, about 40 cm | 5 | (32264, 22843, 158) | (32397, 23153, 148) | 36 |
| 060 | Film | Lu's look: work lights, cable, generator, crane | Forward along the cable, about 1.5 m | 4 | (33021, 22330, 48) | (34126, 22635, 330) | 21 |
| 070 | Film | Heads together in the dark: the plan | Still | 10 | (32100, 23781, 166) | (32240, 23471, 170) | 52 |
| 080 | Film | Lu is already at the access box. Control returns | Settles into the play camera | 3 | (32666, 23803, 178) | (32447, 23491, 122) | 29 |
| 090 | Play | The same frame as 030 with the lights out | As in play |  | (32138, 23159, 345) | (33550, 22450, 165) | 20 |
| 100 | Play | Past all their backs in the dark | As in play |  | (32152, 21875, 105) | (33185, 22240, 112) | 25 |

## How it hands over
- **Starts** when the dwarf is down and the player steps past the cooler. It can be skipped.
- **Ends** behind Lu at the access box, in the player's camera, with no cut.
- Skipping it puts the crew in the same places as its last shot.
- 090 repeats 030 exactly, so the only thing that changes is the light.

## What it needs
- **An orange cable** from the work lights to the generator and up the crane's leg, and two small work-light stands. Neither is in the level. Shot 060 depends on the cable.
- **Camera Four must not notice the crew during the film.** In 030 they stand inside its view.
- The guards and workers keep walking and digging, so play picks up where the film stops.
- Body acting for the stop, the pull back and the walk to the box is Tony's. Temporary stand-ins are fine if Tony knows.

## Gaps
- The lines fit the 35 seconds at a normal speaking pace, but nothing has been timed with voices. 070 is the tightest: 31 words in 10 seconds on one still shot, so it wants a second angle.
- Positions come from the docks as saved on Dec 24 plus the Dec 31 scene's own numbers. Check them in the editor.
- Faces, hair and clothes are stand-ins. So are the cooler, Camera Four, the access box and the truck's cab. The dwarf has no beard here.
- Frame Gabe better in 070; only his cheek shows.
- The Art Director review was a separate pass by the same Claude: `docks-storyboards/generator/ad-review.md`.
