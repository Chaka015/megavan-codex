---
title: "Gameplay systems: Controller schematic"
type: "tdd"
canon: "Canon"
summary: "The button map as of Dec 5: the Nov 26 schematic with the changes since (Tony's GASP build, Nov 28; Overclock cut and R3 kept for the shoulder swap, Dec 1). Change IMCDefault first, then this table. PS5 names come..."
tags: ["technical"]
fields: {"doc": "TDD", "area": "Gameplay code and Blueprints", "part_of": "[[Gameplay systems]]", "order": 1100, "updated": "2026-12-25"}
related: ["Gameplay systems", "Controller support for the prologue"]
source: "Moved from Google Docs on Dec 21, 2026 (Jordan: the Codex holds everything, GDD and TDD included)"
source_url: "https://docs.google.com/document/d/1P0MS0CSFxvjVcw5yVJ_F79ME9T7jk5Gga3rTIaAZbnI/edit"
---
The button map as of Dec 5: the Nov 26 schematic with the changes since (Tony's GASP build, Nov 28; Overclock cut and R3 kept for the shoulder swap, Dec 1). Change IMC\_Default first, then this table. PS5 names come first, Xbox in brackets. The DualSense runs through Steam Input, so open the editor from Steam. Tony's bindings (C, V, R3) were checked by calling the events, not by pressing the keys, and Jordan's hands-on pad test is still open.

| Action | Pad | Keyboard and mouse | Input Action |
| :---- | :---- | :---- | :---- |
| Move | Left stick | W A S D, arrow keys | IA\_Move |
| Look | Right stick | Mouse | IA\_Look, IA\_MouseLook |
| Walk toggle | Stick below 0.7 walks | Left Alt | IA\_Walk |
| Sprint | L3 (left stick click) | Left Shift | IA\_Sprint |
| Climb or vault at a wall, otherwise interact | Cross (A) | Space | IA\_Interact\_Traverse |
| Aim, hold | L2 (LT) | Right mouse | IA\_Aim |
| Fire | R2 (RT) | Left mouse | IA\_Fire |
| Reload | Square (X) | R | IA\_Reload |
| Roll | Circle (B) | Left Ctrl | IA\_Dive |
| Cover in and out (crouch with no wall) | Triangle (Y) | C | IA\_Cover |
| Shoulder swap | R3 (right stick click) | V | IA\_ShoulderSwap |
| Swap character | R1 (RB) | Tab | IA\_SwapCrew |
| Command wheel, hold | L1 (LB), then right stick | E, then mouse | IA\_CommandWheel |
| Revive, hold 3 s | D-pad Down | F | IA\_Revive |
| Take down a guard from behind (Tony, Dec 22) | D-pad Down | F | IA\_Takedown |
| Pistol | D-pad Left | 1 | IA\_Weapon1 |
| Rifle | D-pad Up | 2 | IA\_Weapon2 |
| Shotgun | D-pad Right | 3 | IA\_Weapon3 |

While the command wheel is open the right stick or mouse picks the command and the camera does not move: left half is the next crew member, right half the one after; up is Move To, middle Hold, down Follow. Out of cover, C with no wall in reach toggles crouch. Free on the pad: the touchpad, Options and Create. Waiting for a button: Target, and weapons free or hold fire (both fit on the wheel), and lock-on (not wired). If the D-pad is wanted for something else, weapon switching can drop to one cycle button.  
Debug keys, keyboard only, in /Game/Input/Actions/Debug, meant to work only while the panel shows: P shows the panel, K hurts the player 25, N downs the player, J and L hurt the left and right companion 25, B and M down them, Y heals and revives everyone, G is god mode, T switches the sentry. They share IMC\_Default and should move to their own mapping context before anything ships.

Buttons for the docks' use spots, Lu's camera view and the start menu are proposed on [[Controller support for the prologue]].
