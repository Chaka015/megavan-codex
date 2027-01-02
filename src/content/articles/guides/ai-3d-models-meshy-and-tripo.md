---
title: "AI 3D models: Meshy and Tripo"
type: "guide"
canon: "Proposed"
summary: "Which assets to try in Meshy before the plan ends, which stay in Blender, what the credits and rights are, and whether Tripo is worth paying for."
aliases: ["Meshy", "Tripo", "Image to 3D", "AI 3D"]
tags: ["studio", "art", "props", "tools", "claude"]
fields: {"topic": "AI model generators", "applies_to": "High-priority pieces, and the orc workers and guard", "updated": "2026-12-29"}
related: ["Guards, dock workers and townsfolk (Dec 29)", "AI build process: ideas to trial", "Hero zone and poly budgets", "TDD: Toolchain and who drives what", "Character tech: Heads"]
decisions: [{"date": "2026-12-29", "text": "Use up the Meshy credits before the plan renews on January 1, 2027. All sixteen people in the approved paintings may be made.", "quote": "we need to use. this. up."}, {"date": "2026-12-26", "text": "The woman and the young man in the docks yard move about 3 m into the light of a lamp that is already there.", "quote": "Chose \"Move them into the light\" on a decision card"}, {"date": "2026-12-25", "text": "The dwarf guard replaces the stand-in at his planned post in the docks, yard (25, 52), with the same sight and health and no extra guard. He is saved once he turns, falls and takes shots properly and the docks tests pass.", "quote": "Chose \"Yes, swap him in\" on a decision card"}, {"date": "2026-12-25", "text": "The orc woman takes the docks yard's third worker spot, in place of a second copy of the older man. She is saved once she walks, runs and falls properly and the docks tests pass.", "quote": "Chose \"Yes, add her\" on a decision card"}, {"date": "2026-12-25", "text": "The older and the young orc worker replace the docks yard's stand-in cylinders, once their update passes a test in Unreal. The woman follows when her face is fixed. The guard wasn't part of this choice.", "quote": "Chose \"Two men now, woman later\" on a decision card"}, {"date": "2026-12-24", "text": "Seven more figures approved for Meshy: a dwarf guard, three stall keepers and three passers-by. Nothing goes into the pier level while Tony is working there.", "quote": "Chose \"Make all seven\" on a decision card"}, {"date": "2026-12-24", "text": "Orc look approved: three dock workers in their own clothes and a guard in the black uniform with clear eyes. Their plain views may be uploaded to Meshy.", "quote": "Chose \"Own clothes, uniformed guard\" on a decision card"}, {"date": "2026-12-24", "text": "The orc dock workers and the checkpoint orc guard can be built with Meshy, once Jordan approves Gemini concepts of them.", "quote": "I'm okay with workers a guards being built but i want to approve concepts first that are to our vision thru gemini before we use meshy"}, {"date": "2026-12-24", "text": "Meshy credits go on high-priority pieces, not small props such as rope.", "quote": "A rope is not worth meshy credits. That should be high prio stuff, not the smallest props"}, {"date": "2026-12-24", "text": "Check Fab for something we can use before creating a new item, in Meshy or in Blender.", "quote": "Use fab to see what we can use that’s available there before we create new items"}, {"date": "2026-12-23", "text": "The Meshy plan ends at the end of December. Until then, use it as well as we can instead of making everything in Blender. Whether to take up Tripo is open.", "quote": "let's make sure that we're using them as effectively as possible instead of having you have to do everything in Blender"}]
---
The decisions above are Jordan's. Everything below is Claude's proposal. The orc workers, the orc guard's body and the six figures below were made in Meshy first. The last batch, sixteen people from Dec 29, is on [[Guards, dock workers and townsfolk (Dec 29)]].

## What goes where
| Try in Meshy | Keep in Blender |
|---|---|
| High-priority pieces the player sees that are organic or sculpted, and that we do not own and Fab does not have. Not small dressing props | Anything with straight panels, thin poles, glass, lettering or moving parts |
| Carved stone and ornament, once a design is approved | Cranes, buildings, vehicles, the tripod camera and light stand, story props |

Why: our mockup-to-Blender route already matches an approved picture closely on hard shapes. Soft goods were its weak spot (the duffel had to be remade). A generated model is one fused skin, so separate parts, clean glass and exact lettering are the wrong job for it.

## How a prop goes through
1. Check the packs we own, then Fab. Only make what neither has. Free items first; propose any download before starting it.
2. Draw a plain picture with no Megavan names or logos. Jordan approves it.
3. Generate from that picture: private licence, textured with PBR maps, highest geometry setting.
4. Clean up in Blender: scale, pivot, triangle budget (Hero 120k, Mid 25k, Low 5k), rebaked textures.
5. Art Director review beside our Blender-made props, then Unreal.

Start with one piece. If it misses the bar after cleanup, stop there.

## The orc workers and guard (built Dec 24, 2026)
The older and the young worker replaced the stand-in workers in the docks yard on Dec 25. Fab had no free orc in work clothes or uniform. Pictures are on [[Orcs]].

| | State |
|---|---|
| Older man (WorkerA) | In the docks as Worker One |
| Young man (WorkerC) | In the docks as Worker Two. Reads older than 25 |
| Woman (WorkerB) | Saved in Unreal with her new face, sharp eyes and four detail levels, and in the docks as Worker Three (Dec 25). The Art Director passed her as a background worker, not for a dialogue close-up. Her eyes are clear at 2 m and through a long lens, and soft at 3 m. Her bun reads dark brown in the docks. Later: her open eyes and teeth look like a grin when she lies dead |
| Guard (Guard) | Saved in Unreal, placed nowhere. Body from Meshy; vest, forearm guards, belt, radio, baton, pistol, handcuffs and gloves modelled by hand. His new hands, wrist buckles and forearm straps passed in Unreal and are saved (Dec 25) |

![The three workers in Unreal, night and rain, one sodium lamp](/images/ai-3d-models-meshy-and-tripo/orc-workers-unreal.jpg)

- **Cost:** 35 credits each (30 for the textured model, 5 for the skeleton). 963 credits were left on Dec 24, after all four.
- **Size:** the workers are 72,996 triangles close up, then 40k, 14k and 10k further away (the woman 40k, 28k and 22k). The guard is 119,774, then 56k, 26k and 20k. Colour and normal maps are capped at 2K, except the guard's colour map at 4K. Before update 1, textures took about 35 MB per worker and 70 MB for the guard.
- **The guard:** 119,774 triangles, 52 bones with separate fingers, and three animations: standing, holding out a hand, walking. Four material slots: body, tusks, gear and the radio's red lamp. Place him at scale 1.12 (about 2.13 m).
- **Close to the player:** use Meshy for the body and cloth only. Hard gear built separately looks sharper and can be changed on its own. Meshy's fingers come fused, so ours were rebuilt from the knuckles.
- **What Meshy gets right:** clothes, folds, boots and colour, close to the approved picture.
- **What it doesn't:** eyes and tusks are only painted on, hands have no finger bones, jackets tear at the armpit when the arms move, and faces drift older and angrier than the picture.
- **Clean up in this order:** weld the raw mesh first, or reducing it opens the seams. Then new UVs, bake the maps, repaint the eyes, model the tusks, smooth the shoulder weights and add finger bones.
- **In Unreal:** saved in `/Game/Megavan/Characters/Orcs` (`WorkerA`, `WorkerB`, `WorkerC`, `Guard`, `M_OrcWet`). Every figure has all four detail levels. The dwarf guard's buckles are fixed and saved too.
- **In the docks yard (Dec 25):** Worker One is the older man, Two the young man and Three the woman. Their bodies are `ST_Body_Worker_One`, `_Two` and `_Three` (`BP_MV_GB_OrcBody`) in `LVL_MV_Prologue_Docks_Stealth`. Each rides on one of the old stand-ins, which is hidden in Play and still does the seeing, running and reporting. The yard runs no slower. The Art Director passed them for the demo yard. A soft dark patch under each man (`M_MV_GB_ContactShade`) stands in for a shadow, because the nearest crane lamps cast none. Wetness stays at 0. Still to fix: a fallen man floats slightly and keeps one forearm up, and Worker Two stands beside the phone, not in front of it. A navy jacket for Worker Three is with Jordan.
- **Their animations are temporary and Tony's to replace:** walk, run and standing loops, blended in `BS_OrcWorker_A` and `BS_OrcWorker_C`, and a simple fall. To wipe them, delete the three `ST_Body_Worker` actors and the stand-ins show again.
- **Holes in lower-detail versions:** the clothes are thick, with an outer and an inner layer, and Blender's Decimate pushes the layers through each other. Many gaps open only when the figure walks, so a test standing still misses them. Use `lods.py` (meshoptimizer, which also keeps the walking shapes), then `gap3.py` to test it at rest and in six walk frames. Both are in `/mnt/project-files/orc-concepts/tools/`.
- **Cloudy eyes:** on a Meshy figure the eyes share the body's texture, so an iris can be about 7 pixels wide at 2K. The woman's eyes now sit on small surfaces of their own with a spare corner of the texture, about five times sharper at the same map size (`eyes.py`, in the same tools folder).
- **Dark hair that looks grey:** near-black hair shows mostly the plain shine that every surface has. Marking the bun as metal in the ORM map's blue channel makes that shine brown. It works in Unreal: her bun now reads dark brown.
- **Workers Two and Three stand in the light (saved Dec 26):** about 3 m east of their first spot, lit by the yard tractor's own lamps. Both still run to the phone, and Wren and Lu get past them. The Art Director passed the move. Minor: jagged shadow edges from that lamp, and the dwarf guard is hard to see from behind while the moving light is off him.
- **The dwarf guard (Dec 25; a new model took his place on Jan 1, see [[Docks stealth test build]]):** `ST_Body_Dwarf` (`BP_MV_GB_DwarfBody`) rides on the stand-in `ST_Dwarf`. Sight times match the old guard's. The stand-in's hidden model still takes the shots, shrunk to 0.83, so a shot over his head misses. Don't hide that actor itself: a hidden actor can't see in MissionCharts. Temporary: his feet slide a little in the turn, he lies arched when shot from the front, and his meter sits at the old guard's height.
- **Ragdoll joint limits:** `SetConstraintLimits` does nothing and gives no error. Check a fall in Play, not the numbers in the asset.
- **Parts that go dark or vanish:** check for parts that are inside out. Sixteen small buckles and belt pieces on the dwarf guard, and a similar set on the orc guard, faced inward; Blender shows both sides, Unreal only the front. `inout.py` lists them, in the same tools folder. A hole that looks like a tear can also be a tiny tunnel in the mesh or black specks baked into the paint: look at the mesh without its paint first.
- **Dark patches at lower detail levels:** Unreal recomputes the normals of imported lower levels, and full detail doesn't. Turn `recompute_normals` off for LOD1 to LOD3. Confirmed on Dec 25.
- **Import faults to expect:** Meshy's animation files are in metres, so import them at scale 100 or the body vanishes. Meshes can lose their material slots on import. Its clips start and end between whole frames (0.8 to 25.6), so read them at their own ends or the loop jumps by 2.6 cm.
- **Walking speed:** measured in Unreal on Dec 25, the walks cover 153 to 163 cm/s and the runs 506 to 576. Nobody has watched the feet over a distance yet. Start each worker at a different point, or they march in step.
- **Still to do:** fuller side hair for the woman, hands fitted to the real container, more varied height and build, and Tony's check of the skeletons. For the guard: closer skin detail, a sharper holster, and a more angular vest like the concept's.

Files and scripts: `/mnt/project-files/orc-concepts/` (`log.md`, `meshy/`, `meshy/worker1/tools/`, `unreal/`).

## Townsfolk and a dwarf guard (built Dec 25, 2026)
Jordan approved all seven. Six are built and saved in Unreal (`/Game/Megavan/Characters/Guards/DwarfGuard` and `/Townsfolk/<Name>`); only the dwarf guard is in a level, at his post in the docks. Tony checks the skeletons and animation.

| Figure | Height | Triangles | State |
|---|---|---|---|
| Dwarf security guard, for the docks | 137 cm | 111,499 | Fixed after the Unreal test (cap and straps). Armour, belt, baton, radio, cap and badge modelled by hand |
| Orc fishmonger, stall | 192 cm | 60,864 | Fixed after the Unreal test (eyes and tusks) |
| Dwarf charm seller, stall | 137 cm | 59,658 | Fixed after the Unreal test (hair loops, a patch on her neck) |
| Elf tape seller, stall | 188 cm | 62,170 | Art Director: ready to place behind a stall. Has a ponytail, where the approved picture has loose hair |
| Dwarf businessman, passer-by | 140 cm | 75,000 | On the pier since Dec 30. A second, more dwarven one joined him on Jan 1: [[People you pass on the pier]] |
| Elf woman in a pale raincoat, passer-by | 180 cm | 75,000 | Fixed after the Unreal test (fringe, shoes) |
| Young orc in a track jacket, passer-by | | | Not made. Gemini and Meshy both declined his picture |

![The six figures](/images/ai-3d-models-meshy-and-tripo/six-figures.jpg)

![In Unreal beside Wren, who is on the right](/images/ai-3d-models-meshy-and-tripo/six-figures-unreal.jpg)

- **Quality:** clearly below Wren in face, eyes and hair, but good enough for background people (Art Director, Dec 25). Don't use one for a speaking part.
- **Update 1:** the fixes in the table and three lower-detail versions each. The dwarf guard and the dwarf businessman passed in Unreal and are saved. The other four had gaps; their new files passed and are saved (Dec 25). The elf man's underarm is closed, but still looks ragged in hard side light. The Art Director calls the dwarf guard locked for the demo at his post in the docks, where he was saved on Dec 25 (see [[Docks stealth test build]]); later he could use slightly darker skin, a less shiny cap and a brighter badge.
- **Size:** all are over the Mid budget of 25k triangles up close. Update 1 adds 40k, 14k and 10k versions for distance (40k, 16k and 12.5k for the charm seller; 54k, 26k and 20k for the guard). Check the frame rate before using many.
- **Walking speed at scale 1, in cm/s:** guard 107, fishmonger 149, charm seller 97, tape seller 145, businessman 111, elf woman 144. Nobody has been watched moving across a floor yet.
- **Still weak:** moulded hair, painted eyes, one bone for all four fingers, and small creases on coat backs when walking.
- **Long coats and loose sleeves:** Meshy fuses a sleeve to the body where they touch, so it stretches when the arm swings. `civrig.py` cuts them apart, walls both sides and gives the coat its own weights.
- **Orc skin:** asking for "browner" turned the orcs into brown-skinned humans. Ask for "greyed deep moss green, no brown".
- **Humans:** Epic's free [MetaHuman Crowd Sample](https://www.fab.com/listings/5f481d73-afb1-4d94-ba6e-7cabf5d296fa) (Unreal 5.8 to 5.9) can fill in the human crowd. Not downloaded or tested. Its listing says no use with AI, so it never goes into Meshy.
- **Why these:** 20 of the crowd figures on the pier walk stand within 6 m of the player as flat black cutouts, and nobody runs the stalls. See [[Pier walk build]].

Files: `/mnt/project-files/meshy-last-credits/` (`log.md`, `pictures/`, `blend/`, `tools/`, `unreal/SixFigures_for_Unreal.zip`).

## What Fab has for the first three props (checked Dec 24, 2026)
Found with a search inside the Unreal editor. All are free Quixel scans under both Fab licences. All three were tried in an empty test level on Dec 24; nothing is placed.

| Prop | What we own | Free on Fab |
|---|---|---|
| Sandbags | None | [Sandbag Pile](https://www.fab.com/listings/5bb343d3-f805-4a3b-bced-d3cb7e5692e2), 0.61 x 0.59 x 0.59 m; repeat and turn it to make a stack |
| Rope coil | `SM_OTP_RopeCoil`, too plain for close up; `SM_Quay_Rope`, a hanging line | [Bundled Rope Coil](https://www.fab.com/listings/7d418d8c-8daf-4dd0-8fb5-3af2b94bd135), 0.29 x 0.39 x 0.13 m; may be too small for a mooring coil |
| Tarped pallet | Bare wooden pallets only | [Industrial Junkyard Storage Pallet Wood Tarp](https://www.fab.com/listings/90893ea5-4909-4694-9e1b-416162109836), 1.01 x 1.5 x 1.04 m |

**Test result (Art Director, Dec 24):** background use only. Each is 4,500 to 6,200 triangles and 21 to 24 MB. Nothing is in a real level.
- **Use our wet materials.** The Fab meshes still carry their own dry ones, so put ours on every placed copy: `MI_MV_Sandbag_Wet`, `MI_MV_RopeCoil_Wet` and `MI_MV_PalletTarp_Wet`, in `/Game/Megavan/Materials/FabWet`. Check them again in the docks with rain on.
- **Sandbags:** lock. One row is 59 cm high; cover needs a full second row, about 1 m. Turn the piles so the repeats and one jagged hole don't show.
- **Rope:** lock, at real size only and seen from about 2 m or more. Enlarged 2.5 times, the loops look angular, so it cannot stand in for a large mooring coil. That coil is not worth Meshy credits (Jordan, Dec 24).
- **Pallet:** lock with fixes. Turn the open fold on its left end away from the player. The strap still reads dark brown up close.
- **Not tested:** collision, and the look in the real docks light.

Pictures: `/mnt/project-files/meshy-trial/fab-wet-dec24/tuning/` (final look, with the material script) and `fab-test-dec24/` (as downloaded).

Also free: Quixel's [Tarped Crate](https://www.fab.com/listings/8aa1f000-e6b2-48dc-b33d-e233fdf59956), and [Free Fishing Harbor Essentials](https://www.fab.com/listings/9d59365c-c397-4ba8-9b21-fafa742f7681) (pots, buoys, a fish tote). We already own rubbish bag groups and a good worn crate (`SM_Shack_Crate`). No free fishing net pile turned up. The full list is in `/mnt/project-files/fab-search-dec24/1_meshy/list.md`.

- **Licence:** Fab's Personal tier is for people who made US$100,000 or less in the last 12 months ([Epic](https://dev.epicgames.com/documentation/en-us/fab/licenses-and-pricing-in-fab)).
- **AI labels:** some listings say "Generated with AI: Yes". Others say "Allows usage with AI: No" (the Sandbag Pile does), so never feed those to Meshy or Tripo.

## Meshy facts (checked Dec 23, 2026)
- **Price:** the subscription page showed Pro at C$28 a month with 1,000 credits and Premium at C$56 with 3,000. Jordan has Pro, which renews on January 1, 2027 at 3:12 PM.
- **Two kinds of credits:** general credits work everywhere, the command-line tool included. Agent credits (300 on Dec 29) only work in chats with Meshy's agent on its site, and they end with the plan. After the Dec 29 batch and one retry on Dec 30, 513 general and 30 agent credits were left ([how credits work](https://help.meshy.ai/en/articles/9991981-how-do-meshy-credits-work)).
- **Cost:** about 30 to 35 credits for a textured model, so 1,000 credits is roughly 28 to 33 tries.
- **End date:** paid credits refill on the date the plan started, not on the 1st, and unused ones are lost when the paid period ends. Meshy says to cancel a day or two before renewal. Purchased and bonus credits stay in the account. ([credits](https://help.meshy.ai/en/articles/9991991-when-will-my-credits-reset), [cancelling](https://help.meshy.ai/en/articles/9991951-how-to-cancel-your-meshy-subscription))
- **Rights after the plan ends:** models made private on a paid plan stay private and ours. New ones after that are CC BY 4.0. ([licence](https://help.meshy.ai/en/articles/9992023-if-i-cancel-my-subscription-will-all-my-models-revert-to-a-cc-by-4-0-license))
- **Files:** paid-plan models stay downloadable, but the [terms](https://www.meshy.ai/terms-of-use) allow deletion from inactive accounts. Download everything, the head models included, before the plan ends.
- **Training:** the terms let Meshy train on what non-Enterprise customers upload and make, unless they email support to opt out. Send nothing unreleased without Jordan's yes.
- **API:** Pro and higher can create a key, which would let Claude run it without a browser. API downloads expire after three days. The plan's monthly credits pay for it ([pricing](https://docs.meshy.ai/api/pricing.md)).
- **How Claude reaches it:** Jordan added the Meshy plugin on Dec 24. It runs Meshy's own command-line tool, signs in with a short code Jordan approves, and spends the plan's credits. It can build from two to four pictures of one object, for 30 to 35 credits textured. See [[AI build process: ideas to trial]] for how to draw them.

## Tripo facts (checked Dec 26, 2026)
- **Price:** Professional is US$20 a month (US$13 billed yearly) for 3,000 credits. Its newest detailed model costs 30 credits before texturing. ([pricing](https://www.tripo3d.ai/product-doc/studio/getting-started/pricing-credits))
- **Rights:** paid models stay the user's after the plan ends, and paid uploads are not used for training. Free-plan models are public and anyone may use them. ([terms](https://www.tripo3d.ai/terms))
- **Quality:** the comparisons found were published by companies that sell one or both tools. One [single-object test](https://fuser.studio/articles/meshy-vs-rodin-vs-tripo) used an older Tripo and gave no clear winner for our kind of prop.
- **Newer test (Dec 14, 2026):** [the same brief through both](https://marcandrews.com/meshy-vs-tripo-2026-same-brief-tested-side-by-side/), by a reviewer who earns affiliate commission from both. Meshy came out ahead for characters that need to move, Tripo for props an artist will edit. A [Meshy employee's own test](https://hackernoon.com/lang/so/how-i-stress-tested-3-ai-3d-generators-on-the-same-inputs-what-the-numbers-actually-show) from June also found Tripo's bare shapes better and Meshy's textured results better.
- **View (Dec 26, Claude's):** don't subscribe now. Clothed people are what these tools did best for us, and the test above favours Meshy for those. Our props are hard-edged or free on Fab. If we later need a batch of soft or lumpy props that Fab doesn't have, pay for one month of Tripo and test it then.

## Shipping
Steam asks developers to declare AI-generated content that ships in the game, in a free-text box ([summary](https://indieforgames.com/steam-ai-disclosure-rules/), not Valve's own page). Keep a list of every generated model that goes in.
