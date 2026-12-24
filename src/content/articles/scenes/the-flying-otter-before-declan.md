---
title: "The Flying Otter: before Declan"
type: scene
voice: {code: OTB, used: {}}
canon: Proposed
summary: "Not in the current prologue (Dec 23): the old playable stretch in the bar before Declan walks in. Declan now comes straight in. Kept because parts of it could move to the walk outside."
tags: ["prologue"]
fields:
  mission: "[[Prologue: the pier]]"
  kind: dialogue tree
  location: "[[The Flying Otter]]"
  cast: "[[Gabe]], Carrick, two regulars"
  status: Left over
---
## Overview

**Not in the current prologue.** On Dec 23 Jordan cut the walk around the bar: "I want Declan to come in and talk to him at this point." Nothing here has been deleted or changed. What could move outside, and what couldn't, is on [[The walk to the checkpoint]].

Beat 2, first part, between [[The glow and the late news]] and [[The Flying Otter: Declan's pitch]]. Jordan, Dec 17: the bar scene is short and needs padding out. This is the padding, and it is the player's first control in the game: Gabe gets off his stool and can walk the bar. Each spot is an optional interaction. Once the player has done at least two and sits back down at the bar (or after a set time), Declan walks in and the pitch starts.

The job here is to show who Gabe is before anyone asks him for anything: known, liked a little, owing a lot, and drinking through the news of the century without looking up.

## Dialogue tree

```ink
VAR seen = 0
-> bar

== bar ==
The late news murmurs on the TV over the bar. Rain on the harbour windows. # shot: OTR_005
Gabe pushes his empty glass away and gets off the stool.
-> around

== around ==
+ {not carrick} [Carrick, behind the bar] -> carrick
+ {not regulars} [The card table by the stove] -> regulars
+ {not window} [The harbour window] -> window
+ {not jukebox} [The jukebox] -> jukebox
+ {seen >= 2} [Sit back down at the bar] -> sit

== carrick ==
~ seen = seen + 1
GABE: Another one, Carrick. # vo: GAB_OTR_101
CARRICK: That's four, Gabe. # vo: CAR_OTR_101
GABE: I can count. Mostly. # vo: GAB_OTR_102
CARRICK: Tab's getting long. # vo: CAR_OTR_102
GABE: Put it with the rest. # vo: GAB_OTR_103
Carrick looks at him a while. Then he pulls the Brunhold anyway.
CARRICK: Last one. I mean it this time. # vo: CAR_OTR_103
GABE: You always mean it. # vo: GAB_OTR_104
-> around

== regulars ==
~ seen = seen + 1
By the stove, two regulars play cards under the second TV: a grey-bearded DWARF and an OLD PILOT in a sheepskin collar.
DWARF: Ore. Has to be ore. Nothing else down there gives off light. # vo: RG1_OTR_101
OLD PILOT: Nothing gives off light down there at all, Harl. It's black as a boot. # vo: RG2_OTR_101
DWARF: Then what's that, then? # vo: RG1_OTR_102
OLD PILOT: Whatever it is, the Pac'll have a rig sat on it by Christmas. # vo: RG2_OTR_102
GABE: Deal me in? # vo: GAB_OTR_110
OLD PILOT: Not on your credit, son. # vo: RG2_OTR_103
DWARF: Sit down before you fall down, Gabe. # vo: RG1_OTR_103
-> around

== window ==
~ seen = seen + 1
Past the bottles, the harbour. The seaplane float. Across the pier, the big red SECURITY sign of the Pacific Crown checkpoint.
GABE: Even the water's got a fence on it now. # vo: GAB_OTR_120
-> around

== jukebox ==
~ seen = seen + 1
Gabe feeds the jukebox a coin and leans on it. Something old and slow comes on.
CARRICK (from the bar): Not that one again. # vo: CAR_OTR_120
GABE: It's a good song. # vo: GAB_OTR_130
CARRICK: It was a good song in '72. # vo: CAR_OTR_121
-> around

== sit ==
Gabe drops back onto his stool, second from the balcony end, under the TV.
The door bangs open on the rain. # shot: OTR_009
-> END
```

## Writer notes

- **Built on:** Jordan's Dec 17 note (the bar scene needs padding out; the order is bar, outside, meet the crew, walk and talk, security gates, seaplane), TDD Environment section 6 (the player is in control in the bar), the locked bar interior of Dec 10 (counter on the water wall, harbour windows past the bottles, the card table by the cast-iron stove, a few more TVs hung from the beams, Gabe's stool second from the balcony end), [[Brunhold]] stout as the house beer (Gravik stout until Dec 21), and the cold open's HARBOUR 11 report.
- **Proposed, needs Jordan's yes:** every line, the two regulars (a dwarf called Harl and an old pilot), the jukebox, and Carrick getting lines. Carrick had none in the Dec 10 pass.
- **Gabe's tab** shows he owes money all over town without saying how much or to whom. It also sets up Declan's "Put his tab on mine, Carrick" at the end of the pitch.
- **"Ore":** the regulars guess, which the media won't do (World Bible, Dec 9: the news never calls it magic). The Pacific Crown line on the TV calls it a mineral deposit, and Harl's guess goes along with that.
- **The window** lets the player see the checkpoint they will walk through later, from inside the warm room.
- **Joining the pitch:** the pitch's first two lines (the TV and Gabe alone at the bar) become the camera settling after "The door bangs open", so nothing repeats.

## Open questions

- How long the player can wander before Declan arrives anyway (a timer, or only when Gabe sits down).
- Whether the bar has other people the player can walk past without lines (a couple in a booth, a pilot asleep), for the Environment Art Lead.

## Production

Status: Written (pass 1). VO ids: GAB_OTR_1xx, CAR_OTR_1xx (Carrick), RG1 and RG2 (the regulars). Needs: interact prompts on four spots, two seated regulars at the card table, a jukebox prop, and Gabe's sit-down animation (on the pier parked list).
