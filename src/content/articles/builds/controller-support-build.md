---
title: "Controller support for the prologue"
type: "build"
canon: "Proposed"
summary: "Every pad button the prologue needs, from the pier to the boat: what works today, which buttons our own Blueprints get, where two actions share a button, and what is still missing."
aliases: ["Pad support", "Gamepad map", "Controller map"]
tags: ["production", "gameplay", "prologue"]
fields: {"area": "Whole prologue", "level": "LVL_MV_GB_Buttons", "status": "Saved in the docks and the test levels, a real PS5 controller works on Jordan's PC with Game Input (Dec 26); DualShock 4 and a packaged build not tried", "lead": "Gameplay Lead", "updated": "2026-12-26"}
related: ["Gameplay systems: Controller schematic", "Prologue link: pier to boat in one Play", "Docks stealth test build", "Docks last run: truck to boat"]
decisions: [{"date": "2026-12-25", "text": "Save the controller buttons in the real docks: Square opens Lu's gate, D-pad Down zaps a camera and finishes a guard.", "quote": "Yes, save them"}, {"date": "2026-12-26", "text": "Try Epic's Game Input plug-in on Jordan's PC only, by cable, then in a small packaged build. Put it back if it fails, and ask again before it goes to Tony.", "quote": "Yes, try it"}]
gallery: [{"src": "/images/controller-support-build/square-prompt.jpg", "caption": "In the docks: the prompt at Lu's gate on a controller, with the hold just started.", "kind": "capture", "status": "Working", "date": "2026-12-25", "source": "/mnt/project-files/controller/square-prompt-in-the-docks.jpg"}]
unreal: {"assets": ["/Game/Megavan/Greybox/Buttons"]}
---
The crew's own controls (move, aim, shoot, cover, swap, command wheel) already have pad buttons: see [[Gameplay systems: Controller schematic]]. The gaps are in the grey Blueprints we added for the docks, which read keyboard and mouse only. This page gives those a button each. Jordan approved the three docks buttons on Dec 25, and holding Square at Lu's box is on the approved camera-riding sheet. The rest are Claude's proposal. **On Dec 26 a real PS5 controller worked in the buttons test level, on Jordan's PC only: see PlayStation controllers below.**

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
| Start menu, films | Works: Cross starts and skips, the D-pad picks a piece |
| Declan's pitch and other talks | Tony's: L1 and right stick for the wheel, Cross to skip. Tried with simulated input only |
| Pier walk, crew swap, commands | The crew's own controls; nothing of ours to add |
| Docks: boxes, cameras, guards, Lu's gate | Saved on Dec 25: Lu's gate, cameras and guards |
| Lu's camera view and catching game | The whole gate hack works, in its test level |
| Truck, boss light, last run | Works in the test levels |

## Clashes, and what we do about them
- **E is the command wheel and the truck's use key.** The wheel slows time, so a use spot closes it while E is held. On the pad Square avoids the clash.
- **Lu's body hears the buttons too.** In the camera view, Cross would make her climb and Circle would roll her away. The library blocks every button except the swap from reaching her body until she unplugs.
- **O did two things.** It showed the objective and restarted the last run as loud. The restart is now on Home.
- **L also hurts the right companion** while the debug panel (P) is open. Close the panel before testing Lu's box.
- **Square also reloads.** At Lu's gate with a part-empty magazine it does both: the gun reloads and the gate still opens.
- **D-pad Down also revives.** Not tried yet with a crew mate down.
- **Circle rolls Gabe out from behind the cab** while he is pinned in the last run. Not solved.

## PlayStation controllers (Dec 26)
By default Unreal on Windows reads only pads that look like an Xbox one, so Jordan's controller did nothing in Play in the docks.

**What works now, on Jordan's PC only:** Epic's Game Input plug-in, with a PS5 controller on a USB cable and Steam not needed. Jordan tried it in `LVL_MV_GB_Buttons`: "controller works". It takes two things:

- `GameInput` and `GameInputWindows` turned on in the project's plug-in list.
- Process Gamepad and Process Controller turned on for Windows in `Config/DefaultInput.ini`. They are off by default, and without them the plug-in loads but listens to nothing:

```ini
[GameInputPlatformSettings_Windows GameInputPlatformSettings]
bProcessGamepad=True
bProcessController=True
```

**Not confirmed yet:**

- The DualShock 4 itself: Windows didn't see one that day, only the PS5 controller.
- Bluetooth, a packaged build, and each button one by one (a held D-pad, a press counting once).
- **Xbox pads may count every press twice** while Unreal's own Xbox plug-in (`XInputDevice`) is on too, by Epic's own warning. Steam Input makes a PlayStation pad look like an Xbox one, so the same goes for an editor opened from Steam. Settle this before the demo.

Without the plug-in, on any other PC, open the editor from Steam with Steam Input on (it worked on Nov 26). The table is from reading, apart from the Game Input test above.

| Way | DualShock 4 and DualSense | Cost and licence |
|---|---|---|
| **Epic's Game Input plug-in** (in use on Jordan's PC) | PS5 controller works; DualShock 4 not tried. In 2025 people reported [no buttons over Bluetooth](https://forums.unrealengine.com/t/tutorial-game-input-for-windows-experimental-release-notes/1763696) | Free, part of Unreal. Microsoft says it [comes with the launcher build since 5.8](https://learn.microsoft.com/en-us/gaming/gdk/docs/gdk-dev/pc-dev/tutorials/get-started-with-unreal-pc/gc-get-started-with-unreal-pc?view=gdk-2610). The game may have to [carry Microsoft's own file](https://learn.microsoft.com/en-us/gaming/gdk/_content/gc/input/overviews/input-nuget) |
| **Steam Input** | Both, Bluetooth too; the game sees an Xbox pad | Free, but only through Steam. [Epic recommends it for Steam games](https://forums.unrealengine.com/t/windows-pc-bluetooth-dualshock4/2744950) |
| **[SDLGamepad](https://github.com/kirzo/SDLGamepad)** (fallback) | Both, as standard pad keys | Free, MIT-0. Lists 5.7 only, early version, everyone has to compile it |
| **Epic's Windows DualShock plug-in** | Both, but not a DualShock 4 over Bluetooth | [Needs Sony's partner files](https://forums.unrealengine.com/t/what-does-the-windows-dualshock-plugin-actually-do/254518) |
| **Epic's Raw Input plug-in** | Set up by hand for each pad; some buttons arrive under generic names | Free, part of Unreal |

- Our Blueprints use the standard pad keys, so Game Input, Steam Input and SDLGamepad should need no rebinding.
- Run only one of them at a time, or a press can count twice.
- Epic lists a held D-pad bug on PS4 pads under Game Input as [fixed for 5.8](https://issues.unrealengine.com/issue/UE-230486). Check our D-pad Down holds in the trial.
- Any plug-in changes the project for Tony too, so nothing goes to Tony without Jordan's yes. Keep the two changed files (`MEGAVAN.uproject`, `Config/DefaultInput.ini`) out of Diversion until then.

## Still missing
- No pause menu, and nothing on Options.
- Through Steam Input the engine can't tell a PlayStation pad from an Xbox one, so the prompts can't pick the right pictures by themselves.

## Ran in Unreal, Dec 24
The library and its test level `LVL_MV_GB_Buttons` pass 49 of 49 with simulated keys: every button on both devices, and Lu's body stays still while the camera view is on. Three things to know:

- **Dead zone.** Unreal takes a quarter off each stick before a Blueprint reads it. The library allows for that. Don't add another dead zone on top.
- **Has Mapping Context** gives the priority first and the yes or no second. Swapped, it still compiles and is wrong.
- **Simulated keys repeat.** A key held with `Input.+key` counts as pressed again every frame, so a test of a single press must let go after one frame (`tap` in `test_buttons.py`).

**Dec 25, the grey Blueprints.** Simulated keys again, with the player put in place by script.

- **Saved:** the truck's tape and cases, the boss light's switch, and the last run's restart key.
- **Saved in the docks:** after all 52 older checks passed. Square opened Lu's gate after 4 seconds for Lu and did nothing for Gabe, a camera died after 2 seconds of D-pad Down, a tap knocked a guard out and a hold killed. The keyboard keys still work.
- **The prompt at Lu's gate, saved:** Square on a controller, L on the keyboard, 6 of 6. The first run gave 5 of 6: the prompt missed one press while the test was writing a large screenshot. That is the likely cause, not proven; without screenshots it switched every time.
- **Not tried:** D-pad Down with a crew mate down, and a hold of exactly 0.7 seconds.

## How it's built
`BPFL_MV_GB_Buttons` is the only place where our Blueprints name a key. They ask it for an action: `Held("Use")`, `Tapped("Skip")`, `LookX`, `LookY`, `AimX`, `AimY`, `Tune`, and `Quiet` for the camera view. To move a button, change one row of its table. `IMC_Default` and Tony's assets are only read.

- `Tapped` works only in something that runs every frame; a timer misses the press.
- `Quiet` adds a mapping context above `IMC_Default` that takes the buttons and does nothing with them. Our own reads still see them: that passed in Unreal.

## Files
`/mnt/project-files/controller/`: `PadButtons.zip` with its README, `source/` with the table (`buttons.py`) and the checks, and `results/` when Unreal has run it. `PadButtonsPlace.zip` saved the docks part; its undo copies are in `Saved/Backups/PadButtonsPlace_20261225_103838`.
