---
title: "The Flying Otter: Declan's pitch"
type: scene
voice: {code: OTR, used: {CAR: 121, DEC: 70, GAB: 130}}
canon: Proposed
summary: "Writer pass 1 (Dec 10): Declan pulls Gabe off the stout and pitches a rushed job at the Pac docks. Built on the Nov 26 lock and the Dec 5 Otter beats; waiting on Jordan."
tags: ["prologue"]
fields:
  mission: "[[Prologue: the pier]]"
  kind: dialogue tree
  location: "[[The Flying Otter]]"
  cast: "[[Gabe]], [[Declan]], Carrick"
  status: Written
---
## Overview

**The story changed on Dec 23 and this script hasn't caught up.** The job is now to drive a loaded truck out, not to take cases. The dead man is the driver, not a decker. Declan says who does what, that someone will meet them, and to keep out of the back. Then he takes Gabe to a booth to meet the team. See [[Prologue story]].

Gabe is at the bar of [[The Flying Otter]] at his low point, the late news on the TV above him. [[Declan]] comes in, takes the stool beside him, cuts him off and pitches a job that has to happen tonight. Declan is exactly himself the whole time: warm, calls Gabe "kid", picks up the tab. Nothing in his manner gives away the lie. His answers are just slightly too clean, which Gabe misses and a player might catch on a second watch.

Gabe pulls the job out of Declan with questions, in any order. He says yes for the money, because he needs it.

## Dialogue tree

```ink
VAR asked_job = false
VAR asked_tonight = false
VAR asked_why_me = false
VAR asked_who = false
VAR asked_crew = false
VAR took_declans_job = false
-> otter

== otter ==
{took_declans_job: -> otter_again}
The TV over the bar runs the late news. Something is glowing on the seafloor, far out in the strait. # shot: OTR_010
Gabe sits alone at the bar with the last inch of a Brunhold stout.
Declan comes in out of the rain and takes the stool beside him.
DECLAN: How many are you into, kid? # vo: DEC_OTR_001
GABE: Oh, I'm just getting started. # vo: GAB_OTR_001
Gabe drains the glass and sets it down.
GABE: Another Brunhold, Carrick. # vo: GAB_OTR_002
DECLAN: Nope. I need him sober tonight. # vo: DEC_OTR_002
Carrick takes the empty glass and leaves the tap alone.
DECLAN: Buddy, I need your help. # vo: DEC_OTR_003
GABE: You haven't needed my help in a while. # vo: GAB_OTR_003
DECLAN: You haven't exactly been reliable lately. But regardless, I need you. # vo: DEC_OTR_004
GABE: It's great to see you, Declan, but it's been a long time. This is a little weird. # vo: GAB_OTR_004
DECLAN: Fair enough. I should have been around more, and I wasn't. That's on me. # vo: DEC_OTR_005
Declan leans in. Carrick drifts down to the far end of the bar.
DECLAN: Listen up. It has to be tonight. # vo: DEC_OTR_006
-> questions

== questions ==
+ {not asked_job} [What's the job?]
  ~ asked_job = true
  GABE: What's the job? # vo: GAB_OTR_010
  DECLAN: A container on the Pac docks, over in Mega Van. Prototype cyberware. Next-generation neural jacks. # vo: DEC_OTR_010
  GABE: Oh, more of that shit, eh. # vo: GAB_OTR_011
  DECLAN: It sits on the quay tonight and ships in the morning. You open it, you take the cases, you leave. # vo: DEC_OTR_011
+ {not asked_tonight} [Why tonight?]
  ~ asked_tonight = true
  GABE: Why tonight? Why the rush? # vo: GAB_OTR_020
  DECLAN: I had a decker lined up. He died a couple of hours ago. Went out a window. # vo: DEC_OTR_020
  GABE: Went out, or got put out? # vo: GAB_OTR_021
  DECLAN: Fell. My shooter saw it happen. # vo: DEC_OTR_021
  DECLAN: You weren't my first pick. But you're my number one pick for living candidates. # vo: DEC_OTR_022
+ {not asked_why_me} [Why me?]
  ~ asked_why_me = true
  GABE: Why me? You know people. # vo: GAB_OTR_030
  DECLAN: I know people who can open a door. I need one who knows when to walk away from it. # vo: DEC_OTR_030
  GABE: That used to be me. # vo: GAB_OTR_031
  DECLAN: It still is. Sober. # vo: DEC_OTR_031
+ {not asked_who} [Who's paying?]
  ~ asked_who = true
  GABE: Who's paying? # vo: GAB_OTR_040
  DECLAN: You know I can't tell you that. # vo: DEC_OTR_040
  DECLAN: The money's real. That part I can tell you. # vo: DEC_OTR_041
+ {not asked_crew} [Who's on it?]
  ~ asked_crew = true
  GABE: Who else is on it? # vo: GAB_OTR_060
  DECLAN: Lu. # vo: DEC_OTR_060
  GABE: Oh, for... Lu? # vo: GAB_OTR_061
  DECLAN: He asked after you. # vo: DEC_OTR_061
  GABE: Yeah? What'd he say? # vo: GAB_OTR_062
  DECLAN: He asked if you were dead yet. # vo: DEC_OTR_062
  DECLAN: Lu, and my shooter. That's your crew. # vo: DEC_OTR_063
* {asked_job and asked_tonight} [Take the job] -> yes
- -> questions

== yes ==
~ took_declans_job = true
GABE: How much? # vo: GAB_OTR_050
DECLAN: Enough to sort out whatever this is. # vo: DEC_OTR_050
Declan nods at the empty glass. Gabe looks at it for a long moment.
GABE: Fine. For the money. Nothing else. # vo: GAB_OTR_051
DECLAN: For the money. That's all I'm asking. # vo: DEC_OTR_051
DECLAN: Your crew's outside. The plane's waiting at the dock. # vo: DEC_OTR_052
Declan puts a few bills on the bar.
DECLAN: Put his tab on mine, Carrick. # vo: DEC_OTR_053
CARRICK: All of it? # vo: CAR_OTR_050
DECLAN: All of it. # vo: DEC_OTR_054
Carrick whistles low and reaches under the bar for a long strip of paper.
CARRICK: Bring him back in one piece, Declan. # vo: CAR_OTR_051
DECLAN: I always do. # vo: DEC_OTR_055
-> END

== otter_again ==
DECLAN: You're still here? Your crew's outside, kid. # vo: DEC_OTR_070
GABE: I'm going. # vo: GAB_OTR_070
-> END
```

## Writer notes

Sources, newest first: Jordan's Dec 5 writers session (Otter beats), Prologue Story section 1 (locked Nov 26), Declan's voice notes (Dec 5), the house stout (Dec 1; Brunhold since Dec 21).

- **Jordan's lines, used as he said them:** "How many are you into", "Oh, I'm just getting started", "Nope, I need him sober tonight", "Buddy, I need your help", "You haven't needed my help in a while", the reliable dig, "it's great to see you, Declan, but it's been a long time, this is a little weird", "fair enough, listen up", "it has to be tonight", the neural jacks and "oh, more of that shit, eh", the decker who died a couple of hours ago, "my shooter saw it happen", "you weren't my first pick...", "You know I can't tell you that".
- **One change to a locked line:** "Fair enough, listen up" is split around Declan owning the long gap ("I should have been around more"), because the Dec 5 note says he owns it straight away rather than joking it off. Say if you want the line kept whole.
- **The too-clean tells:** "You open it, you take the cases, you leave", the instant "Fell" with a witness ready, and "The money's real". Gabe lets all three go.
- **Wren isn't named inside.** Declan only says "my shooter". Gabe works out it was Wren outside, per Dec 5.
- **Nothing invented about the pay.** No figure, and nothing about half up front. "Enough to sort out whatever this is" points at his state instead.
- **Added Dec 17 to pad out the bar (Jordan's ask), need your yes:** the "Who's on it?" question (Lu "asked if you were dead yet", which sets up their first exchange outside; Declan still says only "my shooter", per Dec 5), and Carrick's three lines at the end. The new playable stretch before Declan walks in is [[The Flying Otter: before Declan]].
- **New lines that need your yes:** "Went out, or got put out?", the whole "Why me?" exchange, and "Put his tab on mine, Carrick". The last one is Declan's warm habit of buying the round, turned around because he has just cut Gabe off.
- **Added Dec 21 (Jordan asked for the gap to be fixed), need your yes:** two placeholder lines for talking to Declan again after taking the job ("You're still here?" and "I'm going."). Before this, a second visit ran out of choices. The new flag `took_declans_job` can also be checked by later scenes.
- **Interactive or cutscene?** Not decided. As a cutscene, play the questions in this order: job, tonight, who's paying. "Why me?" is optional. As a tree, "Take the job" unlocks once the job and the reason for tonight have been asked.

## Open questions

- Gabe's Art Bible look says "healthy and sober", but this scene has him drinking at rock bottom. Is it a bad night rather than a habit?
- The Nov 28 meeting proposed shrinking the bar scene, with Jordan writing the opening and the dialogue himself. Treat this pass as material for that, not a replacement.

## Production

Status: Written (pass 1). Lines have VO ids DEC_OTR_### and GAB_OTR_###. Carrick now has lines (CAR_OTR_###). Next: Jordan's notes, then the Cinematics Lead stages it and the Audio Lead takes the line list.
