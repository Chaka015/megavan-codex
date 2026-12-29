---
title: "Text above enemies in the docks"
type: "build"
canon: "Proposed"
summary: "A test tool: over every guard, worker, camera and searchlight, what state it's in, what it's doing, why, and the line being said. The = key turns it off and on."
aliases: ["Enemy labels", "Debug labels", "Guard debug text", "GB_Labels"]
tags: ["production", "gameplay", "docks", "debug"]
fields: {"area": "Docks and the docks test copy", "level": "LVL_MV_Prologue_Docks", "status": "Saved in both, tests pass", "lead": "Gameplay Lead", "updated": "2026-12-28"}
related: ["Docks test keys: skip, safe, fast and warp", "Docks stealth test build"]
unreal: {"assets": ["/Game/Megavan/Greybox/Tools/BP_MV_GB_Labels"]}
---
Jordan asked for this on Dec 28, after playing the docks: "I don't understand what the state of the enemies is. So if we could add a debug text above them so I understand what they are supposed to be doing at that time, that would be great. And then if they have any lines that they're saying, I'd also like to see that above their head." The layout, the words and the key are Claude's.

## How to use it
It is on when the level opens. **=** goes round: off, people only, everything.

| Line | Example |
|---|---|
| What is being said, in quotes | "Nobody's that stupid. Nobody." |
| Name and state | Guard One: GOING TO LOOK |
| What they are doing | 7 m to the spot |
| Why, for a while after they change their mind | Last: a camera has somebody, going there, 1 s ago |

- White is calm, amber is noticing or searching, red has you, blue is knocked out or zapped by Lu, grey is out of it or asleep.
- Within 35 m you get everything. From there to 60 m, only the first line and any speech.
- It shows through walls on purpose, so you can see what somebody out of sight is doing.
- Guards asleep under the ground have no text. A guard who hasn't set off yet says WAITING FOR YOU.
- It hides during films and in Lu's camera view.

## How it's built
- `BP_MV_GB_Labels`, editor-only, one actor called `GB_Labels` in `LVL_MV_GB_DocksMission` and in `LVL_MV_GB_DocksGoals_Stealth`. It only reads our Patrol, Worker, Camera and Searchlight. Nothing of Tony's is changed.
- `Say` in `BP_MV_GB_Patrol` and `BP_MV_GB_Worker` still prints, and now also keeps its words in `Why` and `WhyAt`.
- A guard with the new steps switched on (`CallsFirst`, only in [[Docks security test area]]) also reads SHOUTING AT YOU, COMING CLOSER TO SEE WHO IT IS, SHOUTING TO THE GUARDS NEAR HIM and ON THE RADIO, each with its time left. After a shout only, it says how long until he radios. Saved Dec 29.
- `BP_MV_GB_Voices` ([[Demo voices build]]) fills `Line`, `LineId` (the voice ID) and `LineUntil` (game time) on the Patrol or Worker.
- **Gotcha:** a guard held back by `StartRange` has no `Think` timer yet, so `K2_IsTimerPaused` says no. Ask `K2_IsTimerActive` too.
- **Gotcha:** small windows draw this font about 6% wider than its own measurements.

## State
Saved on Dec 28, with a round of small fixes the same day. Its test passes 14 of 14 in the docks and in the test copy, and = was tried with a real key. After the fixes the test ran again in the test copy, 14 of 14; the docks were checked by picture. The text costs about 1 to 1.5 ms a frame there. Not in Diversion.

With several people close together, the "CALLING IT IN" sign can still cover the text of somebody standing behind the worker on the phone.
