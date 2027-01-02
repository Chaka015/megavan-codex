---
title: "The generator"
type: scene
voice: {code: GNR, used: {DWA: 3, DWK: 6, GAB: 7, GRD: 5, LU: 9, WRN: 4}}
canon: Proposed
summary: "Third draft (Jan 1): a dwarf guard behind a roaring cooler, then a cutscene from his knockout to Lu's hack, as the crew walks out into a whole lane lit from one generator. Lu freezes the camera, the lights die, and the crew runs past behind everybody's backs."
tags: ["prologue"]
decisions:
  - date: 2027-01-01
    text: "The generator scene is a cutscene from the knockout of the dwarf guard to the start of Lu's hack. From the hack on it is playable."
    quote: "Cutscene from knockout to hack - from the hack and on   Should be playable"
  - date: 2027-01-01
    text: "Lu gets a line as he plugs in at the access box, answering Wren: not every problem needs a bullet. The exact wording is still a draft."
    quote: "a dialogue line from him saying something like 'we don't have to solve every problem with a bullet.'"
fields:
  mission: "[[Prologue: the docks]]"
  kind: gameplay
  location: "The Pac docks, before the second gate, [[Mega Van]]"
  cast: "[[Gabe]], [[Wren]], [[Lu]]"
  status: Written
---
## Overview

**Third draft (Jan 1).** Every line is proposed. Jordan decided that it is a cutscene from the knockout to the hack, and played from the hack on. Lu's "Nobody heard that" moved from play into the cutscene, and Jordan asked for Lu's line about bullets at the access box. No other words have changed since the second draft. The boards are on [[Generator reveal storyboards]].

The scene is Jordan's: [[Demo plan: The generator before Gate 2]]. The dwarf guard comes first. Then the crew looks right and stops, because nobody expected this, and Lu knows what to do. It comes after [[Riding the cameras]] and ends before [[The secondary gate]]. Nobody is hurt and no alarm goes off if it's done well.

The lines carry the rules, so the player never needs a manual: the cooler hides their noise, the camera comes before the lights, Wren is the quicker way, and both tricks run out.

## The guard by the cooler

| Trigger | Speaker | Variants |
|---|---|---|
| The crew comes within about 19 m of him | Wren | "One guard. Dwarf. Behind the cooler." # vo: WRN_GNR_001 |
| Straight after | Gabe | "He won't hear us over that. Wait for his torch to turn." # vo: GAB_GNR_001 |
| The dwarf, alone with the noise, before anybody reaches him | Dwarf | "Can't hear a damn thing back here." # vo: DWA_GNR_001 / "Always me by the fan." # vo: DWA_GNR_002 / "Loud." # vo: DWA_GNR_003 |

## Script

The cutscene, about 44 seconds. It starts as the dwarf goes down, whoever took him out, and ends as Lu plugs in. It can be skipped. If anybody is searching or an alarm is on, it doesn't play and everything stays playable.

```script
EXT. THE PAC DOCKS, BEHIND THE COOLER - NIGHT

A torch hits the wet concrete and rolls. Behind it the dwarf lies still. The cooler roars on.
Gabe kneels to check him. Wren and Lu come up out of the dark and look back the way they came. Nobody is coming.
LU: Nobody heard that. I barely heard that. # vo: LU_GNR_005
They leave him there and slip along the dark side of the cooler, one behind the other. Ahead, a hard white light lies across the wet concrete.
Gabe steps out past the corner first. The light hits him full in the face. He stops dead and his arm goes out. Wren walks into it.
WREN: Whoa. What is all this? # vo: WRN_GNR_002
The whole lane, lit like a stage. A dug-up rail, orange barriers, three orcs digging, two guards walking up and down. Above it all, the crane, lit to the top. And three people standing in the open at the edge of it.
On a post by the fence, a camera starts to turn their way.
GABE: They've lit up the whole lane. We're not walking through that. # vo: GAB_GNR_002
He pulls Wren back round the corner, flat against the container. Lu hasn't moved. He isn't looking at the guards. He is looking up at the lamps.
LU: It's all on one generator, though. Give me a minute with that box. # vo: LU_GNR_001
Through Lu's eyes, an orange cable runs from the work lights, across the concrete, to one yellow machine, and from there up the leg of the crane.
GABE (off): All of it? # vo: GAB_GNR_004
LU (off): Even the crane. One plug, Gabriel. # vo: LU_GNR_006
Back in the dark, heads together. For once Lu is the one in a hurry.
LU: I freeze the camera first. Then I put their lights out. # vo: LU_GNR_002
WREN: Or I put them out. But they'll find a bullet hole quicker. # vo: WRN_GNR_003
GABE: Either way, when it goes dark, we run. # vo: GAB_GNR_005
Lu is already at the access box, and he doesn't look round.
LU: We don't have to solve every problem with a bullet. # vo: LU_GNR_009
He plugs in, and the screen lights his face. The camera settles in behind him, the board opens, and the player has control.
```

## Running past

| Trigger | Speaker | Variants |
|---|---|---|
| The still is up | Lu | "Security's watching a photograph. We have about a minute." # vo: LU_GNR_003 |
| The lights are out and everybody is walking over to look | Gabe | "They've all got their backs to us. Go." # vo: GAB_GNR_003 |
| Security notices the still, and they aren't past yet | Lu | "They've stopped believing my photograph. Let them get bored, then I'll take another." # vo: LU_GNR_004 |
| The generator runs again, and they aren't past yet | Wren | "Lights are back. Get down." # vo: WRN_GNR_004 |

## At the dead generator

The guards and workers, heard from behind while the crew runs. Nobody suspects anything yet, so these stay puzzled, never alarmed. If anybody is on alert, none of them play.

| Trigger | Speaker | Variants |
|---|---|---|
| The lights go out | Dock workers | "Light went." # vo: DWK_GNR_001 / "Crane's gone too." # vo: DWK_GNR_002 / "Wasn't me." # vo: DWK_GNR_003 |
| The guards turn to look | Guards | "Who touched it? Which one of you touched it?" # vo: GRD_GNR_001 / "Not again." # vo: GRD_GNR_002 |
| Standing round it, after Lu's overload | Guards | "It's hot. Don't touch it. I said don't touch it!" # vo: GRD_GNR_003 / "Try it again. Now try it again." # vo: GRD_GNR_004 |
| Standing round it, after Wren's shot | Guards | "There's glass everywhere. Did it blow?" # vo: GRD_GNR_005 |
| Standing round it | Dock workers | "You gotta kick it." # vo: DWK_GNR_004 / "We still on the clock?" # vo: DWK_GNR_005 |
| The generator runs again by itself | Dock workers | "I fixed it." # vo: DWK_GNR_006 |

## On the far side

Once everybody is past the camera, unseen. One pair plays, depending on how the lights went out.

| Trigger | Speaker | Variants |
|---|---|---|
| Past it, after Lu's overload | Gabe | "One plug." # vo: GAB_GNR_006 |
| Answering | Lu | "I did say." # vo: LU_GNR_007 |
| Past it, after Wren's shot | Gabe | "One bullet." # vo: GAB_GNR_007 |
| Answering | Lu | "It works. It isn't elegant." # vo: LU_GNR_008 |

## Goals on screen

| Goal | Until |
|---|---|
| Take out the guard by the cooler | he is down |
| Freeze the camera (after the cutscene, with Lu already at the box) or Get Lu to the box and freeze the camera (when no cutscene played) | the still is up |
| Kill the generator: Lu or Wren | the lights are out |
| Run to Gate 2 while they look away | the crew is past the camera |
| Get to Gate 2 | they are there |

If the still or the generator runs out first, the goal goes back to the one that is needed. Running straight for Gate 2 ends them all. If somebody shoots the camera out, there is nothing to freeze and the goal goes straight to the generator.

After a still is found out, security watches that camera for 25 seconds and no new one is possible. That is why Lu says to let them get bored.

## Writer notes

- **Gabe's "backs to us" line** repeats Jordan's own picture of the scene: "you're running by the backs of everybody".
- **Lu calls it a photograph,** not a still or a loop. It is the plainest word, and it suits his age.
- **Where the cutscene starts and ends is Jordan's call** (Jan 1): "Cutscene from knockout to hack - from the hack and on Should be playable".
- **The torch comes first** because it fits every way the dwarf can go down, by any of the three.
- **The surprise is that they're already in it.** They don't peek. Gabe walks out into the light and has to get everybody back.
- **Lu jumping up:** at the second gate he asks "Why me?". Here nobody has to ask him. The others look at the guards, and he looks at the wiring.
- **"One plug"** is Lu being pleased with himself, and it comes back on the far side. A generator has no single plug; note it for translators.
- **The dwarf says the rule for us.** If he can't hear a thing, neither can anybody else. His lines stop once he has noticed somebody.
- **"I fixed it"** is a dosed orc taking credit for a generator that restarted by itself.
- **After Wren's shot the guards take the broken glass for a fault,** because in the game no alarm goes off. Wren's "they'll find a bullet hole quicker" still holds: the lights are back sooner. If a shot should ever raise the alarm, that line changes.

## Production

Status: Written, third draft. No voices recorded.
