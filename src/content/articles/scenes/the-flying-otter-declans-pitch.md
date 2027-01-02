---
title: "The Flying Otter: Declan's pitch"
type: scene
voice: {code: OTR, used: {CAR: 121, DEC: 76, GAB: 132}}
canon: Proposed
summary: "Writer pass 2 (Dec 23): Declan's voice pulls Gabe away from the window, and he pitches the job: drive a loaded truck out of the Pac docks tonight. Ends with \"let's go and meet the team\"."
tags:
  - prologue
fields:
  mission: "[[Prologue: the pier]]"
  kind: dialogue tree
  location: "[[The Flying Otter]]"
  cast: "[[Gabe]], [[Declan]], Carrick"
  status: Written
decisions:
  - date: 2027-01-01
    text: Gabe smokes and drinks beer in the pitch. When Declan says he needs him sober tonight, Gabe, irritated, butts his cigarette out in the ashtray.
    quote: when Declan says, I need him sober tonight, for Gabriel to, irritated, butt out his cigarette in the ashtray
review:
  state: Reviewed
  by: jordan
  on: 2026-12-29
  hash: w68b471efcf236f35
---
## Overview

**Script pass 2 (Dec 23).** Written to the beats Jordan talked through on Dec 23. Every line is proposed; Jordan will fine-tune them.

Gabe is at the back window of [[The Flying Otter]], miles away. [[Declan]] comes straight in: the player doesn't walk the bar first. We hear his voice before we see him, and it pulls Gabe out of it. A fatherly hand lands on Gabe's shoulder. Gabe stiffens. Declan ignores that and carries on.

He means it when he says he should have been around more. He is also lying to Gabe about the job. Both are true at once, and his answers are only slightly too clean.

Gabe pulls the job out of him with questions, in any order. He says yes for the money and because somebody needs him. He only admits to the money.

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
Gabe stares out the back window into the dark, a cigarette burning in his hand and a beer in front of him. The late news murmurs above him. # shot: OTR_010
We stay on Gabe. We hear Declan before we see him.
DECLAN: How many are you into, kid? # vo: DEC_OTR_001
It takes Gabe a second to come back. A hand has landed on his shoulder, the way a father's would.
Gabe stiffens under it.
GABE: Oh, I'm just getting started. # vo: GAB_OTR_001
Declan lets that go by. He pats the shoulder and takes the next stool as if he'd been there all week.
Gabe drains the glass and sets it down.
GABE: Another Brunhold, Carrick. # vo: GAB_OTR_002
DECLAN: Nope. I need him sober tonight. # vo: DEC_OTR_002
Gabe, irritated, butts his cigarette out in the ashtray.
Carrick, the orc behind the bar, takes the empty glass and leaves the tap alone.
DECLAN: Buddy, I need your help. # vo: DEC_OTR_003
GABE: You haven't needed my help in a while. # vo: GAB_OTR_003
DECLAN: You haven't exactly been reliable lately. But regardless, I need you. # vo: DEC_OTR_004
GABE: It's great to see you too, Declan. It's been a long time. # vo: GAB_OTR_004
DECLAN: Fair enough. I should have checked in. I didn't. # vo: DEC_OTR_005
He means it. For a second there is no charm in it at all.
Declan leans in. Carrick drifts down to the far end of the bar.
DECLAN: Listen up. It has to be tonight. # vo: DEC_OTR_006
-> questions

== questions ==
+ {not asked_job} [What's the job?]
  ~ asked_job = true
  GABE: What's the job? # vo: GAB_OTR_010
  DECLAN: There's a truck on the Pac docks, over in Mega Van. Loaded and ready to go. You drive it out. # vo: DEC_OTR_010
  GABE: Loaded with what? # vo: GAB_OTR_131
  DECLAN: Prototype cyberware. Next-gen neural jacks. # vo: DEC_OTR_071
  GABE: Oh, more of that shit, eh? # vo: GAB_OTR_011
  DECLAN: I've got an address in the city. Park it, leave the keys and walk away to a payday. # vo: DEC_OTR_011
+ {not asked_tonight} [Why tonight?]
  ~ asked_tonight = true
  GABE: Why tonight? Why the rush? # vo: GAB_OTR_020
  DECLAN: I had a driver lined up. He died a few hours ago. Went out a window. # vo: DEC_OTR_020
  GABE: Went out, or got put out? # vo: GAB_OTR_021
  DECLAN: Fell. My shooter saw it happen. # vo: DEC_OTR_021
  DECLAN: You weren't my first pick. But you're my number one pick for living candidates. # vo: DEC_OTR_022
+ {not asked_why_me} [Why me?]
  ~ asked_why_me = true
  GABE: Why me? You know reliable people. # vo: GAB_OTR_030
  DECLAN: I know people who can drive a truck. I need one who knows when to walk away from it. # vo: DEC_OTR_030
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
  DECLAN: Two. One gets you through the gates, going in and coming out. They check every truck that leaves. # vo: DEC_OTR_060
  DECLAN: The other's my shooter. Eyes on the way in, and a gun in the passenger seat on the way out. # vo: DEC_OTR_061
  GABE: And me? # vo: GAB_OTR_061
  DECLAN: You drive, and you make the calls. # vo: DEC_OTR_062
  GABE: Do I know them? # vo: GAB_OTR_062
  DECLAN: You'll get along. # vo: DEC_OTR_063
* {asked_job and asked_tonight} [Take the job] -> yes
- -> questions

== yes ==
~ took_declans_job = true
GABE: How much? # vo: GAB_OTR_050
DECLAN: Enough to sort out whatever this is. # vo: DEC_OTR_050
Declan nods at the empty glass. Gabe looks at it for a long moment.
DECLAN: I need you on this one, kid. # vo: DEC_OTR_072
That lands somewhere the money didn't. Gabe covers it.
GABE: Fine. For the money. Nothing else. # vo: GAB_OTR_051
DECLAN: For the money. That's all I'm asking. # vo: DEC_OTR_051
DECLAN: Somebody'll meet you down there and see you to the truck. # vo: DEC_OTR_073
GABE: Somebody got a name? # vo: GAB_OTR_132
DECLAN: He'll find you at the second gate. # vo: DEC_OTR_074
DECLAN: And keep your nose out of the back, if you know what's good for you. Keep it clean and get it done. # vo: DEC_OTR_075
Declan puts a few bills on the bar.
DECLAN: Put his tab on mine, Carrick. # vo: DEC_OTR_053
CARRICK: All of it? # vo: CAR_OTR_050
DECLAN: All of it. # vo: DEC_OTR_054
Carrick whistles low and reaches under the bar for a long strip of paper.
CARRICK: Bring him back in one piece, Declan. # vo: CAR_OTR_051
DECLAN: I always do. # vo: DEC_OTR_055
Declan is already on his feet.
DECLAN: Great. Let's go and meet the team. # vo: DEC_OTR_076
Declan is already heading for the street door. Gabe follows.
-> END

== otter_again ==
DECLAN: You're still here? They're outside, kid. # vo: DEC_OTR_070
GABE: I'm going. # vo: GAB_OTR_070
-> END
```

## Writer notes

- **From Jordan, Dec 23:** no walking around the bar first; the voice pulls Gabe out of it; the fatherly hand; Gabe stiffens; Declan ignores it; Declan means it about being around more; Gabe says yes for both reasons; the truck; the dead man is the driver; "keep your nose out of the back, if you know what's good for you. Keep it clean and get it done"; "let's go and meet the team".
- **Jordan's older lines, kept:** the opening exchange, the reliable dig, "a little weird", the neural jacks, "my shooter saw it happen", "living candidates", "You know I can't tell you that".
- **Lu's name is out of the pitch.** Gabe has to be caught off guard in [[Outside the Otter]]. So Declan dodges: "Do I know them?" "You'll get along." The old joke that Lu asked if Gabe was dead yet is cut with it.
- **The too-clean tells:** "You park it, you leave the keys, you walk away", the instant "Fell" with a witness ready, "They'll know you". Gabe lets all of them go.
- **"Knows when to walk away"** stays on purpose: it is what cost Gabe his daughter. See [[Gabe's daughter]] and [[Declan's lie]].
- **The warning and the contact always play**, whichever questions the player asks, because the docks depend on them.
- **Changed Dec 24:** the team is outside now, so Declan heads for the street door, and his line if you talk to him again says "They're outside, kid."
- **As a cutscene** the questions run: job, tonight, who's on it, who's paying. "Why me?" is optional.

## Production

Status: Written (pass 2, Dec 23). Lines have VO ids DEC_OTR_### and GAB_OTR_###. Carrick now has lines (CAR_OTR_###). Next: Jordan's notes, then the Cinematics Lead stages it and the Audio Lead takes the line list.
