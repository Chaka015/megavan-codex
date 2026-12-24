---
title: "The walk to the checkpoint"
type: scene
voice: {code: WTC, used: {CRW: 1, GAB: 7, LU: 7, WRN: 4}}
canon: Proposed
summary: "Writer pass 1 (Dec 17): walk and talk from the Otter across the forecourt and the market row to the Pac checkpoint. Gabe and Lu needle each other, Gabe tries Wren on Declan, and Lu briefs the checkpoint."
tags: ["prologue"]
fields:
  mission: "[[Prologue: the pier]]"
  kind: walk-and-talk
  location: "[[Victoria harbourfront]]: the Otter forecourt, the market row, the Pac checkpoint approach"
  cast: "[[Gabe]], [[Wren]], [[Lu]]"
  status: Written
---
## Overview

**The story changed on Dec 23 and this script hasn't caught up.** The player has some control and exploration here. It now starts straight from the bar. See [[Prologue story]].

Beat 3, second part, between [[Outside the Otter]] and [[The seaplane checkpoint]]. Jordan's order for the Victoria half (Dec 17): bar scene, go outside, meet the crew, walk and talk, security gates, seaplane. This is the walk and talk. The three of them cross the forecourt past the fountain and the keyboard busker, go down the market row, and end at the red SECURITY sign.

Written to work either way: as a playable walk (lines fire from trigger volumes along the route, and pause if Gabe stops or wanders off) or as a camera-led walk. Which one is still Jordan's call.

## Script

```script
EXT. THE OTTER FORECOURT - NIGHT

The three of them cross the plaza. Wet stone. The fountain. The keyboard busker playing to nobody under a globe lamp.
LU: So. How long since the last job, Gabriel? # vo: LU_WTC_001
GABE: Define job. # vo: GAB_WTC_001
LU: Something you were paid for. And then didn't drink. # vo: LU_WTC_002
GABE: You keep count of everybody, or am I special? # vo: GAB_WTC_002
LU: You're the only one who makes it interesting. # vo: LU_WTC_003
Gabe drops a coin in the busker's case without breaking step.
EXT. THE MARKET ROW - CONTINUOUS
Shuttered booths. The TONICS neon. A noodle cart still steaming. Above the row, a screen runs the HARBOUR 11 glow pictures with the sound off.
GABE (to Wren): How'd Declan find you? # vo: GAB_WTC_003
WREN: He didn't. I found him. # vo: WRN_WTC_001
GABE: Lucky him. # vo: GAB_WTC_004
WREN: That's what I told him. # vo: WRN_WTC_002
Gabe nods at the case.
GABE: And what's in there? # vo: GAB_WTC_005
WREN: Our side of the argument. # vo: WRN_WTC_003
LU: If anyone asks, it's survey equipment. # vo: LU_WTC_004
GABE: Survey of what? # vo: GAB_WTC_006
LU: Nobody ever asks that part. # vo: LU_WTC_005
EXT. THE CHECKPOINT APPROACH - CONTINUOUS
The big red SECURITY sign comes up over the booths. Sodium floods. A queue of two.
LU (quieter): Pacific Crown checkpoint. Goblins on the gate after ten. They scan the case, they look at your card, you look bored. # vo: LU_WTC_006
GABE: I'm always bored. # vo: GAB_WTC_007
LU: Then for once you'll be good at something. # vo: LU_WTC_007
WREN: Can you two stop? # vo: WRN_WTC_004
GABE and LU (together): No. # vo: CRW_WTC_001
Wren almost laughs. She shifts the case to her other hand and joins the queue.
```

## Writer notes

- **Built on:** Jordan's Dec 17 order (bar, outside, meet the crew, walk and talk, security gates, seaplane), the built route on the pier (the forecourt with its fountain, globe lamps and keyboard busker, the market row with the TONICS neon and the noodle cart, the checkpoint's red SECURITY sign and sodium floods), and the cast notes: Lu and Gabe bicker like an old divorced couple, Lu just wants to get paid, Wren won't take Gabe's shit and Gabe respects that.
- **Sets up the checkpoint:** Lu's "survey equipment" is the line he gives the X-ray operator in [[The seaplane checkpoint]], and his briefing tells the player what is about to happen there.
- **Wren on Declan:** "I found him" says nothing true or false about the window. Her doubt stays where [[Outside the Otter]] left it.
- **Proposed, needs Jordan's yes:** every line, the screen over the market row running the glow pictures, and "goblins on the gate after ten".

## Open questions

- Playable or camera-led. Playable would give the player control in Victoria beyond the bar, which the TDD doesn't plan for yet.
- How long the route is in the built level. The script runs about 60 to 75 seconds spoken; a longer route needs a few more lines or ambient beats.

## Production

Status: Written (pass 1). Needs trigger volumes or a camera path along the forecourt, the market row and the checkpoint approach (the route is built), the busker's music, and the screen content over the market row (Art Director).
