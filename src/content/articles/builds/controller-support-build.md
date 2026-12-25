---
title: "Controller support for the prologue"
type: "build"
canon: "Proposed"
summary: "Every pad button the prologue needs, from the pier to the boat: what works today, which buttons our own Blueprints get, where two actions share a button, and what is still missing."
aliases: ["Pad support", "Gamepad map", "Controller map"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Whole prologue", "level": "LVL_MV_GB_Buttons", "status": "Button library runs in Unreal (49 of 49) and is saved; not wired into the grey Blueprints yet", "lead": "Gameplay Lead", "updated": "2026-12-25"}
related: ["Gameplay systems: Controller schematic", "Prologue link: pier to boat in one Play", "Docks stealth test build", "Docks last run: truck to boat"]
unreal: {"assets": ["/Game/Megavan/Greybox/Buttons"]}
---
The crew's own controls (move, aim, shoot, cover, swap, command wheel) already have pad buttons: see [[Gameplay systems: Controller schematic]]. The gaps are in the grey Blueprints we added for the docks, which read keyboard and mouse only. This page gives those a button each. The buttons are Claude's proposal, except holding Square at Lu's box, which is on the approved camera-riding sheet. **Nobody has tried any of this with a real pad in hand.**

## Buttons for our own Blueprints
Pad names are PlayStation first, Xbox in brackets.

| Action | Pad | Keyboard and mouse |
|---|---|---|
| Lu's box, Lu's gate, the boss light's switch (hold) | Square (X) | L |
| The taped truck and the cases (hold) | Square (X) | E |
| Zap the camera Lu looks at (hold 2 s) | D-pad Down | H |
| Finish a guard: keep holding after the takedown | D-pad Down | F |
| Show the objective again | Touchpad (View) | O |
| Skip one of our films or cards, start the prologue | Cross (A) | Space |
| Start menu: choose a piece | D-pad Left, Right | Left, Right arrow, or 1 to 6 |

**In Lu's camera view**

| Action | Pad | Keyboard and mouse |
|---|---|---|
| Look around | Right stick | Mouse |
| Tune the picture (visual only) | L2, R2 (LT, RT) | Comma, period |
| Jump to a camera or into a panel | Cross (A) | Enter |
| Unplug, or back out of the panel | Circle (B) | Backspace |
| In the panel: aim | Left stick | Mouse |
| In the panel: catch a piece, press it in | Cross (A) | Left mouse |
| In the panel: turn the piece | Square (X) | Right mouse |
| Swap to somebody else | R1 (RB) | Tab |

## Stage by stage
| Stage | On a pad |
|---|---|
| Start menu, films | Cross and the D-pad are written, waiting for Unreal |
| Declan's pitch and other talks | Tony's: L1 and right stick for the wheel, Cross to skip. Tried with simulated input only |
| Pier walk, crew swap, commands | The crew's own controls; nothing of ours to add |
| Docks: boxes, cameras, guards, Lu's gate | Written, waiting for Unreal and then for Jordan's yes |
| Lu's camera view and catching game | Buttons agreed and the library is in; next they go into the camera view |
| Truck, boss light, last run | Written, waiting for Unreal |

## Clashes, and what we do about them
- **E is the command wheel and the truck's use key.** The wheel slows time, so a use spot closes it while E is held. On the pad Square avoids the clash.
- **Lu's body hears the buttons too.** In the camera view, Cross would make her climb and Circle would roll her away. The library blocks every button except the swap from reaching her body until she unplugs.
- **O did two things.** It showed the objective and restarted the last run as loud. The restart moves to Home in the next version of that test level.
- **L also hurts the right companion** while the debug panel (P) is open. Close the panel before testing Lu's box.
- **Square reloads, and D-pad Down revives and takes down.** Both are shared with a use spot. Watch for it when playing.
- **Circle rolls Gabe out from behind the cab** while he is pinned in the last run. Not solved.

## Still missing
- No pause menu, and nothing on Options.
- The on-screen prompts still draw an L at Lu's gate on a pad. The Square picture is ready in the next display package and gets switched on once the gate listens to Square. That package also changes to pad pictures on any pad button. Neither has run in Unreal.
- Through Steam Input the engine can't tell a PlayStation pad from an Xbox one, so the prompts can't pick the right pictures by themselves.

## Ran in Unreal, Dec 24
The library and its test level `LVL_MV_GB_Buttons` pass 49 of 49 with simulated keys: every button on both devices, and Lu's body stays still while the camera view is on. Three things to know:

- **Dead zone.** Unreal takes a quarter off each stick before a Blueprint reads it. The library allows for that. Don't add another dead zone on top.
- **Has Mapping Context** gives the priority first and the yes or no second. Swapped, it still compiles and is wrong.
- **Simulated keys repeat.** A key held with `Input.+key` counts as pressed again every frame, so a test of a single press must let go after one frame (`tap` in `test_buttons.py`).

## How it's built
`BPFL_MV_GB_Buttons` is the only place where our Blueprints name a key. They ask it for an action: `Held("Use")`, `Tapped("Skip")`, `LookX`, `LookY`, `AimX`, `AimY`, `Tune`, and `Quiet` for the camera view. To move a button, change one row of its table. `IMC_Default` and Tony's assets are only read.

- `Tapped` works only in something that runs every frame; a timer misses the press.
- `Quiet` adds a mapping context above `IMC_Default` that takes the buttons and does nothing with them. Our own reads still see them: that passed in Unreal.

## Files
`/mnt/project-files/controller/`: `PadButtons.zip` with its README, `source/` with the table (`buttons.py`) and the checks, and `results/` when Unreal has run it. The change to the four guard, camera, gate and box Blueprints is a trial that saves nothing, because the real docks use them.
