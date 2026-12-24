---
title: "The headlights"
type: scene
voice: {code: HDL, used: {DUF: 3, GAB: 10, LU: 3, RAY: 7, SHI: 1, WRN: 9}}
canon: Proposed
summary: "Writer pass 1 (Dec 24): Duff wakes and calls it in, Gabe starts the truck, and its headlights land on a line of soldiers. Then the lines for the playable part: Gabe pinned, Wren's shot, and the run to the end of the quay."
tags: ["prologue"]
fields:
  mission: "[[Prologue: the docks]]"
  kind: cutscene
  location: "The Pac docks, bay 4 and the truck lane, [[Mega Van]]"
  cast: "[[Gabe]], [[Wren]], [[Lu]], [[Ray Drake]], [[Duff]], a shift lead"
  status: Written
---
## Overview

**Script pass 1 (Dec 24).** This scene had no script. Every line is proposed; Jordan will rewrite them.

Beat 15, straight after [[The container]]. Duff wakes up and raises the alarm to save himself. Gabe gets into the cab and starts the engine, and the truck's own headlights show a line of soldiers standing in the dark lane. They open fire, a tyre blows, and the truck is finished ([[Prologue story]], section 9).

The cutscene is nearly silent on purpose. The reveal is the light, not a line. It ends with Gabe crouched behind the cab, and then the player has control.

## Script

```script
EXT. THE SECOND GATE, THE GUARD SHACK - NIGHT

DUFF is back on his feet, just about, one hand on the shack wall. Hard hat gone, blood on his lip. He has the wall phone Ray was using.
DUFF (into the phone): Control, it's Duff. I've been hit. There's people in the yard. DUF_HDL_001 # vo: DUF_HDL_001
DUFF (into the phone): No. No, I didn't see who. DUF_HDL_002 # vo: DUF_HDL_002
He looks at the broken gate. He shuts his eyes.
DUFF (into the phone): The shed. Bay four. DUF_HDL_003 # vo: DUF_HDL_003
EXT. THE LOADING DOCK - CONTINUOUS
A klaxon. On the platform, four heads turn the same way.
WREN: That's us. WRN_HDL_001 # vo: WRN_HDL_001
RAY: That's everybody. RAY_HDL_001 # vo: RAY_HDL_001
GABE: Then we're leaving. Wren, watch our backs. The rest of you, be ready to climb on. GAB_HDL_001 # vo: GAB_HDL_001
He drops off the end of the platform and runs for the cab.
INT. THE CAB - CONTINUOUS
Gabe climbs up behind the wheel. Ahead of the glass, the lane is pure black.
A key is already in the ignition. He looks at it for half a second.
GABE (to himself): Whoever you are, I owe you a beer. GAB_HDL_002 # vo: GAB_HDL_002
He turns it. The engine coughs, catches, and settles into a deep, healthy rumble.
GABE: There she is. GAB_HDL_003 # vo: GAB_HDL_003
He pulls the lights on.
A line of soldiers is standing in them. Shoulder to shoulder, rifles up, squinting.
Nobody moves. The wipers go across once.
GABE (very quietly): Evening. GAB_HDL_004 # vo: GAB_HDL_004
EXT. THE TRUCK LANE - CONTINUOUS
Seen from behind the soldiers. Two headlights, one man, and nowhere for him to go. FRO_HDL_001
SHIFT LEAD: Fire. SHI_HDL_001 # vo: SHI_HDL_001
INT. THE CAB - CONTINUOUS
The windscreen stars and goes white. Gabe drops below the wheel. Metal screams.
EXT. THE TRUCK LANE - CONTINUOUS
A front tyre blows. The whole cab drops on one corner.
Gabe falls out of the far door and crawls in tight behind the wheels.
GABE (into the radio): We're not driving out of here. GAB_HDL_005 # vo: GAB_HDL_005
(Control passes to the player.)
```

## Pinned, and Wren's shot

Playable. The shared pinned-down lines in [[The docks run: barks]] still work here. These are the ones for this moment only.

| Trigger | Speaker | Variants |
|---|---|---|
| Gabe is pinned, first seconds | Gabe | "One of them's got me cold. Wren, where are you?" # vo: GAB_HDL_006 GAB_HDL_006 |
| Answering | Wren | "Empty bay, right behind you. Stay down." # vo: WRN_HDL_002 WRN_HDL_002 |
| Player is Wren, sees the gunner | Wren | "There he is. In the lights." # vo: WRN_HDL_003 WRN_HDL_003 |
| Player waits too long to swap | Gabe | "Any time, Wren!" # vo: GAB_HDL_007 GAB_HDL_007 / "I'm running out of truck here!" # vo: GAB_HDL_008 GAB_HDL_008 |
| The gunner drops | Wren | "He's down. Gabe, move!" # vo: WRN_HDL_004 WRN_HDL_004 |
| Gabe climbs into the empty bay | Gabe | "Out the back. Everybody, go!" # vo: GAB_HDL_009 GAB_HDL_009 |
| Lu, with the case | Lu | "I have it. Don't ask, just run." # vo: LU_HDL_001 LU_HDL_001 |

## The run to the end of the quay

Playable. Ray runs ahead and waits at the corners.

| Trigger | Speaker | Variants |
|---|---|---|
| Down the back steps | Ray | "End of the quay! There's a way out!" # vo: RAY_HDL_002 RAY_HDL_002 |
| Answering | Gabe | "There'd better be a car!" # vo: GAB_HDL_010 GAB_HDL_010 |
| More soldiers come through behind | Wren | "Behind us! Lots of them!" # vo: WRN_HDL_005 WRN_HDL_005 / "Don't stop. Don't look." # vo: WRN_HDL_006 WRN_HDL_006 |
| Where the two ways split | Ray | "Quay's quicker, but it's lit up. Or we go through the stacks." # vo: RAY_HDL_003 RAY_HDL_003 |
| Player takes the lit quay | Lu | "I see we're being bold." # vo: LU_HDL_002 LU_HDL_002 |
| Player takes the dark stacks | Wren | "Two in here somewhere. Goblins." # vo: WRN_HDL_007 WRN_HDL_007 |
| The spotlight finds them | Lu | "It's on us. Get something between you and that light!" # vo: LU_HDL_003 LU_HDL_003 |
| Ray, waiting at a corner | Ray | "Here! Over here!" # vo: RAY_HDL_004 RAY_HDL_004 / "Come on, come on!" # vo: RAY_HDL_005 RAY_HDL_005 / "This way!" # vo: RAY_HDL_006 RAY_HDL_006 |
| Player stops or falls behind | Wren | "Gabe! Keep up!" # vo: WRN_HDL_008 WRN_HDL_008 / "Not here. Go!" # vo: WRN_HDL_009 WRN_HDL_009 |
| The end of the quay in sight | Ray | "That's it! Straight ahead!" # vo: RAY_HDL_007 RAY_HDL_007 |

## Writer notes

- **From Jordan, Dec 23:** Duff raises the alarm to save himself; the headlights come on and soldiers are standing there; it is obvious at once that they aren't getting out in the truck; the pinned moment and the swap to Wren; they run back and out.
- **For Jordan to decide: what Duff gives away.** He saw exactly who hit him and says he didn't, and he knows which bay without being told. An attentive player can work out that something is off, which feeds [[Who loaded the truck]]. It also keeps Ray's name out of it, so the two of them have something to settle later. Recommended. The plain version: cut "No, I didn't see who" and "Bay four" becomes "They're by the trucks."
- **For Jordan to decide: the key in the ignition.** The truck was "loaded and ready to go", so somebody left it for them. Gabe thanks a man he has just watched get knocked out, and doesn't know it.
- **Gabe's "Evening."** is the only joke. The silence before it matters more than the word.
- **Ray doesn't say "boat".** "There'd better be a car" hands over to "Where's the car?" at the top of [[The getaway]].
- **Lu's exit check never happens.** They don't get far enough for it.
- **Soldiers:** the shift lead is a human guard, the type that gives the orders in [[The docks run: barks]]. The goblin line fits the grey plan in [[Docks last run: truck to boat]].

## Production

Status: Written (pass 1, Dec 24). It follows the nine boards HDL 010 to HDL 090 in [[Docks cutscene storyboards]], in the same order. The playable part follows [[Docks last run: truck to boat]], which Jordan hasn't answered yet, so the split and the spotlight lines depend on that plan.
