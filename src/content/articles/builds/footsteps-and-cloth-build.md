---
title: "Footsteps and cloth build"
type: "build"
canon: "Proposed"
summary: "How footsteps and cloth work in Wwise: three thin layers per step (ground, shoes, water), one cloth swish per step, driven by the footfall marks already in the animations. 50 placeholder sounds are in the Wwise project and the grey test level works. Saved in the real docks on Dec 31, not heard by Jordan yet."
aliases: ["Footsteps", "Foley", "Cloth movement", "Footstep sounds"]
tags: ["production", "prologue", "audio", "wwise"]
fields: {"area": "Everybody who walks", "level": "LVL_MV_Prologue_Docks, LVL_MV_GB_Footsteps (test level)", "status": "Saved in Wwise and Unreal on Dec 28, not in Diversion. All results pass, guards behind cover included. Jumps and landings sound once. In the real docks since Dec 31, switched on. Jordan has not heard any of it", "lead": "Audio Lead", "updated": "2026-12-31"}
files: "/mnt/project-files/footsteps/: FootstepsDocks.zip, GBFootstepsWwise.zip, GBFootsteps.zip, source/, footsteps-sketch.mp3, note-for-tony.md"
related: ["Wwise integration build", "Sound shot list", "Docks placeholder sound build", "Walk first: why Gabe jogs, and the stand-in", "Moving the docks test work into the docks"]
decisions: [{"date": "2026-12-28", "text": "Guards' footsteps stay audible behind cover: 6 dB louder, and at most 8 dB quieter behind a wall. An exception to the full muffling of world sounds, for guards' steps and cloth only.", "quote": "Keep guards audible"}]
source: "Thread \"Add footsteps and cloth sounds\" (Dec 28)"
---

Jordan asked on Dec 28 for footsteps for everybody and "maybe some cloth movement", and how to set that up in Wwise. This is the setup we proposed. Jordan directs the audio, so the sounds, levels and distances are all open.

## What the game had
- The animations mark every footfall: walk, run, scuff, jump, land. `BP_AnimNotify_FoleyEvent` calls `AC_FoleyEvents` on the character, which plays a sound from `DefaultFoleyEventAudioBank`.
- That is Epic's sample, unchanged. Everybody gets the same sneaker on concrete, on every surface.
- The project has no physical surfaces set up, so the ground can't be read from the material today.

## The setup

| Layer | Picked by | Wwise switch group |
|---|---|---|
| Ground: concrete, metal, wood, gravel. Walk and run are separate recordings | What is under the foot | `Fol_Surface`, `Fol_Gait` |
| Shoes and weight: Gabe, Wren, Lu, goblin, dwarf, orc, human guard | Who is walking | `Fol_Shoe` |
| Water: dry, damp, puddle | The spot | `Fol_Water` |
| Cloth: coat, leather, light, guard's kit. One swish per step, up to 60 ms late | What they wear | `Fol_Outfit` |

- **Two events:** `Play_Fol_Step` plays the first three layers together, `Play_Fol_Cloth` the last.
- **Game parameters:** `Fol_Speed` (cm/s) sets level and tone, `Fol_Crouch` makes it quieter and duller, `Fol_Guard` adds 9 dB for guards since Dec 28; it was 3.
- **Distance:** 12 m for the crew, about 22 m for guards, because hearing one coming matters in stealth.
- **Buses:** `SFX > Foley > Fol_Steps` and `Fol_Cloth`. Guards have no bus of their own, because every ground sound would then be in the project twice. `Fol_Guard` is their level control.
- **Limit:** 32 sounds at once, and the farthest feet drop out first.
- **Behind walls:** guards stay audible, at most 8 dB quieter (Jordan, Dec 28). Everybody else keeps the full muffling, by Jordan's rule of Dec 27 ([[Voice line pipeline build]]). Measured: see below.

**Ground names.** An actor tag wins: `Surface.Concrete`, `Surface.Metal`, `Surface.Wood`, `Surface.Gravel`. Then words in the mesh's name, such as "plank" or "grating". Anything else is concrete.

## How it hooks in
Tony's animations and Epic's component stay as they are. In Play, our `BP_MV_GB_Footsteps` (one per level) hands each character a sound list of silent markers. It catches each marker in the frame it starts, looks at the ground under that foot and posts the Wwise events on a component of its own at the hips, so voices aren't touched.

It's a workaround. The clean version is one event dispatcher in `AC_FoleyEvents`; the note for Tony is written, not sent.

## Test results, Dec 28
`LVL_MV_GB_Footsteps`, in `/Game/Megavan/Greybox/Footsteps`: a strip of metal, wood, gravel and concrete with a puddle, three walkers, and the guards' yard beside it.

| Check | Result |
|---|---|
| Steps follow the ground, for Gabe, goblin, dwarf and orc | Pass |
| Puddle splashes, both feet, no double steps, and walkers who were far off step again when the player is near | Pass |
| Old sneaker sounds | None played |
| First version: a guard in the open, about 8 m away | Heard. Loudest 50 ms between -29 and -40 dB |
| The same guard behind a wall, 9 to 11 m away | Almost silent: about 30 dB down overall, and about 50 dB down above 1 kHz, where steps cut through rain |
| Walk, jog and sprint speeds | 170, 340 and up to 550 cm/s |
| Guards kept audible: one guard, one spot, with and without a wall | 6.8 dB quieter behind it |
| An orc worker, who keeps the full muffling | 33.4 dB quieter behind it |
| Crouching | Works, about 9 dB quieter than jogging |
| Shoes on Wren and Lu | Change correctly when their bodies are put on the player. Not heard on the crew walking along |
| Nine people moving within 8 m | No clipping. At most 6 steps in half a second |
| Frame time | Too small to measure |
| Jumps and landings | Each sounds once: 4 of 4 jumps and 4 of 4 landings |

**Guards behind cover.** The docks' placeholder rain and yard bed sit at about -32 dB. Mixed with the test recordings, a guard in the open pokes through and a guard behind a wall is lost. Jordan chose to keep guards audible. How it works, saved on Dec 28:
- Crew and guards share one distance setting in Wwise, so `ATT_Foley` has the gentle muffling for everybody: 7 dB and a low-pass of 30, for obstruction, occlusion, diffraction and transmission. The project's high-pass and shelf muffling are off for it. The shelf had to be set in the work unit file, as for `ATT_Barks`; its name there is `DSF`.
- When a crew member or worker steps with a wall between them and the camera, the Blueprint sets `Fol_Guard` to -1, which takes off another 23 dB. So they keep about the effect they have now.
- A wall in the test level lets the same guard be recorded with and without cover from one spot.

**Far away.** The Blueprint skips anyone more than 25 m from the camera, because steps can't be heard past 22 m.

**One sound per jump.** The animations mark both feet, 0.02 to 0.05 seconds apart. The first mark speaks for both, and for a step within 0.15 seconds after it.

**A burst in some recordings.** Some test recordings have a loud burst where they start or stop, and others have none. It looks like Wwise's recorder, not the game. Jordan's ears settle it: is there a click when nothing is being recorded?

## Gotchas
- `AC_FoleyEvents` has no attenuation or concurrency setting to change, and its sounds start at the root with no foot named. We take the foot that is lower at that moment.
- `GetOrCreateAkComponent` never made a component in Wwise 2026.1.5. Use Add Component by Class with `AkComponent`, then attach it.
- Unreal doesn't start a sound of 1 second or less that is out of earshot, so the silent markers are 1.2 seconds long.
- Wwise's API refuses several unnamed actions in one `object.set`. Add an event's actions one at a time.

## Sounds
- The 50 placeholders are made in code, so there is no licence to record. They brought the project from 148 sounds to 198.
- Jordan, Dec 28, on the number of sounds: "i don't believe we're limited." So there's no cap in the plan.
- **First recordings,** about 160 short files: 8 walk and 8 run per ground, 8 per shoe, 8 per outfit, about 14 for water. Drop them into the matching random container and delete the placeholders. The [[Sound shot list]] has the wider list.

## Into the real docks
Jordan opened the real docks for this on Dec 31 ([[Moving the docks test work into the docks]], step 5). It is saved there since Dec 31, switched on. In a short Play it found 18 people, gave the three crew their own shoes, and read damp wood at the landing and damp concrete and puddle near Gate 1. Nobody has listened yet.

- One `BP_MV_GB_Footsteps` in a sublevel of its own, `LVL_MV_Prologue_Docks_Footsteps`. No other actor changes, so nothing gets a tag.
- **Off switch:** `On` on that actor, or `docks_footsteps.switch(False)`. Off, everybody has the old sneaker steps again.
- **Ground:** planks on the landing float and its steps, metal on Gate 1's stairs and the roof, on containers and trailers. The rest is concrete. The stairs and the float are grey boxes with no telling name, so they are zones on our actor (`ZoneSpots`, `ZoneSizes`, `ZoneYaws`, `ZoneKinds`). If those stairs move, move the zone.
- **Puddles:** the floor has about 150 patches of water. The 95 circles that cover the larger ones are worked out from the map its material reads (`source/puddle_circles.py`). If the floor's map changes, run that again. Height counts now, so a roof over a puddle doesn't splash.
- **Goblin shoes:** the guards wear the human guard's body as a stand-in, so they got human shoes. They are goblins in the story and in their voices, so `GoblinShoes.zip` gives them the goblin shoe. Not run yet. When real human guards come in, they need a tag or a body name of their own.
- **Not confirmed in the docks yet:** metal on Gate 1's stairs, a guard behind real cover against the docks' own rain (at least 3 dB over it, A-weighted; the older recordings suggest about 5), nothing playing twice, one frame reading.

## Next
1. `GoblinShoes.zip` runs.
2. Jordan listens in the docks: the crew walking together, a guard behind cover, and whether anything clicks.
3. Jordan's own recordings replace the placeholders.
