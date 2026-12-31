---
title: "Gameplay design: In-game screens (Dec 24)"
type: "gdd"
canon: "Canon"
summary: "What the player sees on screen in the prologue: crew health, rounds, guard awareness, the alarm, objectives, prompts, orders, and the fail screen. One look for all of it, drawn over real captures. Approved by Jordan on Dec 24; on Dec 25 Jordan said yes to putting it in the docks."
aliases: ["HUD", "On-screen display", "In-game UI", "Fail screen", "Awareness meter"]
tags: ["design", "ui", "prologue"]
fields: {"doc": "GDD", "area": "Prologue demo", "part_of": "[[Gameplay design]]", "order": 1250, "updated": "2026-12-25"}
related: ["In-game screens build", "Gameplay design", "Gameplay systems: HUD, controller, hit flinch and cover (Nov 26)", "Demo plan: Docks stealth and hacking (Dec 23)"]
source: "Mockups by Claude, Dec 24, 2026, reviewed by the Art Director lead; approved by Jordan the same day"
decisions: [{"date": "2026-12-25", "text": "The on-screen display goes in the docks.", "quote": "Yes, put it in the docks"}, {"date": "2026-12-24", "text": "The on-screen displays are approved as drawn and get built in a test level only. A death restarts at the last gate reached, and the swap button goes to the person who is needed.", "quote": "Yes, restart at the last gate"}]
gallery:
  - src: /images/gameplay-design-in-game-screens/board.jpg
    caption: "Nine moments in the prologue, drawn over real captures from the pier and docks."
    kind: "concept"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/ingame-screens/frames/"
  - src: /images/gameplay-design-in-game-screens/parts.jpg
    caption: "Every part, its states and the colours."
    kind: "sheet"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/ingame-screens/frames/"
  - src: /images/gameplay-design-in-game-screens/alarm.jpg
    caption: "Alarm: the time until more guards come, who can see you, and where they last saw you."
    kind: "concept"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/ingame-screens/frames/"
  - src: /images/gameplay-design-in-game-screens/pinned.jpg
    caption: "Pinned down: no aim ring, and the way out is to swap to Wren."
    kind: "concept"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/ingame-screens/frames/"
  - src: /images/gameplay-design-in-game-screens/orders.jpg
    caption: "Giving orders, on the controls that exist today."
    kind: "concept"
    status: "Approved"
    date: 2026-12-24
    source: "project-files/ingame-screens/frames/"
---
**The idea:** everything that counts is a row of flat segments, like the level meter on a 1989 cassette deck. No glass panels, glow or scanlines. On a quiet walk the screen is empty.

Jordan approved this look on Dec 24, and on Dec 25 said yes to putting it in the docks. What works today: [[In-game screens build]]. Parts marked "new" don't exist in the current game.

## Colours
| Colour | Hex | Means |
|---|---|---|
| Warm white | #F1E9D6 | Normal |
| Amber | #F2A81D | Someone is noticing, or you're running low |
| Red | #E8372C | They have you, or someone is dying |
| Blue | Set with the hacking screens | Lu's hacking only |

They match the state lamps on the security cameras and searchlights. Colour is never the only sign: a full awareness meter also becomes one solid bar with a point.

## What shows, and when
| Part | Where | When |
|---|---|---|
| Objective | Top left, with a marker in the world | Until it is done, in the docks (Jordan, Dec 28). Before, a few seconds when it changed |
| Crew health | Bottom left. Ten segments each, the character you play on top | Someone is hurt, a gun is out, or a guard is near |
| Guard awareness | Over the guard's head. Five segments | He sees or hears something. Matches Idle, Suspect and Alert |
| A guard you can't see | The same meter bent on a ring around the centre (new) | As above |
| High alert, then low alert | Top centre | Once you're seen. It counts down to normal (Jordan, Dec 31): see [[Demo plan: More guards on the alarm (Dec 24)]] |
| Last seen | Gabe's outline in the world | While guards search |
| Prompts | Beside the object | Within reach. The button matches the pad or keyboard in use |
| Hurt | A red mark toward whoever hit you, and red screen edges | On a hit |

## Kept from Jordan's earlier calls
- The aim ring is white, and red on a live target. Rounds read 12/12 in bold off the elbow.
- Holding L1 slows time. Left is Wren, right is Lu; up is Move To, middle Hold, down Follow.
- Down for 15 seconds, hold three seconds to revive, out after the second time.
- YOU DIED in big red letters for two seconds.
- Pinned down is said in words. The aim ring goes, because you can't shoot back.

## New, decided by Jordan on Dec 24
- **Where you restart.** At the last gate you reached. This replaces the Nov 26 rule that restarted the level from the beginning.
- **R1 goes to the right person.** At something only Lu can open, or when Gabe is pinned, R1 (Tab) goes straight to the one named on screen. The rest of the time it goes to the next crew member, as before.

## Sizes
Drawn at 1920 x 1080. No in-game word is under 28 px. Everything fixed to the screen stays 96 px from the sides and 42 px or more from the top and bottom.

Type is Archivo, under the SIL Open Font License, which allows commercial use.

## Not covered here
- Lu's hacking and camera screens, which are drawn separately in the same colours.
- Subtitles, which are Tony's: see [[Conversation player build]].
- Pause, settings and the title screen.

## Known limits of the mockups
- No capture shows a drawn gun yet, so the aiming picture has none.
- Some captures show the docks before the Dec 24 layout went in.

## Files
Project files ingame-screens/: `frames/` (full-size pictures) and `src/` (the drawing script, font and licence).
