---
title: "The first gate"
type: scene
voice: {code: GT1, used: {GAB: 20, LU: 24, WRN: 21}}
canon: Proposed
summary: "Writer pass 2 (Dec 24): Wren scopes the yard and passes the rifle round. Dosed orcs carry containers by hand. Then the player picks loud or quiet, and going loud means Lu jams the radios first."
tags: ["prologue"]
fields:
  mission: "[[Prologue: the docks]]"
  kind: dialogue tree
  location: "The Pac docks, first gate, [[Mega Van]]"
  cast: "[[Gabe]], [[Wren]], [[Lu]]"
  status: Written
---
## Overview

**Script pass 2 (Dec 24).** Redrafted to the beats Jordan talked through on Dec 23, after Jordan approved the level review's fixes. Every line is proposed; Jordan will fine-tune them.

Beat 8 (concept pro.06). From the container roof above the first gate, Wren scopes the yard and passes the rifle round so everyone looks. Two orcs carry a whole shipping container between them, with more doing the same. Their eyes glow yellow and look sad or angry, because the dosing hurts. Nobody understands what they are looking at, and nobody explains it (Prologue Story, section 5).

Then the player's call. Each companion pushes the way that suits them, and the choice itself is made in play, not in a menu (Gameplay Design, section 6): have Wren shoot from the roof (loud), or put Lu on the gate panel (quiet). The two short knots at the end play when the player commits to one.

**The look is now one cutscene of 50 seconds** (Jordan, Dec 28: "Cutscene, then play"). It runs from the top of the stairs through `plan`; the shots are on [[Gate 1: the orcs and the container]]. Play returns with Wren on the roof and Gabe and Lu at the green light.

## Dialogue tree

```ink
-> recon

== recon ==
All three are on the roof. Below, orcs are already carrying containers. # shot: GT1_120
Wren settles and puts her eye to the scope. # shot: GT1_130
WREN: Two on the gate. Goblins. Camera on the post. # vo: WRN_GT1_001
The two goblins have their backs to the gate. They are watching the orcs. The scope drifts to what they see. # shot: GT1_140
WREN: Huh. # vo: WRN_GT1_002
GABE: What? # vo: GAB_GT1_001
WREN: Look. # vo: WRN_GT1_003
She passes the rifle to Gabe. In the scope, two orcs walk a full container across the yard between them, steady, like it is a bench.
GABE: That's a full can. Two of them. They're carrying it. # vo: GAB_GT1_002
The yard in full, with more of them at work. One container leaves the truck, one crosses, one goes down by the crane, and two orcs walk back for the next. # shot: GT1_150
Gabe passes the rifle to Lu. In the scope, an orc turns toward the light. His eyes glow yellow. # shot: GT1_160
LU: Look at their eyes. # vo: LU_GT1_001
WREN: Yellow. All of them. And every one of them looks like he wants to die. # vo: WRN_GT1_004
LU: They're hurting. # vo: LU_GT1_002
Lu hands the rifle back to Wren. # shot: GT1_170
GABE: Oh, shit. We have to deal with that too. # vo: GAB_GT1_003
-> plan

== plan ==
Gabe and Lu head down toward the green light. Wren stays on the roof. # shot: GT1_180
WREN: I can drop one from up here. The other one's going to see it. # vo: WRN_GT1_005
LU: Or I open the gate, and nobody drops. # vo: LU_GT1_003
GABE: Get ready. Both of you. # vo: GAB_GT1_004
-> END

// Gameplay picks the route: Unreal jumps to one of these knots when the player
// has Wren shoot from the roof (loud) or puts Lu on the gate panel (quiet).
== on_loud ==
GABE: Wren, take the shot. When he drops, we go. # vo: GAB_GT1_010
LU: Then let me have their radios first. If they can't call it in, it stays at this gate. # vo: LU_GT1_021
WREN: Say when. # vo: WRN_GT1_010
Lu thumbs a switch on his rig. Down at the gate, a guard frowns at his radio and shakes it.
LU: They're talking to nobody. Go. # vo: LU_GT1_022
-> END

== on_quiet ==
LU: The green light. That's mine. # vo: LU_GT1_023
GABE: Lu, do your thing. We've got you. # vo: GAB_GT1_020
LU: You'd better. # vo: LU_GT1_020
WREN: I'll watch the camera. Move when I say. # vo: WRN_GT1_020
-> END

// Reminder: plays once if the player hasn't picked a way after about 20 seconds.
== on_waiting ==
LU: I can open it from that green light. # vo: LU_GT1_024
WREN: I've still got the shot. # vo: WRN_GT1_021
-> END
```

## Writer notes

- **Reworked Jan 1, 2027** after Jordan played the docks. Old and new lines side by side, with the reasons: [[Docks dialogue review (Jan 1)]]. Jordan is editing from here.
- **Reworded Dec 28, Proposed:** WRN_GT1_005, LU_GT1_003, GAB_GT1_010 and WRN_GT1_021. Wren's rifle has a silencer (Jordan, Dec 27), so the shot is no longer what makes this way loud: the second guard sees the first one fall. Wren is also already on the roof, so nobody sends her up. No line is new or cut.
- **Built on:** Prologue Story section 5 and the Nov 26 notes (Wren's scope, the rifle passed around, the orcs carrying containers, the yellow eyes that look sad or angry, "oh shit, we have to deal with that too", nobody explains it), GDD section 2 (companions give advice that serves themselves; the lead makes the decisions), Gameplay Design section 6 (loud is Wren's shot, quiet is Lu hacking the gate while Gabe and Wren cover).
- **Jordan's line used:** "Oh, shit. We have to deal with that too."
- **Proposed, needs Jordan's yes:** every other line.
- **Gate guards are written as goblins**, the same as the Victoria checkpoint. That is a default until Jordan confirms who guards the docks.
- **From Jordan, Dec 23:** if they go loud, Lu jams the radios, so nobody deeper in the yard knows.
- **Loud and quiet both end here** and hand over to gameplay. The barks for the run are in [[The docks run: barks]].

- **Goblins:** confirmed by Jordan on Dec 17: Pacific Crown guards are goblins, with human and dwarf guards as other types (see [[The docks run: barks]]).

## Production

Status: Written (pass 2, Dec 24). The scope view needs a scope camera and orc workers carrying containers (an animation pair). Shots: [[Gate 1: the orcs and the container]].
