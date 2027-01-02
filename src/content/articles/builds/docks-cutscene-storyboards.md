---
title: "Docks cutscene storyboards"
type: "build"
canon: "Proposed"
summary: "Storyboards, shot list and a rough timed cut for the docks cutscenes: the first gate, Ray at the second gate, the container at bay 4, the headlights, and the boat. 70 boards, every camera at a real position in the docks as saved on Dec 24. Waiting on Jordan."
aliases: ["Docks storyboards", "Docks shot list", "Docks timed cut"]
tags: ["production", "cinematics", "cameras", "storyboards", "prologue", "docks"]
fields: {"area": "Prologue: the docks", "level": "LVL_MV_Prologue_Docks", "status": "Boards drawn and timed, waiting on Jordan. Scripts are not reviewed yet", "lead": "Cinematics Lead (Claude); Tony directs the cameras; Jordan frames the final ones", "updated": "2026-12-25"}
related: ["The first gate", "The secondary gate", "The container", "The getaway", "Prologue story", "Opening pier storyboards"]
unreal: {"level": "LVL_MV_Prologue_Docks", "notes": "Nothing has been added to the level. A rough camera pass for the first gate, Ray at Gate 2 and the container is built in our own sequences, with its lights inside them."}
gallery: [{"src": "/images/docks-cutscene-storyboards/the-first-gate.jpg", "caption": "Storyboards: The first gate, 11 boards.", "kind": "concept", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-storyboards/boards/"}, {"src": "/images/docks-cutscene-storyboards/ray-at-gate-2.jpg", "caption": "Storyboards: Ray at the second gate, 22 boards.", "kind": "concept", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-storyboards/boards/"}, {"src": "/images/docks-cutscene-storyboards/the-container.jpg", "caption": "Storyboards: The container at bay 4, 19 boards.", "kind": "concept", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-storyboards/boards/"}, {"src": "/images/docks-cutscene-storyboards/the-headlights.jpg", "caption": "Storyboards: The headlights, 9 boards.", "kind": "concept", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-storyboards/boards/"}, {"src": "/images/docks-cutscene-storyboards/the-boat.jpg", "caption": "Storyboards: The boat, 9 boards.", "kind": "concept", "status": "Working", "date": "2026-12-24", "source": "/mnt/project-files/docks-storyboards/boards/"}]
---
## What this is
The boards follow the current drafts of the scenes, which nobody has reviewed. They board the moments, not the wording, so lines can change without redrawing. Faces, clothes and hair are stand-ins and not designs: character art is Tony's.

They were drawn over a 3D copy of the docks made from the actor list saved on Dec 24 and our own models. A camera on this list can be placed in Unreal at the position given and will see the same containers, gate, truck and boat.

On Miro: [the five docks storyboard frames](https://miro.com/app/board/uXjVEIc4HjA=/?moveToWidget=3458764694273216717), to the right of the opening boards.

## Script changes since the boards
Both gaps the boards found were drafted on Dec 24, after the boards and the timed cut were made.
- **[[The headlights]] now has a script.** It follows the nine boards in order, which were drawn without words, and adds a few short lines.
- **[[The getaway]] now matches the boards:** they arrive from the wrecked truck, and Lu has the case. The lines the boards cover haven't changed.

## Where the cutscenes hand over to play
Agreed on Dec 24 with the work on the last run in grey.

- **The first gate** ends in the player's camera behind Gabe. Sending Wren to her spot or Lu to the panel starts the loud or quiet exchange.
- **The headlights** ends with Gabe crouched tight against the trailer at (23786, 23584), hidden from the gunner. Wren is in the bay 3 opening at (22816, 22729). Ray and Lu, with the case, are at the back of the trailer.
- **The boat** starts at the quay ladder with "Where's the car?" and ends with the engine catching and Gabe throwing off the line.

## Rules the shots follow
- **Second gate:** the camera stays on the shack side. The crew keep to the right of the frame and Ray to the left, until Duff arrives and breaks it.
- **The case:** we see the glow on four faces before we see what makes it. CTN 040 is the pro.08 key frame.
- **The choice:** CTN 058 leaves the lower left clear for the dialogue wheel.
- **The headlights:** the soldiers are first seen from Gabe's seat, by the truck's own lamps. No shot shows them earlier.
- **The rifle:** the scope is only used for Gabe's look and Lu's look, so it reads as their eyes.
- The island's name is not settled, so no shot shows it on the manifest.

## Timed cut
`docks-storyboards/animatic/docks-animatic-v1.mp4` in the project files plays all of it, 7 minutes 14 seconds. Lines are subtitles only: no voices were made, because the scripts have not been reviewed. The sounds are the docks placeholders plus a few made for this cut. Both routes at the first gate and both of Gabe's answers at the container are shown one after the other, so a player sees a shorter version.

The subtitles are read straight from the scene pages. After a line is reworded, `docks-storyboards/source/cut2.py` makes the cut again with the new words.

The lengths below are the total time each shot is on screen in that cut. Several shots are used more than once.

## Temporary films
The headlights and the boat boards were cut into rough moving films on Dec 25, with extra shots where the script has more than the boards. See [[Docks rough films]].

## Ray and the truck as the game plays them (Jan 1, 2027)
The docks were cut again for the new lines and their recordings. Cameras are the ones below. Seconds are in brackets; the lengths in the tables further down are still the rough film's.

| Part | Shots, in order | Length |
|---|---|---|
| Gate 2: trying the door | 010 (4.5), 020 (7.5), 030 (3.9) | 16 s |
| The phone call | 040 (10.4), 050 (2.8), 060 (16.2) | 29 s |
| The offer | 070 (10.2), 080 (4.3), 090 (4.8), 110 (2.7), 100 (3.2), 110 (2.3), 100 (1.5), 110 (3.6), 100 (4.8), 110 (4.0), 100 (5.8) | 47 s |
| Duff | 120 (3.6), 100 (2.9), 130 (1.6), 140 (2.8), 150 (1.7), 160 (2.0), 170 (5.6) | 20 s |
| The punch | 180 (1.0), 190 (2.4), 200 (8.9) | 12 s |
| The kick | 210 (1.5), 220 (8.3) | 10 s |
| On the platform | 010 (5.1), 013 (9.5), 016 (4.5), 013 (6.3) | 25 s |
| The cut tape | 020 (2.4), 025 (10.2), 030 (3.2) | 16 s |
| The case | 035 (3.0), 040 (6.7), 050 (3.6), 052 (3.5), 054 (11.4), 056 (11.4), 057 (10.3), 054 (6.0) | 56 s |
| Answer: for the money | 059 (4.7), 054 (2.2), 059 (1.6) | 9 s |
| Answer: away from people | 059 (4.8), 054 (2.4) | 7 s |
| Leaving | 057 (3.3), 060 (3.8), 065 (3.6), 070 (4.5), 075 (3.0) | 18 s |

- New since the boards: GT2 100 comes back before Wren jumps down ("That's Duff. That's my boss."), CTN 013 comes back after CTN 016 ("I'm Ray."), and CTN 054 on Ray closes the "away from people" answer ("Thank you."). In the "for the money" answer, the last shot of Gabe is silent.
- The offer follows the script's new order. Every line plays on its speaker: Ray on GT2 100, Lu on GT2 110.
- CTN 058 isn't used. The wheel sits on CTN 059, where both answers begin.

## Rough cameras in Unreal
52 of these shots are built and rendered in Unreal (Dec 25), with no errors: the first gate, Ray at Gate 2 and the container. They are saved in our own new sequences only. The headlights and the boat wait for the last-run plan and the story calls about their scripts.

- **Where they are:** `/Game/Megavan/Levels/LVL_MV_Prologue_Docks_Content/Missions/PrologueDocks/Sequences/`, following [[TDD: Where things live in the Unreal project]]. Each scene has a `Rough` folder, such as `GT2/Rough/LS_GT2_Rough_Master`, with one sequence per shot under `Shots`. Shot numbers are the boards' own; Tony sets the final ones.
- **What is in a shot:** its own camera, and each person as a separate temporary figure posed as in the board, so either can be moved or swapped alone. In five shots people walk, using the game's mannequin.
- **What it leaves alone:** both docks maps and Tony's files. A shot shows or hides level pieces, such as bay 4's open doors, only while it plays.
- **Second pass (Dec 25):** 18 shots changed. The dark ones have soft lights inside their own sequences, named `Key_...`, at half the strength first planned (`LIGHT` 0.5). The two guards at Gate 1 stand ten metres further in, because the shut gate hid them.
- **Cameras that differ from the table below:** GT1_085 is up at roof height to see over the gate, GT2_030 pushes in a third as far, and CTN_040 starts higher so the case lid doesn't fill the view.
- **Rough film:** 6 min 9 s, cut from these renders with subtitles and placeholder sounds, no voices. It is `docks-storyboards/unreal-film/docks-rough-film.mp4` in the project files. `docks-storyboards/source/film.py` cuts it again if a line changes.
- **Still open:** figures don't move except where people walk. In GT1_090 the shut gate hides the guards that the board shows. In GT1_010 the roof hides them and reads quite blue.
- **Render gotcha:** a clip can open on one or two wrong frames, either the shot before or a case that is still empty. The film skips them.
- **Script gotchas:** a point light has no `set_mobility` of its own, so call it on the component. Removing a camera's binding also removes its component's, so collect the bindings first.
- **Files:** `docks-storyboards/unreal-jobs/` in the project files, `DocksCameras_v1.zip` then `DocksCameras_v2b.zip`, with run steps and undo inside.

## Shot list
Lenses are full-frame. The project's Cine Camera back is 23.76 x 13.365 mm, so multiply by 0.66 for the number to type in Unreal. Positions are Unreal centimetres.

### The first gate
Scene: [[The first gate]]. From the container roof the rifle goes round, and each of them sees the same thing. Then the player chooses loud or quiet.

| Shot | Framing | Camera | Lens | What happens | Length | Camera at, looking at |
|---|---|---|---|---|---|---|
| GT1 010 | Wide, behind the crew | Slow rise over their shoulders | 30 mm | Three on a container roof, with the whole port and the first gate below them. | 4 s | (45413, 27463, 800) to (43192, 28347, 190) |
| GT1 015 | Close, down the barrel | Still | 50 mm | Wren settles in behind the scope. She goes quiet. "Huh." | 10 s | (44617, 27632, 640) to (44774, 27579, 648) |
| GT1 020 | Medium, side on | Still | 38 mm | She takes her eye off the scope and passes Gabe the rifle. | 2 s | (44694, 27845, 735) to (44902, 27600, 694) |
| GT1 030 | Through the scope, Gabe's turn | Drifts with his breathing | 84 mm | Two orcs walk a full container across the yard between them, as if it were a bench. | 6 s | (44786, 27578, 655) to (41482, 28683, 150) |
| GT1 040 | Medium, side on | Still | 38 mm | Gabe passes it on to Lu. | 2 s | (44828, 27902, 740) to (44961, 27627, 694) |
| GT1 050 | Through the scope, Lu's turn | Finds a face, then holds | 860 mm | An orc turns to the light. His eyes glow yellow and he looks like he wants to die. | 9 s | (44786, 27578, 655) to (41609, 28997, 184) |
| GT1 060 | Three-shot, low, from the front | Still | 36 mm | "Oh, shit. We have to deal with that too." | 25 s | (44588, 27718, 668) to (44907, 27596, 697) |
| GT1 070 | Behind Gabe, near the game camera | Settles into the player's camera | 32 mm | Wren's spot on one side, Lu's panel on the other. The player picks by doing it. | 14 s | (45202, 27585, 790) to (43672, 28096, 240) |
| GT1 080 | Close on Lu. Loud route | Still | 58 mm | He thumbs a switch on his rig and the radios at the gate go dead. | 5 s | (44803, 27708, 712) to (44982, 27642, 690) |
| GT1 085 | Long lens. Loud route | Still | 190 mm | Down at the gate a guard frowns at his radio and shakes it. | 3 s | (44589, 27597, 520) to (42985, 28173, 128) |
| GT1 090 | Medium wide. Quiet route | Slow push in | 28 mm | Lu at the gate panel with Gabe covering him. The guards are in the same frame. | 5 s | (43896, 28681, 158) to (43658, 28222, 112) |

### Ray at the second gate
Scene: [[The secondary gate]]. The camera stays on the shack side of the gate. The crew keep to the right of the frame and Ray to the left, until Duff breaks the pattern.

| Shot | Framing | Camera | Lens | What happens | Length | Camera at, looking at |
|---|---|---|---|---|---|---|
| GT2 010 | Medium, side on to the door | Still | 35 mm | Gabe tries the door. It should be open. It does not move. | 5 s | (33257, 20051, 158) to (33110, 19679, 138) |
| GT2 020 | Close on the dead reader | Still | 36 mm | Lu listens to the reader. Its amber screen is dark, so there is nothing for him to talk to. | 9 s | (33376, 19511, 140) to (33178, 19575, 122) |
| GT2 030 | Wide, over Wren's shoulder | Slow push toward the shack | 24 mm | From the containers she can see what they can't: somebody is by the shack. | 4 s | (33556, 21266, 415) to (33155, 20080, 60) |
| GT2 040 | Medium, eye level with Ray | Still | 42 mm | A huge orc on an upturned crate, with a phone cord stretched to his ear. "Kiss the kids for me." | 10 s | (33540, 20437, 120) to (33242, 20726, 118) |
| GT2 050 | Close on Gabe | Still. Held too long | 70 mm | It gets to him, and it shows for a second. Then it is gone. | 3 s | (33209, 19940, 166) to (33182, 19784, 166) |
| GT2 060 | Close on Ray | Very slow push in | 45 mm | He hangs up and stares at the phone. "Like a goddamn forklift with a mortgage." | 15 s | (33466, 20656, 150) to (33261, 20715, 138) |
| GT2 070 | Two-shot, Ray small behind them | Still | 29 mm | "That's our guy." They have the wrong orc, and the frame lets us see him not notice them. | 9 s | (33549, 19602, 160) to (33380, 19893, 146) |
| GT2 080 | Medium wide, behind Lu | Follows him in | 35 mm | Lu walks over with his hands where Ray can see them. | 4 s | (33755, 20283, 140) to (33312, 20595, 120) |
| GT2 090 | Low and wide | Tilts up as Ray stands | 28 mm | Ray gets up, and keeps getting up. | 5 s | (33599, 20641, 42) to (33300, 20656, 150) |
| GT2 100 | Over Lu's shoulder, on Ray | Still | 48 mm | "I don't open gates. I lift." Two men having two different conversations. | 16 s | (33476, 20539, 176) to (33279, 20712, 184) |
| GT2 110 | Over Ray's shoulder, on Lu | Still | 48 mm | Lu makes the offer. Ray's shoulder fills the left of the frame. | 15 s | (33313, 20896, 206) to (33315, 20635, 172) |
| GT2 120 | Low, looking up at the containers | Still | 34 mm | Wren, on the radio: somebody is coming. One man, not a guard. | 3 s | (33216, 21085, 150) to (33532, 21139, 300) |
| GT2 130 | Wide and low | Drops with her | 26 mm | She lands beside Gabe with the rifle on her back. | 2 s | (33699, 20428, 50) to (33384, 20629, 108) |
| GT2 140 | Medium wide, from behind Ray's crate | Whip to the right | 30 mm | Duff rounds the stack out of breath. He looks at the gate first. | 3 s | (33199, 20884, 172) to (33647, 20420, 128) |
| GT2 150 | Wide, from where Duff stands | Still | 22 mm | All of it at once: Ray, three strangers, and his gate. | 2 s | (33734, 20381, 166) to (33251, 20418, 138) |
| GT2 160 | Close on Duff | Still | 52 mm | "What have you done, Ray?" He opens his mouth to explain something. | 4 s | (33569, 20375, 162) to (33702, 20392, 156) |
| GT2 170 | Close on Ray | Still | 55 mm | "Nothing. I didn't do anything." Ray looks at Duff, at the crew, at the phone. He is in trouble whatever he does. | 3 s | (33501, 20639, 185) to (33309, 20715, 193) |
| GT2 180 | Medium wide, side on | Still. One frame of shake | 32 mm | One punch. The hard hat leaves with it. | 1 s | (33498, 20621, 150) to (33634, 20359, 150) |
| GT2 190 | On the ground | Still | 24 mm | Duff is out cold. The hard hat rolls to a stop near the lens. | 2 s | (33552, 20210, 30) to (33649, 20393, 48) |
| GT2 200 | Medium, Ray with the crew facing him | Still | 28 mm | "God, that felt good." He shakes out his hand and makes his mind up. | 14 s | (33516, 20795, 172) to (33466, 20524, 158) |
| GT2 210 | Low, from the far side of the gate | Pulls back ahead of the door | 30 mm | He kicks it. The hinges tear and the steel comes down toward us. | 2 s | (32658, 19418, 92) to (33103, 19694, 118) |
| GT2 220 | Wide, from the far side | Eases back, then holds | 30 mm | Ray in the gap with the crew behind him. Everyone listens. Cranes, rain, no alarm. | 9 s | (32452, 19267, 140) to (33093, 19715, 150) |

### The container at bay 4
Scene: [[The container]]. Nothing rushes them. We see the glow on their faces before we see what makes it.

| Shot | Framing | Camera | Lens | What happens | Length | Camera at, looking at |
|---|---|---|---|---|---|---|
| CTN 010 | Wide, down the platform | Backs away ahead of them | 30 mm | They come up on the trucks from behind. Nobody is there. | 5 s | (21950, 23286, 285) to (22554, 22795, 245) |
| CTN 013 | Medium, Gabe and Ray | Still | 29 mm | "What truck?" Gabe hears it before he understands it. | 10 s | (22384, 22638, 318) to (22517, 22888, 308) |
| CTN 016 | Close two-shot, Lu and Wren | Still | 50 mm | "He isn't our man." "So he's just some guy." | 5 s | (22572, 22792, 318) to (22744, 22767, 314) |
| CTN 020 | Insert, the door seam | Slides along the cut | 42 mm | The security tape is sliced clean through. | 2 s | (22613, 23217, 292) to (22682, 23276, 284) |
| CTN 025 | Medium wide at the doors | Still | 30 mm | Declan said to stay out of the back. Gabe wants to know it is the right truck. | 11 s | (22120, 23276, 300) to (22585, 23118, 262) |
| CTN 030 | From inside the dark trailer | Still | 20 mm | Ray leans on the bars and the doors swing open on the crew. | 3 s | (22944, 23473, 343) to (22578, 23216, 268) |
| CTN 035 | Medium, behind Gabe | Slow push in | 32 mm | Cases to the roof, plain and heavy. He snaps the latches on one. | 4 s | (22623, 23191, 330) to (22880, 23375, 285) |
| CTN 040 | Low, from behind the open lid (pro.08) | Rises a little with the light | 21 mm | Pearl and jade light on four faces. We still can't see what makes it. | 7 s | (22975, 23415, 374) to (22821, 23334, 326) |
| CTN 050 | Insert, down into the case | Slow push in | 42 mm | Rows of injectors in foam, and on every one the claw: two crossed slashes. | 4 s | (22879, 23348, 334) to (22903, 23377, 302) |
| CTN 052 | Close on Wren | Still | 56 mm | "That's the dragons' mark." She says it as if she hoped nobody would hear. | 3 s | (22916, 23438, 350) to (22784, 23425, 317) |
| CTN 054 | Close on Ray | Still. Held | 50 mm | He knows these. A few quiet words over the case that nobody asks about. | 20 s | (22954, 23370, 358) to (22825, 23237, 350) |
| CTN 056 | Close on Lu and the manifest | Still | 41 mm | He tilts the manifest to the glow. The island's name is not settled, so we don't show it. | 14 s | (22947, 23395, 362) to (22846, 23340, 315) |
| CTN 057 | Four-shot, from the front of the trailer | Still | 21 mm | Wren wants to leave and won't say why. Lu was paid to drive. Ray wants it burned. | 18 s | (23008, 23343, 372) to (22825, 23338, 322) |
| CTN 058 | Medium on Gabe, the others looking at him | Still | 20 mm | The player picks what Gabe says. The lower left is kept clear for the wheel. | Player's time | (22983, 23397, 382) to (22823, 23366, 336) |
| CTN 059 | Close on Gabe | Still | 52 mm | His answer, either way: they are taking the truck. | 16 s | (22944, 23390, 356) to (22830, 23374, 330) |
| CTN 060 | Wide, from behind the cases | Still | 21 mm | The others file out. Lu is the last one near the open case. | 4 s | (23010, 23338, 352) to (22759, 23337, 306) |
| CTN 065 | Medium wide, on the platform | Leads him out | 30 mm | He walks out with it held against his side. | 5 s | (22260, 23000, 290) to (22584, 23228, 262) |
| CTN 070 | Medium, Wren between the two men | Still | 31 mm | "It fell off the truck." Gabe looks at her a moment longer than he needs to. | 8 s | (22675, 22973, 316) to (22470, 23142, 284) |
| CTN 075 | From inside, facing the doors | Still | 21 mm | Ray swings the doors shut and the light narrows to nothing. | 3 s | (22963, 23432, 372) to (22669, 23259, 278) |

### The headlights
Scene: [[The headlights]]. The truck shows Gabe what is waiting for them. Boarded without words, before the script was drafted.

| Shot | Framing | Camera | Lens | What happens | Length | Camera at, looking at |
|---|---|---|---|---|---|---|
| HDL 010 | Medium, back at the shack | Still | 38 mm | Duff is awake, with no hard hat, and he is on the phone Ray was using. | 3 s | (33376, 20647, 152) to (33219, 20775, 150) |
| HDL 020 | Medium wide, low, on the platform | Still | 30 mm | The alarm reaches the dock and every head turns the same way. | 2 s | (22435, 22673, 235) to (22478, 23101, 262) |
| HDL 030 | Medium wide, at the cab | Rises with him | 30 mm | Gabe climbs into the cab. The lane ahead of the truck is black. | 3 s | (24671, 23650, 120) to (24126, 23826, 190) |
| HDL 040 | Close, across the cab | Still | 28 mm | He turns the key. The engine catches and the dash comes up. | 3 s | (24171, 23990, 250) to (24128, 23888, 243) |
| HDL 050 | From behind the wheel, through the windscreen | Still | 29 mm | The headlights come on, and a line of soldiers is standing in them. | 4 s | (24025, 23913, 270) to (25718, 24647, 160) |
| HDL 060 | From behind the line | Still | 32 mm | Their side of it: two lights, one man, and nowhere for him to go. | 1 s | (26369, 24883, 166) to (24476, 24116, 150) |
| HDL 070 | Inside the cab | Hard shake | 24 mm | They open fire. The windscreen stars and Gabe goes down below the wheel. | 2 s | (24029, 23906, 266) to (24308, 24003, 236) |
| HDL 080 | Low, at the front wheel | Drops with the truck | 26 mm | A tyre blows. This truck is not going anywhere. | 1 s | (24489, 23686, 38) to (24118, 23866, 95) |
| HDL 090 | Medium wide, tight to the trailer | Settles into the player's camera | 28 mm | Gabe drops out and gets behind the wheels. The player has control. | 3 s | (23533, 23323, 112) to (23868, 23645, 98) |

### The boat
Scene: [[The getaway]]. The quay runs out. It ends with the engine catching and the line thrown off, and the boat run takes over.

| Shot | Framing | Camera | Lens | What happens | Length | Camera at, looking at |
|---|---|---|---|---|---|---|
| GET 010 | Wide, from the water | Still | 36 mm | The quay just stops. Four of them at the edge with nothing in front. | 3 s | (18819, 11498, -165) to (18949, 12342, 72) |
| GET 020 | Behind them, looking out | Still | 28 mm | Black water with rain on it. "Where's the car?" | 2 s | (18810, 12818, 200) to (19241, 11739, -50) |
| GET 030 | Medium two-shot, Gabe and Ray | Still | 40 mm | "What car?" "Any car!" | 5 s | (19984, 12642, 172) to (19771, 12819, 172) |
| GET 040 | High, over the edge | Tilts down his arm | 24 mm | Ray points down the ladder. SEA SEC, a light on, and nobody aboard. | 3 s | (19388, 12833, 275) to (19988, 12539, -60) |
| GET 050 | Medium two-shot, Wren and Lu | Still | 42 mm | "That's a cop boat." "Even better." | 7 s | (19819, 12593, 160) to (19654, 12764, 158) |
| GET 060 | Wide, from the stern | Still | 26 mm | Down the ladder and aboard. Ray has to duck to get inside. | 3 s | (19492, 12076, -95) to (19915, 12494, -190) |
| GET 070 | Insert, at the sun visor | Still | 29 mm | He flips the visor and a key ring drops into his palm. | 5 s | (20213, 12660, -74) to (20228, 12578, -71) |
| GET 080 | Medium two-shot, through the front glass | Still | 30 mm | "You drive." "It's a boat." "Then you steer." | 8 s | (20351, 12724, -64) to (20167, 12594, -116) |
| GET 090 | Wide, from the water | Starts to drift with the boat | 25 mm | The engine catches and Gabe throws off the line as headlights reach the quay. The boat run starts. | 5 s | (19678, 11821, -38) to (19854, 12554, -150) |

## Things to settle
- **Does the crew see the boat before Ray points?** The boards hide it: they reach the quay west of the stern, and GET 040 is the first look. The ladder and the boat are where the level has them, so in play the crew would come from the yard side.
- **Ray's punch (GT2 180)** is on screen for under a second on purpose. Duff lands out of the light, and we only see the boots and the hat.
- **The visor and keys (GET 070)** are drawn where our boat model puts them. The model's visor part has its centre at the boat's origin, so check it hangs in the right place in Unreal before this shot is framed.
- **The Kelvane container the two orcs carry (GT1 030)** needs a carried container and a walk for two workers. Neither exists yet.
- **The bullet holes and the burst tyre (HDL 070, HDL 080)** need effects that do not exist yet.
- The first cut runs long because it plays both routes and both answers. Pacing is Tony's to tighten in the sequencer, as with the opening.
