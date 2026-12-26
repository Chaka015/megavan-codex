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

Beat 8 (concept pro.06). From the crates above the first gate, Wren scopes the yard and passes the rifle round so everyone looks. Two orcs carry a whole shipping container between them, with more doing the same down the quay. Their eyes glow yellow and look sad or angry, because the dosing hurts. Nobody understands what they are looking at, and nobody explains it (Prologue Story, section 5).

Then the player's call. Each companion pushes the way that suits them, and the choice itself is made in play, not in a menu (Gameplay Design, section 6): send Wren to her perch and take the shot (loud), or put Lu on the gate panel (quiet). The two short knots at the end play when the player commits to one.

## Dialogue tree

```ink
-> recon

== recon ==
Wren settles on the crates and puts her eye to the scope. # shot: GT1_010
WREN: Two on the gate. Goblins. Camera on the post. # vo: WRN_GT1_001
She goes quiet. She doesn't move.
WREN: Huh. # vo: WRN_GT1_002
GABE: What? # vo: GAB_GT1_001
WREN: Look. # vo: WRN_GT1_003
She passes the rifle to Gabe. # shot: GT1_020
In the scope, two orcs walk a full container across the quay between them, steady, like it is a bench. # shot: GT1_030
GABE: That's a full can. Two of them. They're carrying it. # vo: GAB_GT1_002
Gabe passes the rifle to Lu. # shot: GT1_040
In the scope, an orc turns toward the light. His eyes glow yellow. # shot: GT1_050
LU: Look at their eyes. # vo: LU_GT1_001
WREN: Yellow. All of them. And every one of them looks like he wants to die. # vo: WRN_GT1_004
LU: Or kill someone. It's hard to tell from here. # vo: LU_GT1_002
Lu hands the rifle back to Wren.
GABE: Oh, shit. We have to deal with that too. # vo: GAB_GT1_003
-> plan

== plan ==
WREN: I can take the one on the post from a better spot. Then it's loud. # vo: WRN_GT1_005
LU: Or I open the gate and nobody hears a thing. I'd like to get paid without the shooting. # vo: LU_GT1_003
GABE: Get ready. Both of you. # vo: GAB_GT1_004
-> END

// Gameplay picks the route: Unreal jumps to one of these knots when the player
// sends Wren to her perch (loud) or Lu to the gate panel (quiet).
== on_loud ==
GABE: Wren, find your spot. When he drops, we go. # vo: GAB_GT1_010
LU: Then let me have their radios first. If they can't call it in, it stays at this gate. # vo: LU_GT1_021
WREN: Give me a minute. # vo: WRN_GT1_010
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
LU: That green light isn't going to open itself. # vo: LU_GT1_024
WREN: I could be up those stairs by now. # vo: WRN_GT1_021
-> END
```

## Writer notes

- **Built on:** Prologue Story section 5 and the Nov 26 notes (Wren's scope, the rifle passed around, the orcs carrying containers, the yellow eyes that look sad or angry, "oh shit, we have to deal with that too", nobody explains it), GDD section 2 (companions give advice that serves themselves; the lead makes the decisions), Gameplay Design section 6 (loud is Wren's shot, quiet is Lu hacking the gate while Gabe and Wren cover).
- **Jordan's line used:** "Oh, shit. We have to deal with that too."
- **Proposed, needs Jordan's yes:** every other line.
- **Gate guards are written as goblins**, the same as the Victoria checkpoint. That is a default until Jordan confirms who guards the docks.
- **From Jordan, Dec 23:** if they go loud, Lu jams the radios, so nobody deeper in the yard knows.
- **Loud and quiet both end here** and hand over to gameplay. The barks for the run are in [[The docks run: barks]].

- **Goblins:** confirmed by Jordan on Dec 17: Pacific Crown guards are goblins, with human and dwarf guards as other types (see [[The docks run: barks]]).

## Production

Status: Written (pass 2, Dec 24). The scope view needs a scope camera and two orc workers carrying a container (an animation pair). Shots follow the pro.06 concept.
