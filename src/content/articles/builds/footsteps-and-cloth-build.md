---
title: "Footsteps and cloth build"
type: "build"
canon: "Proposed"
summary: "How footsteps and cloth work in Wwise: three thin layers per step (ground, shoes, water), one cloth swish per step, driven by the footfall marks already in the animations. 50 placeholder sounds and a grey test level are packed, not run yet."
aliases: ["Footsteps", "Foley", "Cloth movement", "Footstep sounds"]
tags: ["production", "prologue", "audio", "wwise"]
fields: {"area": "Everybody who walks", "level": "LVL_MV_GB_Footsteps (test level, not made yet)", "status": "Both packages checked outside Wwise and Unreal, waiting for a slot on Jordan's PC", "lead": "Audio Lead", "updated": "2026-12-28"}
files: "/mnt/project-files/footsteps/: GBFootstepsWwise.zip, GBFootsteps.zip, source/, footsteps-sketch.mp3, note-for-tony.md"
related: ["Wwise integration build", "Sound shot list", "Docks placeholder sound build", "Walk first: why Gabe jogs, and the stand-in"]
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
- **Game parameters:** `Fol_Speed` (cm/s) sets level and tone, `Fol_Crouch` makes it quieter and duller, `Fol_Guard` adds 3 dB for guards.
- **Distance:** 12 m for the crew, about 22 m for guards, because hearing one coming matters in stealth.
- **Buses:** `SFX > Foley > Fol_Steps` and `Fol_Cloth`. Guards have no bus of their own, because every ground sound would then be in the project twice. `Fol_Guard` is their level control.
- **Limit:** 32 sounds at once, and the farthest feet drop out first.
- **Behind walls:** steps are muffled like other world sounds, by Jordan's rule of Dec 27 ([[Voice line pipeline build]]). Whether a guard behind a container can still be heard has to be checked in the test level.

**Ground names.** An actor tag wins: `Surface.Concrete`, `Surface.Metal`, `Surface.Wood`, `Surface.Gravel`. Then words in the mesh's name, such as "plank" or "grating". Anything else is concrete.

## How it hooks in
Tony's animations and Epic's component stay as they are. In Play, our `BP_MV_GB_Footsteps` (one per level) hands each character a sound list of silent markers. It catches each marker in the frame it starts, looks at the ground under that foot and posts the Wwise events on a component of its own at the hips, so voices aren't touched.

It's a workaround. The clean version is one event dispatcher in `AC_FoleyEvents`; the note for Tony is written, not sent.

## Sounds
- The 50 placeholders are made in code, so there is no licence to record. They bring the project from 148 sounds to 198.
- Jordan, Dec 28, on the number of sounds: "i don't believe we're limited." So there's no cap in the plan. The next SoundBank rebuild will confirm it.
- **First recordings,** about 160 short files: 8 walk and 8 run per ground, 8 per shoe, 8 per outfit, about 14 for water. Drop them into the matching random container and delete the placeholders. The [[Sound shot list]] has the wider list.

## Next
1. Run the Wwise package, rebuild the SoundBanks, then run the Unreal one. The test has 11 results.
2. Jordan listens in the test level.
3. Real docks only after Jordan's yes. It needs the tags on the ground pieces and the puddle spots.
