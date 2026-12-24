---
title: "AI 3D models: Meshy and Tripo"
type: "guide"
canon: "Proposed"
summary: "Which assets to try in Meshy before the plan ends, which stay in Blender, what the credits and rights are, and whether Tripo is worth paying for."
aliases: ["Meshy", "Tripo", "Image to 3D", "AI 3D"]
tags: ["studio", "art", "props", "tools", "claude"]
fields: {"topic": "AI model generators", "applies_to": "Props and set dressing; not characters", "updated": "2026-12-24"}
related: ["AI build process: ideas to trial", "Hero zone and poly budgets", "TDD: Toolchain and who drives what", "Character tech: Heads"]
decisions: [{"date": "2026-12-24", "text": "Check Fab for something we can use before creating a new item, in Meshy or in Blender.", "quote": "Use fab to see what we can use that’s available there before we create new items"}, {"date": "2026-12-23", "text": "The Meshy plan ends at the end of December. Until then, use it as well as we can instead of making everything in Blender. Whether to take up Tripo is open.", "quote": "let's make sure that we're using them as effectively as possible instead of having you have to do everything in Blender"}]
---
The decisions above are Jordan's. Everything below is Claude's proposal. No prop has been made in Meshy yet, so the split is a judgement until a trial is run.

## What goes where
| Try in Meshy | Keep in Blender |
|---|---|
| Soft, lumpy or broken things: rope coils, net heaps, tarps over pallets, sandbags, sacks, rubbish bags, rubble, driftwood | Anything with straight panels, thin poles, glass, lettering or moving parts |
| Carved stone and ornament, once a design is approved | Cranes, buildings, vehicles, the tripod camera and light stand, story props |

Why: our mockup-to-Blender route already matches an approved picture closely on hard shapes. Soft goods were its weak spot (the duffel had to be remade). A generated model is one fused skin, so separate parts, clean glass and exact lettering are the wrong job for it.

## How a prop goes through
1. Check the packs we own, then Fab. Only make what neither has. Free items first; propose any download before starting it.
2. Draw a plain picture with no Megavan names or logos. Jordan approves it.
3. Generate from that picture: private licence, textured with PBR maps, highest geometry setting.
4. Clean up in Blender: scale, pivot, triangle budget (Hero 120k, Mid 25k, Low 5k), rebaked textures.
5. Art Director review beside our Blender-made props, then Unreal.

Start with three. If they miss the bar after cleanup, stop there.

## What Fab has for the first three props (checked Dec 24, 2026)
Read from the listing pages, some of them stored copies from October. Nobody has looked at the models yet, and nothing is downloaded.

| Prop | On Fab | Verdict |
|---|---|---|
| Sandbags | [Sandbag Pile](https://www.fab.com/listings/5bb343d3-f805-4a3b-bced-d3cb7e5692e2), Quixel scan, free, 0.61 x 0.59 x 0.59 m | First pick once seen; repeat and turn it to make a stack |
| Rope coil | [Bundled Rope Coil](https://www.fab.com/listings/7d418d8c-8daf-4dd0-8fb5-3af2b94bd135), Quixel scan, free, 0.29 x 0.39 x 0.13 m | First pick for small coils once seen; too small for a 1 m mooring coil |
| Tarped pallet | Nothing free found. For sale: [Warehouse Cloth](https://www.fab.com/listings/ca97f443-b66f-43a4-8ea2-f42636e0820f), 10 scanned covered piles, and [Tarped Crate Pack](https://www.fab.com/listings/73837c0d-7c51-4096-ac6f-bcbb940677ec), 4 crates; prices not shown | Make it, unless Jordan wants to buy |

Also free from Quixel: [Trash Bag](https://www.fab.com/listings/fb92e2f3-efaf-457d-873a-d25eaf6e42b6), [Worn Wooden Crate](https://www.fab.com/listings/72fcaca7-e319-4249-a513-ab222f73e466).

- **Licence:** Fab's Personal tier is for people who made US$100,000 or less in the last 12 months ([Epic](https://dev.epicgames.com/documentation/en-us/fab/licenses-and-pricing-in-fab)).
- **AI labels:** some listings say "Generated with AI: Yes". Others say "Allows usage with AI: No" (the Sandbag Pile does), so never feed those to Meshy or Tripo.

## Meshy facts (checked Dec 23, 2026)
- **Price:** the subscription page showed Pro at C$28 a month with 1,000 credits and Premium at C$56 with 3,000. The balance was 1,103 credits on Dec 24. Which plan Jordan has, and its renewal date, are not checked.
- **Cost:** about 30 to 35 credits for a textured model, so 1,000 credits is roughly 28 to 33 tries.
- **End date:** paid credits refill on the date the plan started, not on the 1st, and unused ones are lost when the paid period ends. Meshy says to cancel a day or two before renewal. Purchased and bonus credits stay in the account. ([credits](https://help.meshy.ai/en/articles/9991991-when-will-my-credits-reset), [cancelling](https://help.meshy.ai/en/articles/9991951-how-to-cancel-your-meshy-subscription))
- **Rights after the plan ends:** models made private on a paid plan stay private and ours. New ones after that are CC BY 4.0. ([licence](https://help.meshy.ai/en/articles/9992023-if-i-cancel-my-subscription-will-all-my-models-revert-to-a-cc-by-4-0-license))
- **Files:** paid-plan models stay downloadable, but the [terms](https://www.meshy.ai/terms-of-use) allow deletion from inactive accounts. Download everything, the head models included, before the plan ends.
- **Training:** the terms let Meshy train on what non-Enterprise customers upload and make, unless they email support to opt out. Send nothing unreleased without Jordan's yes.
- **API:** Pro and higher can create a key, which would let Claude run it without a browser. API downloads expire after three days. The plan's monthly credits pay for it ([pricing](https://docs.meshy.ai/api/pricing.md)).
- **How Claude reaches it:** Jordan added the Meshy plugin on Dec 24. It runs Meshy's own command-line tool, signs in with a short code Jordan approves, and spends the plan's credits. It can build from two to four pictures of one object, for 30 to 35 credits textured. See [[AI build process: ideas to trial]] for how to draw them.

## Tripo facts (checked Dec 23, 2026)
- **Price:** Professional is US$20 a month (US$13 billed yearly) for 3,000 credits. Its newest detailed model costs 30 credits before texturing. ([pricing](https://www.tripo3d.ai/product-doc/studio/getting-started/pricing-credits))
- **Rights:** paid models stay the user's after the plan ends, and paid uploads are not used for training. Free-plan models are public and anyone may use them. ([terms](https://www.tripo3d.ai/terms))
- **Quality:** the comparisons found were published by companies that sell one or both tools. One [single-object test](https://fuser.studio/articles/meshy-vs-rodin-vs-tripo) used an older Tripo and gave no clear winner for our kind of prop.
- **View:** don't subscribe yet. If the Meshy trial gives props we keep, pay for one month of Tripo and run the same three pictures. If it doesn't, skip both.

## Shipping
Steam asks developers to declare AI-generated content that ships in the game, in a free-text box ([summary](https://indieforgames.com/steam-ai-disclosure-rules/), not Valve's own page). Keep a list of every generated model that goes in.
