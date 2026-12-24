---
title: "AI 3D models: Meshy and Tripo"
type: "guide"
canon: "Proposed"
summary: "Which assets to try in Meshy before the plan ends, which stay in Blender, what the credits and rights are, and whether Tripo is worth paying for."
aliases: ["Meshy", "Tripo", "Image to 3D", "AI 3D"]
tags: ["studio", "art", "props", "tools", "claude"]
fields: {"topic": "AI model generators", "applies_to": "Props and set dressing; not characters", "updated": "2026-12-23"}
related: ["AI build process: ideas to trial", "Hero zone and poly budgets", "TDD: Toolchain and who drives what", "Character tech: Heads"]
decisions: [{"date": "2026-12-23", "text": "The Meshy plan ends at the end of December. Until then, use it as well as we can instead of making everything in Blender. Whether to take up Tripo is open.", "quote": "let's make sure that we're using them as effectively as possible instead of having you have to do everything in Blender"}]
---
The decision above is Jordan's. Everything below is Claude's proposal. No prop has been made in Meshy yet, so the split is a judgement until a trial is run.

## What goes where
| Try in Meshy | Keep in Blender |
|---|---|
| Soft, lumpy or broken things: rope coils, net heaps, tarps over pallets, sandbags, sacks, rubbish bags, rubble, driftwood | Anything with straight panels, thin poles, glass, lettering or moving parts |
| Carved stone and ornament, once a design is approved | Cranes, buildings, vehicles, the tripod camera and light stand, story props |

Why: our mockup-to-Blender route already matches an approved picture closely on hard shapes. Soft goods were its weak spot (the duffel had to be remade). A generated model is one fused skin, so separate parts, clean glass and exact lettering are the wrong job for it.

## How a prop goes through
1. Check the packs we own.
2. Draw a plain picture with no Megavan names or logos. Jordan approves it.
3. Generate from that picture: private licence, textured with PBR maps, highest geometry setting.
4. Clean up in Blender: scale, pivot, triangle budget (Hero 120k, Mid 25k, Low 5k), rebaked textures.
5. Art Director review beside our Blender-made props, then Unreal.

Start with three. If they miss the bar after cleanup, stop there.

## Meshy facts (checked Dec 23, 2026)
- **Price:** the subscription page showed Pro at C$28 a month with 1,000 credits and Premium at C$56 with 3,000. Which plan Jordan has, and the balance, are not checked.
- **Cost:** about 30 to 35 credits for a textured model, so 1,000 credits is roughly 28 to 33 tries.
- **End date:** paid credits refill on the date the plan started, not on the 1st, and unused ones are lost when the paid period ends. Meshy says to cancel a day or two before renewal. Purchased and bonus credits stay in the account. ([credits](https://help.meshy.ai/en/articles/9991991-when-will-my-credits-reset), [cancelling](https://help.meshy.ai/en/articles/9991951-how-to-cancel-your-meshy-subscription))
- **Rights after the plan ends:** models made private on a paid plan stay private and ours. New ones after that are CC BY 4.0. ([licence](https://help.meshy.ai/en/articles/9992023-if-i-cancel-my-subscription-will-all-my-models-revert-to-a-cc-by-4-0-license))
- **Files:** paid-plan models stay downloadable, but the [terms](https://www.meshy.ai/terms-of-use) allow deletion from inactive accounts. Download everything, the head models included, before the plan ends.
- **Training:** the terms let Meshy train on what non-Enterprise customers upload and make, unless they email support to opt out. Send nothing unreleased without Jordan's yes.
- **API:** Pro and higher can create a key, which would let Claude run it without a browser. API downloads expire after three days. The plan's monthly credits pay for it ([pricing](https://docs.meshy.ai/api/pricing.md)).
- **Connector:** Meshy can be added to Claude as a custom connector (`https://mcp.meshy.ai/mcp`), signed in with the Meshy account. It spends the same credits and can check the balance. It can build from two to four pictures of one object, for 30 to 35 credits textured ([connector](https://docs.meshy.ai/en/api/remote-mcp)). See [[AI build process: ideas to trial]] for how to draw them.

## Tripo facts (checked Dec 23, 2026)
- **Price:** Professional is US$20 a month (US$13 billed yearly) for 3,000 credits. Its newest detailed model costs 30 credits before texturing. ([pricing](https://www.tripo3d.ai/product-doc/studio/getting-started/pricing-credits))
- **Rights:** paid models stay the user's after the plan ends, and paid uploads are not used for training. Free-plan models are public and anyone may use them. ([terms](https://www.tripo3d.ai/terms))
- **Quality:** the comparisons found were published by companies that sell one or both tools. One [single-object test](https://fuser.studio/articles/meshy-vs-rodin-vs-tripo) used an older Tripo and gave no clear winner for our kind of prop.
- **View:** don't subscribe yet. If the Meshy trial gives props we keep, pay for one month of Tripo and run the same three pictures. If it doesn't, skip both.

## Shipping
Steam asks developers to declare AI-generated content that ships in the game, in a free-text box ([summary](https://indieforgames.com/steam-ai-disclosure-rules/), not Valve's own page). Keep a list of every generated model that goes in.
